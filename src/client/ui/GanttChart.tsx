/**
 * The chart itself: a fixed lane-head column (name + status) beside a
 * horizontally-scrollable time axis, with the bars and task cards of
 * {@link layoutTimeline} placed absolutely on one shared canvas.
 *
 * Owner: teammate `ui` (write scope `src/client/ui/**`).
 *
 * Interaction model (the sidebar is ~320-480px wide, so the gestures are
 * deliberate):
 *   - Ctrl/Cmd + wheel zooms around the pointer; the time under the cursor
 *     stays put. A plain wheel is left to the browser (vertical lane scroll,
 *     Shift+wheel for horizontal), because stealing the plain wheel in a
 *     190-350px timeline makes scrolling lanes impossible.
 *   - The −/fit/+ buttons zoom around the horizontal centre; `fit` returns to
 *     the auto zoom that fits the whole window.
 *   - Clicking / Enter / Space on a card selects it (the parent renders the
 *     full details); Escape clears the selection.
 *   - `now` is supplied by the parent (it ticks once a second while live), so
 *     this component stays a pure function of its props.
 *
 * Performance: the lane/span/card lists are laid out by the pure module and
 * culled to the visible window (`cull: true`); the only per-frame work while
 * scrolling is one rAF-throttled state write.
 */
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type RefObject,
} from 'react'
import type {
  LaneColorTokens,
  LaneWait,
  LaneNavigation,
  MemberStatus,
  MessageSpan,
  TaskStatus,
  TimelineResponse,
  QuestionDetail,
  TimelineLane,
  TimelineTask,
} from '../../shared/contract.ts'
import { currentLocale, format, t } from '../i18n.ts'
import {
  DEFAULT_GAP_PREFERENCES,
  buildGapTimeMap,
  formatGapCompact,
  formatGapDuration,
  normalizeGapPreferences,
  planGapFolds,
  type GapFoldPlan,
  type GapFoldRecord,
  type GapPreferences,
  type GapScheme,
} from './gap-fold.ts'
import { activityTooltip, laneActivity } from './lane-activity.ts'
import { overlaySpace } from './overlay-position.ts'
import type { OverlayBounds } from './overlay-position.ts'
import { taskRunTimes } from './task-times.ts'
import { messageRouteKey, uiLabel } from './labels.ts'
import {
  STATUS_GLYPH,
  memberStatusText,
  roleText,
  taskStatusText,
} from './status.ts'
import {
  DEFAULT_HEADER_HEIGHT,
  DEFAULT_LANE_HEIGHT,
  LANE_COLOR_FALLBACKS as LANE_COLOR_FALLBACKS_SHARED,
  LANE_HEAD_WIDTH,
  ACTIVITY_TRACK_HEIGHT,
  ACTIVITY_TRACK_TOP,
  clampZoomMsPerPx,
  computeWindow,
  dataExtent,
  effectiveWindowStart,
  fitMsPerPxWithGaps,
  formatDuration,
  formatClock,
  formatDateTime,
  isLiveBoard,
  clamp,
  FOLLOW_GUTTER_RATIO,
  claimOffsetPx,
  inWindow,
  messageMarkerPaint,
  speakerLaneMapper,
  taskDurationLine,
  layoutTimeline,
  type GapFoldRect,
  type LaneBox,
  type MessageDirection,
  type MessageMarkerRect,
  type SpanRect,
  type TaskCardRect,
  type TimelineLayout,
} from './timeline-layout.ts'

/** One wheel/button zoom step. */
const ZOOM_STEP = 1.5

/**
 * The contract publishes token **names** (`--dsw-alias-…`), not css values, so
 * this is the one place they become paint. Every name below exists in the
 * host's own token snapshot (`tests/fixtures/dsw-theme-tokens.json`): a typo
 * would silently paint nothing, which no source scan can catch.
 */
export function lanePaint(token: string): string {
  const name = token.trim()
  if (name === '') return 'currentColor'
  // Tolerate a payload that already wrapped the name: some hosts have shipped
  // `var(--x)` in string fields, and double-wrapping would paint nothing. A
  // `color-mix()` composition of tokens is the third spelling and is left alone for
  // the same reason — `var(color-mix(...))` is a lookup of a name that never exists.
  if (name.startsWith('var(') || name.startsWith('color-mix(')) return name
  return `var(${name})`
}

/**
 * The fallback lane palette is IMPORTED, never copied.
 *
 * There used to be two tables: this one and `LANE_COLOR_FALLBACKS` in
 * `timeline-layout.ts`. When the palette changed, one was updated and the other
 * still named `--dsw-alias-state-idle-primary` — a chroma-0 grey — so "no grey
 * lanes" was true on one code path and false on the other. One table, one meaning.
 */
const LANE_COLOR_FALLBACKS: readonly LaneColorTokens[] = LANE_COLOR_FALLBACKS_SHARED

/**
 * NOTE for a later reader. An ink-selection helper used to live here: it measured
 * a lane's fill and chose between `color.on` and `color.onLight` by WCAG contrast.
 * It was REMOVED because the marker no longer needs it — a marker is painted in the
 * counterpart's lane FILL (the user's colour rule), never in an ink chosen for a
 * fill, and the arrow that sits on the panel gets a hairline of the surface behind
 * it instead. Keeping it would have meant carrying a contrast engine, a
 * `getComputedStyle` probe and a memo, all uncalled.
 *
 * The lesson it encoded is worth keeping, though: a lane colour is chosen to be
 * legible against ITS OWN fill, and that says nothing about how it reads on the
 * PANEL. The measured case was `--dsw-static-green-500` (#22c55e) at 2.28:1 on the
 * light panel. Anything drawn on the panel has to clear 3:1 against the panel.
 */

/**
 * The human's own prompts: a punched-out dot ringed by BOTH ends of the ink pair.
 *
 * The ring paints two layers, an inner `label-primary` and an outer
 * `label-primary-inverted`, so whichever skin is active at least one of them has
 * contrast against the surface — no theme detection, and no reliance on either
 * token's value flipping with the skin (a premise nobody has measured). On the
 * light surface the inner dark ring carries it; on the dark surface the outer
 * light ring does. The fill is the panel's own surface token, so the dot still
 * reads as a hole rather than as a coloured blob.
 *
 * A single mid-luminance token was tried and rejected: `label-secondary` measures
 * below the 3:1 graphical minimum on the dark surface, so a one-layer ring bets
 * on an unverified assumption, while two layers do not.
 */
const USER_COLOR: LaneColorTokens = {
  bar: '--dsw-alias-bg-layer-1',
  on: '--dsw-alias-label-primary',
}
const SYSTEM_COLOR: LaneColorTokens = {
  bar: '--dsw-alias-label-dimmed',
  on: '--dsw-alias-label-primary',
}

/**
 * The user marker's fill: the panel surface, so the dot reads as punched out.
 * See {@link USER_COLOR} for why this is not a hue.
 */
export const UR_MARKER_FILL_TOKEN = '--dsw-alias-bg-layer-1'
/**
 * The user marker's ring layers, INNER FIRST.
 *
 * Both are required and neither may be "simplified" away: they are the two ends
 * of the ink pair, and the whole point is that at least ONE of them has contrast
 * on whichever skin is active, without the component knowing which that is.
 *
 * Exported so a guard can hold the line: the failure mode is silent (a legal,
 * present token painting almost exactly the surface colour).
 */
export const UR_MARKER_RING_TOKENS = [
  '--dsw-alias-label-primary',
  '--dsw-alias-label-primary-inverted',
] as const

export interface GanttChartProps {
  data: TimelineResponse
  /** Pauses the (parent-owned) polling; the chart only re-renders. */
  visible: boolean
  /** Epoch ms treated as "now". Ticked by the parent while the board is live. */
  now: number
  selectedTaskId: string | null
  onSelectTask: (taskId: string | null) => void
  /** Clicking a navigable lane head opens that session (shell-injected). */
  navigate?: (target: LaneNavigation) => boolean
  /**
   * Duration of the trailing window, or `null` for the whole board
   * ("the last N", never a fixed slice: the right edge stays the board's own).
   */
  windowSpanMs?: number | null
  /**
   * When on, the view scrolls itself so the NOW line stays near the right edge as
   * time advances. While off, this component NEVER writes `scrollLeft` — the
   * user's position is theirs, and the panel does not flip the flag either.
   */
  follow?: boolean
  /** Key of the selected marker, or null (independent of the task selection). */
  selectedMessageKey?: string | null
  /** Clicking a marker toggles it; Esc closes it (handled by the parent). */
  onSelectMessage?: (key: string | null) => void
  /**
   * Monotonic counter: every change asks the chart to scroll the NOW line back into
   * view. Used by the axis's "现在" capsule, which sets `follow` AND bumps this, so a
   * user who follows, drags away, then clicks "现在" is returned to the live edge.
   */
  recenterKey?: number
  /** Clicking the axis's "现在" capsule (the shell owns `follow`, so it decides). */
  onJumpToNow?: () => void
  /** Persisted blank-gap preferences; omitted => rule 'all' + scheme A. */
  gapPreferences?: GapPreferences
  /** Writes one preference change back to the shell (which persists it). */
  onChangeGapPreferences?: (preferences: GapPreferences) => void
  /** Whether the toolbar's "空白记录" popover is open (owned by the shell). */
  gapMenuOpen?: boolean
  /** Close the gap popover (Escape / outside click / toggle). */
  onCloseGapMenu?: () => void
  /** The toolbar button the gap popover is anchored to. */
  gapMenuAnchor?: RefObject<HTMLElement | null> | null
  /** Coverage source for gaps when lane filtering hides lanes (defaults to `data`). */
  gapSourceData?: TimelineResponse
  /** Lets expanding a gap pause follow mode so the expanded span stays in view. */
  onFollowChange?: (follow: boolean) => void
}

/**
 * The fallback colour for the `unassigned` bucket.
 *
 * NOT a roster slot: a task nobody owns must not borrow a teammate's identity. The
 * host reserves `--dsw-static-blue-800` for it (`UNASSIGNED_COLOR_TOKENS` in
 * `src/host/lane-color.ts`), and this mirrors that token so the fallback and the
 * real payload agree. It used to take the palette's LAST entry, which — once the
 * palette grew past the roster — handed the bucket a teammate's colour.
 */
const UNASSIGNED_FALLBACK: LaneColorTokens = {
  bar: '--dsw-static-blue-800',
  on: '--dsw-static-neutral-bluish-00',
  onLight: '--dsw-alias-label-primary',
}

/**
 * A lane's identity colour, with a fallback when the host payload predates `lane.color`.
 *
 * ## Why this is positional and not a hash
 *
 * This used to hash the lane id: `pick(1 + (hash(id) % (len - 2)))`. A hash is stable
 * per id, but it is the reason the user saw several agents in ONE colour, and the
 * measurement is unambiguous. Over the real roster (lead + 12 teammates, real session
 * ids from `tests/fixtures/lead-team-journal.json` plus four synthetic ones):
 *
 * | path | distinct teammate colours | collisions |
 * |---|---|---|
 * | hash, palette 7 | **4** of 12 | slot 4 = packaging, verify, docs, bbb-2; slot 3 = host-data, shell, host-data-2, ui-2, ddd-4; slot 1 = ui, ccc-3 |
 * | hash, palette 17 | **8** of 12 | slot 9 = packaging, bbb-2; slot 3 = shell, ddd-4; slot 4 = verify, docs; slot 13 = host-data-2, ui-2 |
 * | positional, palette 17 | **12** of 12 | none |
 *
 * Two structural reasons the hash cannot be repaired by a bigger palette:
 *
 * 1. it only reaches slots `1 .. len-2`, so **the last roster slot is unreachable**
 *    (and with the 7-entry table, anything past slot 5 was unreachable);
 * 2. by the pigeonhole principle, 16 teammates in 15 hash slots must collide, and in
 *    practice they collide long before that — the hash is not a permutation.
 *
 * The host decides lane colours positionally (`laneColorTokens`: `lead` → slot 0, a
 * teammate → `1 + ((index - 1) % 16)`), so this follows the SAME rule over the SAME
 * table. The roster order is what the user asked for ("依次使用，超过了才能循环使用"),
 * and it guarantees the first seventeen lanes are seventeen different colours.
 *
 * The hash is not kept for any degradation path: `index` is always supplied by the
 * caller (`data.lanes.forEach((lane, index) => …)`), so there is no case where a
 * lane reaches here without a position.
 *
 * Exported so the positional guarantee is locked by a test rather than by reading the
 * code (see `tests/lane-color.spec.ts`), the same way `lanePaint` is.
 *
 * @param lane - the host lane (its `color` wins when present).
 * @param index - the lane's index in `data.lanes`; the Lead is 0.
 * @returns the paint for the lane.
 */
export function laneColor(lane: TimelineResponse['lanes'][number], index: number): LaneColorTokens {
  const given = lane.color
  if (given !== undefined && typeof given.bar === 'string' && given.bar !== '') {
    const on = lanePaint(given.on ?? '--dsw-alias-label-primary-inverted')
    // A payload from before `onLight` existed gets the SAME ink for both, which
    // is precisely the previous behaviour — never an invented second token.
    return { bar: lanePaint(given.bar), on, onLight: given.onLight === undefined ? on : lanePaint(given.onLight) }
  }
  const pick = (slot: number): LaneColorTokens => {
    const entry = LANE_COLOR_FALLBACKS[slot % LANE_COLOR_FALLBACKS.length]!
    return {
      bar: lanePaint(entry.bar),
      on: lanePaint(entry.on),
      onLight: entry.onLight === undefined ? lanePaint(entry.on) : lanePaint(entry.onLight),
    }
  }
  if (lane.role === 'lead') return pick(0)
  if (lane.id === 'unassigned' || lane.role === 'unknown') {
    return {
      bar: lanePaint(UNASSIGNED_FALLBACK.bar),
      on: lanePaint(UNASSIGNED_FALLBACK.on),
      onLight: lanePaint(UNASSIGNED_FALLBACK.onLight ?? UNASSIGNED_FALLBACK.on),
    }
  }
  // `slot = 1 + ((index - 1) % 16)`: entry 0 is the Lead's and is never recycled, and
  // the cycle is 16 wide (the teammate entries), so lane 17 is the first repeat.
  // A non-finite or non-positive index falls back to the first teammate slot.
  const position = Number.isFinite(index) && index > 0 ? Math.floor(index) : 1
  return pick(1 + ((position - 1) % (LANE_COLOR_FALLBACKS.length - 1)))
}

/** Break glyph shared by the toolbar button, axis chips and records. */
function GapBreakIcon(): ReactNode {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2 1v3.1l4 1.9-4 1.9V11M10 1v3.1L6 6l4 1.9V11"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type GapView = GapFoldRecord | GapFoldRect

/** Approved wording: "此处约 3 天 4 小时无运行 · 至现在" / "≈ 3 days 4 hours with no activity · up to now". */
function gapSummaryText(gap: GapView): string {
  const suffix = gap.trailing ? (gap.toNow ? uiLabel('gapSuffixNow') : uiLabel('gapSuffixEnd')) : ''
  if (gap.durationMs < 60_000) return uiLabel('gapCopyUnderMinute', { suffix })
  const duration = formatGapDuration(gap.durationMs, currentLocale())
  return uiLabel('gapCopy', { duration, suffix })
}

/** Exact start/end shown in the record card and the gap detail popover. */
function gapRangeText(gap: GapView, tzOffsetMinutes: number): string {
  const start = formatDateTime(gap.start, tzOffsetMinutes)
  if (!gap.trailing) return `${start} → ${formatDateTime(gap.end, tzOffsetMinutes)}`
  const endWord = gap.toNow ? uiLabel('gapNow') : uiLabel('gapEnd')
  return `${start} → ${endWord} ${formatDateTime(gap.end, tzOffsetMinutes)}`
}

/** One row in the records popover / strip, with its expand-collapse button. */
function GapRecordRow({
  gap,
  onToggleGap,
  tzOffsetMinutes,
}: {
  gap: GapFoldRecord
  onToggleGap: (gapId: string) => void
  tzOffsetMinutes: number
}): ReactNode {
  const folded = gap.folded
  const summary = gapSummaryText(gap)
  const range = gapRangeText(gap, tzOffsetMinutes)
  const aria = uiLabel(folded ? 'gapAriaFold' : 'gapAriaOpen', { summary, range })
  return (
    <div className={folded ? 'dtg-gap-row' : 'dtg-gap-row dtg-gap-row-open'} data-gap-id={gap.id}>
      <span className="dtg-gap-swatch" aria-hidden="true" />
      <span className="dtg-gap-row-copy">
        <span className="dtg-gap-row-title">{summary}</span>
        <span className="dtg-gap-row-range">{range}</span>
      </span>
      <button
        type="button"
        className="dtg-gap-row-btn"
        aria-expanded={!folded}
        aria-label={aria}
        title={aria}
        onClick={() => onToggleGap(gap.id)}
      >
        {folded ? uiLabel('gapExpand') : uiLabel('gapCollapse')}
      </button>
    </div>
  )
}

/** Scheme B's fixed records strip under the shell toolbar. */
function GapRecordStrip({
  gaps,
  onToggleGap,
  tzOffsetMinutes,
}: {
  gaps: readonly GapFoldRecord[]
  onToggleGap: (gapId: string) => void
  tzOffsetMinutes: number
}): ReactNode {
  const totalMs = gaps.reduce((sum, gap) => sum + gap.durationMs, 0)
  const total = formatGapDuration(totalMs, currentLocale())
  return (
    <div className="dtg-gap-strip" role="region" aria-label={uiLabel('gapMenuTitle')}>
      <div className="dtg-gap-strip-head">
        <GapBreakIcon />
        <span className="dtg-gap-strip-title">{uiLabel('gapMenuTitle')}</span>
        <span className="dtg-gap-strip-total">{uiLabel('gapTotal', { count: gaps.length, duration: total })}</span>
      </div>
      <div className="dtg-gap-strip-list">
        {gaps.map((gap) => (
          <GapRecordRow key={gap.id} gap={gap} onToggleGap={onToggleGap} tzOffsetMinutes={tzOffsetMinutes} />
        ))}
      </div>
    </div>
  )
}

/** Hover/focus detail card for one gap (exact endpoints, duration, action hint). */
function GapHoverBody({
  gap,
  scheme,
  tzOffsetMinutes,
}: {
  gap: GapFoldRecord
  scheme: GapScheme
  tzOffsetMinutes: number
}): ReactNode {
  const expanded = !gap.folded
  const summary = gapSummaryText(gap)
  const leftLabel = gap.trailing ? uiLabel('gapLastActivity') : uiLabel('gapLeave')
  const rightLabel = gap.trailing ? (gap.toNow ? uiLabel('gapNow') : uiLabel('gapEnd')) : uiLabel('gapResume')
  return (
    <>
      <div className="dtg-gap-peek-head">
        <span className="dtg-popover-title">{uiLabel('gapPeekTitle')}</span>
        <span className={expanded ? 'dtg-gap-peek-state dtg-gap-peek-state-open' : 'dtg-gap-peek-state'}>
          {expanded ? uiLabel('gapPeekExpanded') : uiLabel('gapPeekFolded')}
        </span>
      </div>
      <div className="dtg-gap-peek-summary">{summary}</div>
      <div className="dtg-gap-peek-grid">
        <span className="dtg-gap-peek-key">{leftLabel}</span>
        <span className="dtg-gap-peek-val">{formatDateTime(gap.start, tzOffsetMinutes)}</span>
        <span className="dtg-gap-peek-key">{rightLabel}</span>
        <span className="dtg-gap-peek-val">{formatDateTime(gap.end, tzOffsetMinutes)}</span>
        <span className="dtg-gap-peek-key">{uiLabel('gapDurationLabel')}</span>
        <span className="dtg-gap-peek-val">{formatGapDuration(gap.durationMs, currentLocale())}</span>
        <span className="dtg-gap-peek-key">{uiLabel('gapActionLabel')}</span>
        <span className="dtg-gap-peek-val">{expanded ? uiLabel('gapClickCollapse') : uiLabel('gapClickExpand')}</span>
      </div>
      <div className="dtg-gap-peek-hint">
        {expanded
          ? uiLabel('gapOpenHint')
          : scheme === 'B'
            ? uiLabel('gapFoldHintB')
            : uiLabel('gapFoldHintA')}
      </div>
    </>
  )
}

/**
 * The toolbar's "空白记录" popover: fold rule + gap style + (in scheme A) the exact
 * record list. Fixed-positioned from the shell's toolbar button, clamped to the window,
 * flipping above when there is no room below; closes on Escape or an outside press.
 */
function GapMenu({
  anchor,
  plan,
  preferences,
  onChangePreferences,
  onToggleGap,
  onClose,
  tzOffsetMinutes,
}: {
  anchor: HTMLElement
  plan: GapFoldPlan
  preferences: GapPreferences
  onChangePreferences?: (preferences: GapPreferences) => void
  onToggleGap: (gapId: string) => void
  onClose: () => void
  tzOffsetMinutes: number
}): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') onClose()
    }
    const onPointer = (event: MouseEvent): void => {
      const target = event.target as Node | null
      if (target !== null && (ref.current?.contains(target) === true || anchor.contains(target))) return
      onClose()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onPointer)
    }
  }, [anchor, onClose])

  const rect = anchor.getBoundingClientRect()
  const MARGIN = 6
  const MAX_W = 340
  const MAX_H = 460
  const space = overlaySpace(anchor)
  const boundsW = space.bounds.width
  const boundsH = space.bounds.bottom - space.bounds.top
  const relTop = rect.top - space.offsetY
  const relLeft = rect.left - space.offsetX
  const relBottom = relTop + rect.height
  const width = Math.min(MAX_W, Math.max(160, boundsW - 2 * MARGIN))
  const roomBelow = boundsH - relBottom - 2 * MARGIN
  const roomAbove = relTop - 2 * MARGIN
  const flipAbove = roomBelow < Math.min(MAX_H, 260) && roomAbove > roomBelow
  const room = Math.max(0, flipAbove ? roomAbove : roomBelow)
  const maxHeight = Math.max(120, Math.min(MAX_H, room))
  const maxLeft = Math.max(MARGIN, boundsW - width - MARGIN)
  const left = relLeft + width <= boundsW - MARGIN ? Math.max(MARGIN, relLeft) : maxLeft
  const style: CSSProperties = {
    left,
    top: flipAbove ? Math.max(MARGIN, relTop - MARGIN - Math.min(MAX_H, maxHeight)) : relBottom + MARGIN,
    width,
    maxHeight,
  }
  const locale = currentLocale()
  const totalMs = plan.records.reduce((sum, gap) => sum + gap.durationMs, 0)
  const totalText = formatGapDuration(totalMs, locale)
  const change = (next: Partial<GapPreferences>): void => {
    onChangePreferences?.(normalizeGapPreferences({ ...preferences, ...next }))
  }
  return (
    <div className="dtg-gap-menu" role="dialog" aria-label={uiLabel('gapMenuTitle')} ref={ref} style={style}>
      <div className="dtg-gap-menu-head">
        <span className="dtg-gap-menu-title">{uiLabel('gapMenuTitle')}</span>
        <span className="dtg-gap-menu-total">
          {plan.records.length > 0
            ? uiLabel('gapTotal', { count: plan.records.length, duration: totalText })
            : uiLabel('gapEmpty')}
        </span>
      </div>
      <div className="dtg-gap-settings">
        <label className="dtg-gap-field">
          <span className="dtg-gap-field-label">{uiLabel('gapRuleLabel')}</span>
          <select
            className="dtg-gap-select"
            aria-label={uiLabel('gapRuleLabel')}
            value={String(preferences.rule)}
            disabled={onChangePreferences === undefined}
            onChange={(event) => {
              const value = event.target.value
              change({ rule: value === 'all' ? 'all' : (Number(value) as 2 | 4 | 8) })
            }}
          >
            <option value="all">{uiLabel('gapRuleAll')}</option>
            {[2, 4, 8].map((hours) => (
              <option key={hours} value={String(hours)}>
                {uiLabel('gapRuleHours', { hours })}
              </option>
            ))}
          </select>
        </label>
        <label className="dtg-gap-field">
          <span className="dtg-gap-field-label">{uiLabel('gapSchemeLabel')}</span>
          <select
            className="dtg-gap-select"
            aria-label={uiLabel('gapSchemeLabel')}
            value={preferences.scheme}
            disabled={onChangePreferences === undefined}
            onChange={(event) => {
              const value = event.target.value === 'B' ? 'B' : 'A'
              change({ scheme: value })
            }}
          >
            <option value="A">{uiLabel('gapSchemeA')}</option>
            <option value="B">{uiLabel('gapSchemeB')}</option>
          </select>
        </label>
      </div>
      {preferences.scheme === 'A' ? (
        <div className="dtg-gap-menu-list">
          {plan.records.length === 0 ? (
            <div className="dtg-gap-empty">{uiLabel('gapEmpty')}</div>
          ) : (
            plan.records.map((gap) => (
              <GapRecordRow key={gap.id} gap={gap} onToggleGap={onToggleGap} tzOffsetMinutes={tzOffsetMinutes} />
            ))
          )}
        </div>
      ) : (
        <div className="dtg-gap-menu-note">{uiLabel('gapStripNote')}</div>
      )}
      <div className="dtg-gap-menu-hint">{uiLabel('gapSettingsHint')}</div>
    </div>
  )
}

export function GanttChart(props: GanttChartProps): ReactNode {
  const {
    data,
    now,
    visible,
    selectedTaskId,
    onSelectTask,
    navigate,
    selectedMessageKey,
    onSelectMessage,
    windowSpanMs,
    follow,
    recenterKey,
    onJumpToNow,
    gapPreferences,
    onChangeGapPreferences,
    gapMenuOpen,
    onCloseGapMenu,
    gapMenuAnchor,
    gapSourceData,
    onFollowChange,
  } = props

  const scrollRef = useRef<HTMLDivElement | null>(null)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef(0)
  const pendingScrollLeft = useRef<number | null>(null)
  const [viewport, setViewport] = useState({ width: 0, height: 0 })
  const [scroll, setScroll] = useState({ left: 0, top: 0 })
  /** `null` = auto zoom (fit the whole window); a number = a user zoom. */
  const [msPerPx, setMsPerPx] = useState<number | null>(null)
  /** The footer's "图例" popover. Closed by default: the chart must explain itself. */
  const [legendOpen, setLegendOpen] = useState(false)

  /* ------------------------------------------------------- blank-gap folding */
  /** Preferences are owned/persisted by the shell; a bare GanttChart uses defaults. */
  const gapPrefs = normalizeGapPreferences(gapPreferences ?? DEFAULT_GAP_PREFERENCES)
  const gapSource = gapSourceData ?? data
  /**
   * Expanded gaps are keyed by gap id (the gap's start instant). They are UI state, not
   * a preference: a reload starts folded again, as the user asked.
   */
  const [expandedGapIds, setExpandedGapIds] = useState<ReadonlySet<string>>(() => new Set())
  /**
   * Scale captured when the first gap is expanded. While any gap is expanded the
   * layout keeps this scale instead of re-fitting the wider (real-time) content; the
   * canvas simply becomes wider and scrolls horizontally. Clearing it (last collapse,
   * fit button, manual zoom, rule/range change) returns control to the normal scale.
   */
  const [expandedScale, setExpandedScale] = useState<number | null>(null)
  /** The gap whose hover/focus detail card is open, anchored to a real element. */
  const [hoveredGap, setHoveredGap] = useState<{ anchor: HTMLElement; gapId: string } | null>(null)
  /** Set on expand so the layout effect can scroll the newly expanded gap into view. */
  const pendingRevealGap = useRef<string | null>(null)
  /** Keyboard focus handoff after a band/chip/pill is replaced by its counterpart. */
  const pendingFocusGap = useRef<string | null>(null)
  /** Programmatic focus restoration / a click swap must not pop the gap card open. */
  const suppressGapPeek = useRef(false)
  const suppressGapPeekTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  /**
   * The auto-fit scale, FROZEN while following.
   *
   * `fitMsPerPx(win.durationMs, width)` was recomputed on every render, and the window
   * is `[first datum, now]` — so as `now` advanced, `durationMs` grew and the scale
   * drifted with it. The whole picture was then re-scaled every tick: already-drawn
   * bars slid (measured: one bar's canvas x went 3.28 → 3.03 → 62.33 across five steps)
   * and `now` never moved at all (measured: `nowInCanvas` stayed 248 and `nowViewX`
   * stayed 186 on every step), which is the user's complaint verbatim:
   *
   *   > 时间线一直停留在3/4 的位置 … 越新时间的内容覆盖了旧内容，但是我想要的效果是，
   *   > 旧内容在时间线未去到最右边时候是不动的
   *
   * Latching the scale makes the only time-dependent quantity the size of the window:
   * `dataWidth` then grows linearly at a constant px/ms, old bars hold their screen x,
   * and `now` walks right until the hysteresis snap pulls it back.
   *
   * Frozen only while following AND only for the AUTO fit. A manual zoom is already a
   * number and needs no latch; turning follow off returns to fitting every render; and
   * a viewport-width change re-fits (the width is stored alongside the value).
   */
  const [fitLatch, setFitLatch] = useState<{ width: number; span: number | null; foldKey: string; msPerPx: number } | null>(null)
  /**
   * OPTION A: the FROZEN left boundary of a range-filtered window.
   *
   * The range window used to slide (`[now - span, now]`), so its left edge advanced
   * with the clock and pushed every already-drawn bar leftwards each tick. The user
   * chose the fix himself ("选 A"): pin the start when the range is chosen, and let
   * only the end grow.
   *
   * `null` means "no anchor": no span selected, or follow is off — both keep the
   * previous behaviour exactly.
   *
   * Re-anchored ONLY when the range selection changes, when follow is switched on, or
   * when the viewport width changes (a different viewport changes the page step).
   * Manual zoom does NOT re-anchor: the window is measured in time, not in pixels, so
   * changing px/ms must not move the boundary the user pinned.
   */
  const [anchorStart, setAnchorStart] = useState<number | null>(null)
  const anchorKey = `${Math.max(1, viewport.width)}|${windowSpanMs ?? 'all'}|${follow === true ? 'on' : 'off'}`
  /**
   * `'both'` draws the activity bars plus message markers; `'markers'` hides the
   * bars so the message layer can be read on its own. The switch only changes
   * what is drawn — never any timestamp.
   */

  /**
   * The task card under the pointer or keyboard focus. The ELEMENT is kept rather
   * than a frozen rect: the popover needs both the card's current viewport rect and
   * the chain of ancestors above it, because `position: fixed` does not escape an
   * ancestor's overflow clipping (see `clipBounds`).
   */
  /**
   * The hovered anchor plus WHAT to show, as data rather than as a built element.
   *
   * Storing a rendered body froze it: a running task's duration was computed once at
   * hover time and never advanced, so a task still in progress showed a fixed "9s". The
   * descriptor is resolved on every render instead, which is what lets
   * `duration = now - started` tick with the clock.
   */
  const [hoveredPopover, setHoveredPopover] = useState<
    | { anchor: HTMLElement; kind: 'task'; taskId: string }
    | { anchor: HTMLElement; kind: 'message'; message: ReactNode }
    | null
  >(null)

  /**
   * A fixed-positioned popover would be stranded if the chart scrolled under it, so
   * re-measure on scroll and drop it when its card is culled.
   */
  useEffect(() => {
    const el = scrollRef.current
    if (el === null) return
    const onScroll = (): void => {
      setHoveredPopover((previous) => {
        if (previous === null) return null
        // The anchor may be a task card or a message marker; both are found by the
        // same re-query so a scrolled-away anchor dismisses exactly like a hover-out.
        const found = el.contains(previous.anchor) ? previous.anchor : null
        return found === null ? null : previous
      })
      // The gap detail card is anchored to an axis chip / pill that moves with the
      // scroll too; dismiss it rather than leave it pointing at stale coordinates.
      setHoveredGap(null)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  // The trailing window is the LAYOUT's business (`options.windowSpanMs`): it
  // already clamps to the log's own start, ignores null/0/negative/NaN, and keeps
  // `end` untouched so a filtered live board still follows NOW. Re-deriving it
  // here would be a second implementation of the same rule, free to drift.
  /**
   * The window is computed ONCE, here, WITH the time filter applied — and it is
   * the same value the layout receives and the same one the auto-fit uses.
   *
   * Deriving an unfiltered window for the fit (or for the wait blocks) is how a
   * "last 5 minutes" selection ended up drawn as a 41px sliver in a 248px panel:
   * the scale was still fitted to the full 30-minute log. Anything that needs the
   * window must read `layout.window` or this memo, never re-derive it.
   */
  const win = useMemo(
    () => computeWindow(data, now, windowSpanMs, anchorStart),
    [data, now, windowSpanMs, anchorStart],
  )
  const live = data.live !== false
  const followActive = follow === true
  /**
   * The gap plan is computed before the fit: collapsed gaps are fixed-width and do NOT
   * consume the active scale, so the auto-fit must fit only the remaining active time
   * plus the folded bands. Expanded gaps are real time again (and the expanded-scale
   * freeze keeps the user's chosen zoom until they collapse).
   */
  const gapPlan = useMemo(
    () => planGapFolds(gapSource, win, {
      rule: gapPrefs.rule,
      scheme: gapPrefs.scheme,
      expandedIds: expandedGapIds,
      now,
      live: win.live,
    }),
    [gapSource, win, gapPrefs.rule, gapPrefs.scheme, expandedGapIds, now],
  )
  const fittedMsPerPx = fitMsPerPxWithGaps(win.durationMs, gapPlan, Math.max(1, viewport.width))
  /**
   * (Re)anchor on the three invalidation events. The anchor value is `now - span` at
   * that moment; afterwards it is a constant, which is precisely what stops the old
   * content sliding. `anchorKey` encodes width + span + follow, so any of those
   * changing produces a fresh anchor while the ticking clock does not.
   */
  const anchorKeyRef = useRef<string | null>(null)
  useEffect(() => {
    const span = typeof windowSpanMs === 'number' && windowSpanMs > 0 ? windowSpanMs : null
    if (!followActive || span === null) {
      anchorKeyRef.current = anchorKey
      setAnchorStart(null)
      return
    }
    if (anchorKeyRef.current === anchorKey) return
    anchorKeyRef.current = anchorKey
    // The EFFECTIVE start, not `now - span`: with a span wider than the log the latter
    // sits before any data and the layout's clamp would undo the anchor entirely,
    // leaving the window sliding (measured: scrollLeft moved 126px every step).
    setAnchorStart(effectiveWindowStart(now, span, dataExtent(data, win.start).start))
  }, [anchorKey, followActive, windowSpanMs, now])
  /**
   * (Re)latch the auto-fit scale. The key is the viewport width AND the range filter:
   * a width change invalidates the fit, and so does switching the filter, because the
   * window the scale was fitted to no longer exists. Nothing else re-fits while
   * following — least of all the ticking clock.
   */
  const foldKey = `${gapPrefs.rule}|${gapPrefs.scheme}`
  const fitKey = { width: Math.max(1, viewport.width), span: windowSpanMs ?? null, foldKey }
  useEffect(() => {
    if (!followActive || msPerPx !== null) {
      // Any other mode: the latch must not survive to be reused by a later follow turn.
      setFitLatch(null)
      return
    }
    setFitLatch((previous) =>
      previous !== null && previous.width === fitKey.width && previous.span === fitKey.span && previous.foldKey === fitKey.foldKey
        ? previous
        : { width: fitKey.width, span: fitKey.span, foldKey: fitKey.foldKey, msPerPx: fittedMsPerPx },
    )
  })
  /**
   * Follow ON + auto fit: reuse the latched scale instead of the freshly fitted one.
   * Everything else (follow off, manual zoom, viewport resize, filter change) fits as
   * before. A manual zoom is already a number and needs no latch.
   */
  const baseMsPerPx =
    msPerPx ?? (followActive && fitLatch !== null ? fitLatch.msPerPx : fittedMsPerPx)
  /** Expanded gaps freeze the scale that was current when the first one opened. */
  const effectiveMsPerPx = expandedScale ?? baseMsPerPx
  const tzOffsetMinutes = -new Date(now).getTimezoneOffset()
  /**
   * Lane id -> resolved paint, and session id -> lane id.
   *
   * The second map is not a convenience: a message's `from.id`/`to.id` are
   * SESSION ids, while this table is keyed by LANE id. Looking a speaker up
   * directly in `laneColors` returns undefined and paints nothing — the bug that
   * made every agent marker look like the human's fixed colour.
   */
  const laneColors = useMemo(() => {
    const map = new Map<string, LaneColorTokens>()
    data.lanes.forEach((lane, index) => map.set(lane.id, laneColor(lane, index)))
    return map
  }, [data])
  /**
   * Speaker id (a SESSION id) -> lane id.
   *
   * Two hops, because they are two different id spaces:
   *  1. a teammate's lane id IS its session id, so an exact lane-id match wins;
   *  2. otherwise the lane's own `navigation.value` carries its session id —
   *     which is the only way the LEAD resolves, since its lane id is the literal
   *     'lead' while its session id is 'session-…'.
   * Returning null means "not on this board" (system, or a member that left).
   */
  // Shared with the layout's density pass and the details panel, so a speaker id
  // can never be mapped one way while being drawn another way.
  const laneIdOf = useMemo(() => speakerLaneMapper(data.lanes), [data])
  /** Lane id -> display name, for the question popover's "who asked". */
  const laneNameOf = useMemo(() => {
    const map = new Map<string, string>()
    for (const lane of data.lanes) map.set(lane.id, lane.name)
    return map
  }, [data])
  const markerCount = data.lanes.reduce((total, lane) => total + (lane.messages?.length ?? 0), 0)
  /** Only show the wait legend when the board actually has waits to explain. */
  const waitBandCount = data.lanes.reduce((total, lane) => total + (lane.waits?.length ?? 0), 0)
  const userPaint = useMemo(() => ({ bar: lanePaint(USER_COLOR.bar), on: lanePaint(USER_COLOR.on) }), [])
  const systemPaint = useMemo(() => ({ bar: lanePaint(SYSTEM_COLOR.bar), on: lanePaint(SYSTEM_COLOR.on) }), [])

  const layout: TimelineLayout = useMemo(
    () =>
      layoutTimeline(
        data,
        {
          width: Math.max(1, viewport.width),
          height: viewport.height,
          laneHeight: DEFAULT_LANE_HEIGHT,
          headerHeight: DEFAULT_HEADER_HEIGHT,
        },
        {
          now,
          msPerPx: effectiveMsPerPx,
          scrollLeft: scroll.left,
          scrollTop: scroll.top,
          cull: true,
          windowSpanMs,
          // OPTION A: the pinned left boundary (null when not applicable).
          anchorStartMs: anchorStart,
          // Only FOLLOW mode gets the trailing gutter; with it off, contentWidth is
          // byte-for-byte the data width, which is what the layout's own locks assume.
          follow: follow === true,
          // The SAME plan options as the fit above; the layout recomputes the plan from
          // the same source/window so every layer shares one x(t).
          gapFold: {
            rule: gapPrefs.rule,
            scheme: gapPrefs.scheme,
            expandedIds: expandedGapIds,
            source: gapSource,
          },
        },
      ),
    [
      data,
      now,
      effectiveMsPerPx,
      viewport.width,
      viewport.height,
      scroll.left,
      scroll.top,
      windowSpanMs,
      anchorStart,
      follow,
      gapPrefs.rule,
      gapPrefs.scheme,
      expandedGapIds,
      gapSource,
    ],
  )

  /* ------------------------------------------------------- gap interaction */

  /**
   * Anchor the gap detail card to the axis chip when the pointer/focus is on a tall
   * lane band: anchoring a popover to a 400px-tall band makes "room below" meaningless.
   * The chip carries the same x and sits on the axis where a tooltip belongs.
   */
  /**
   * Suppress hover/focus cards for a short window around a click-driven swap. React's
   * synthetic focus event can be delivered after the synchronous focus() call returns,
   * so a boolean flipped back immediately is not reliable; a timer is.
   */
  const suppressGapPeekBriefly = useCallback((): void => {
    suppressGapPeek.current = true
    if (suppressGapPeekTimer.current !== null) clearTimeout(suppressGapPeekTimer.current)
    suppressGapPeekTimer.current = setTimeout(() => {
      suppressGapPeek.current = false
      suppressGapPeekTimer.current = null
    }, 180)
  }, [])
  useEffect(
    () => () => {
      if (suppressGapPeekTimer.current !== null) clearTimeout(suppressGapPeekTimer.current)
    },
    [],
  )

  const openGapHover = useCallback((gapId: string, anchor: HTMLElement): void => {
    if (suppressGapPeek.current) return
    setHoveredPopover(null)
    const isChip = anchor.hasAttribute('data-gap-chip')
    const chip = isChip
      ? anchor
      : rootRef.current?.querySelector<HTMLElement>(`[data-gap-chip="${gapId.replace(/"/g, '')}"]`) ?? anchor
    setHoveredGap({ anchor: chip, gapId })
  }, [])
  const closeGapHover = useCallback(() => setHoveredGap(null), [])

  /**
   * Expand or collapse one gap. Expanding the first gap freezes the CURRENT effective
   * scale (no auto re-fit), pauses follow while the board is live, and asks the layout
   * effect to scroll the expanded span into view. Collapsing the last one releases the
   * freeze; a manual zoom (`msPerPx !== null`) is left untouched.
   */
  const toggleGap = useCallback(
    (gapId: string): void => {
      setHoveredGap(null)
      setHoveredPopover(null)
      suppressGapPeekBriefly()
      // Only hand focus back to the chart when the activation came from a chart
      // control. A record button in the menu/strip keeps its own focus because its
      // keyed row survives the state change.
      const active = typeof document === 'undefined' ? null : (document.activeElement as HTMLElement | null)
      const fromChartControl =
        active !== null &&
        (active.hasAttribute('data-gap-band') ||
          active.hasAttribute('data-gap-chip') ||
          active.hasAttribute('data-gap-open'))
      pendingFocusGap.current = fromChartControl ? gapId : null
      if (expandedGapIds.has(gapId)) {
        const next = new Set(expandedGapIds)
        next.delete(gapId)
        setExpandedGapIds(next)
        if (next.size === 0) {
          setExpandedScale(null)
          if (msPerPx === null) setFitLatch(null)
        }
        return
      }
      const next = new Set(expandedGapIds)
      next.add(gapId)
      setExpandedGapIds(next)
      if (expandedScale === null) setExpandedScale(baseMsPerPx)
      pendingRevealGap.current = gapId
      if (followActive && live) onFollowChange?.(false)
    },
    [expandedGapIds, expandedScale, baseMsPerPx, msPerPx, followActive, live, onFollowChange, suppressGapPeekBriefly],
  )

  /**
   * Changing the fold rule, the range filter or the session invalidates the expanded
   * set (and the frozen scale) so the new plan is fitted cleanly. Scheme switches keep
   * expansion; only the fixed band width changes.
   */
  const gapResetKey = `${data.sessionId}|${gapPrefs.rule}|${windowSpanMs ?? 'all'}`
  const gapResetRef = useRef<string | null>(null)
  useEffect(() => {
    if (gapResetRef.current === null) {
      gapResetRef.current = gapResetKey
      return
    }
    if (gapResetRef.current === gapResetKey) return
    gapResetRef.current = gapResetKey
    setExpandedGapIds(new Set())
    setExpandedScale(null)
    pendingRevealGap.current = null
    pendingFocusGap.current = null
    setHoveredGap(null)
  }, [gapResetKey])

  /* ------------------------------------------------- measurement + scroll */

  const syncScroll = useCallback(
    () => {
      const el = scrollRef.current
      if (el === null) return
      const top = el.scrollTop
      const left = el.scrollLeft
      setScroll((prev) => (prev.left === left && prev.top === top ? prev : { left, top }))
    },
    [],
  )

  useEffect(() => {
    const el = scrollRef.current
    if (el === null) return
    const apply = (): void => {
      const width = el.clientWidth
      const height = el.clientHeight
      setViewport((prev) =>
        prev.width === width && prev.height === height ? prev : { width, height },
      )
    }
    apply()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', apply)
      return () => window.removeEventListener('resize', apply)
    }
    const observer = new ResizeObserver(apply)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  /**
   * FOLLOW: advance to the edge, then snap back to 3/4.
   *
   * The decision is the exported pure function, so the cycle is a truth table rather
   * than a side effect nobody can test. Inside the viewport it returns `null` and this
   * effect writes nothing, which is what lets `now` drift instead of being pinned.
   */
  useEffect(() => {
    if (follow !== true) return
    const { scrollTo } = shouldFollowScroll({
      follow: true,
      live: isLiveBoard(data),
      nowX: layout.nowX,
      viewportWidth: viewport.width,
      contentWidth: layout.contentWidth,
      scrollLeft: scroll.left,
    })
    if (scrollTo === null) return
    setScroll((previous) => (previous.left === scrollTo ? previous : { ...previous, left: scrollTo }))
    const el = scrollRef.current
    if (el !== null) {
      el.scrollLeft = scrollTo
      syncScroll()
    }
  }, [follow, data, layout.nowX, layout.contentWidth, viewport.width, scroll.left, syncScroll, recenterKey])

  const onScroll = useCallback(() => {
    if (frameRef.current !== 0) return
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0
      syncScroll()
    })
  }, [syncScroll])

  useEffect(
    () => () => {
      if (frameRef.current !== 0) cancelAnimationFrame(frameRef.current)
    },
    [],
  )

  /**
   * After an expansion the layout is wider; keep the newly expanded gap in view with
   * ordinary horizontal scroll, WITHOUT touching the scale (the frozen scale is what
   * keeps active bars where the user left them). Runs before paint so there is no jump.
   */
  useLayoutEffect(() => {
    const id = pendingRevealGap.current
    if (id === null) return
    const gap = layout.gaps.find((entry) => entry.id === id)
    if (gap === undefined || gap.folded) return
    pendingRevealGap.current = null
    const el = scrollRef.current
    if (el === null) return
    const viewLeft = el.scrollLeft
    const viewRight = viewLeft + viewport.width
    if (gap.x < viewLeft + 2 || gap.x + gap.w > viewRight - 2) {
      const maxScroll = Math.max(0, layout.contentWidth - viewport.width)
      const target = clamp(gap.x - Math.min(24, viewport.width / 6), 0, maxScroll)
      if (Math.abs(target - el.scrollLeft) > 0.5) {
        el.scrollLeft = target
        syncScroll()
      }
    }
  }, [layout, viewport.width, syncScroll])

  /** Restore focus to the replacement control after a band<->pill swap (no popover). */
  useLayoutEffect(() => {
    const id = pendingFocusGap.current
    if (id === null) return
    const query = expandedGapIds.has(id)
      ? `[data-gap-open="${id}"]`
      : `[data-gap-band="${id}"], [data-gap-chip="${id}"]`
    const target = rootRef.current?.querySelector<HTMLElement>(query) ?? null
    if (target === null) return
    pendingFocusGap.current = null
    suppressGapPeekBriefly()
    target.focus({ preventScroll: true })
  }, [layout, expandedGapIds, suppressGapPeekBriefly])

  /* ---------------------------------------------------------------- zoom */

  const applyZoom = useCallback(
    (requested: number, cursorX: number) => {
      const el = scrollRef.current
      const next = clampZoomMsPerPx(requested, effectiveMsPerPx)
      if (next === effectiveMsPerPx) return
      if (el !== null) {
        // Use the piecewise map for both directions so the instant under the cursor
        // stays under it even when the board contains folded gaps; with no folds this
        // reduces exactly to the old linear anchor.
        const before = buildGapTimeMap(gapPlan, win, effectiveMsPerPx)
        const after = buildGapTimeMap(gapPlan, win, next)
        const timeAtCursor = before.timeAtX(el.scrollLeft + cursorX)
        pendingScrollLeft.current = Math.max(0, after.xOf(timeAtCursor) - cursorX)
      }
      setMsPerPx(next)
      // A manual zoom wins over the expansion freeze: the new scale is explicit.
      setExpandedScale(null)
    },
    [effectiveMsPerPx, gapPlan, win],
  )

  useLayoutEffect(() => {
    const el = scrollRef.current
    const pending = pendingScrollLeft.current
    if (el === null || pending === null) return
    pendingScrollLeft.current = null
    el.scrollLeft = pending
    // A zoom keeps the cursor's instant under the pointer; that is not the user
    // scrolling, so it is not reported either.
    syncScroll()
  }, [effectiveMsPerPx, syncScroll])

  useEffect(() => {
    const el = scrollRef.current
    if (el === null) return
    // A NATIVE non-passive listener: React's root `onWheel` is passive, so
    // `preventDefault()` there could not stop the page from zooming.
    const handler = (event: WheelEvent): void => {
      if (!(event.ctrlKey || event.metaKey)) return
      event.preventDefault()
      const rect = el.getBoundingClientRect()
      const factor = event.deltaY > 0 ? ZOOM_STEP : 1 / ZOOM_STEP
      applyZoom(effectiveMsPerPx * factor, event.clientX - rect.left)
    }
    el.addEventListener('wheel', handler, { passive: false })
    return () => el.removeEventListener('wheel', handler)
  }, [applyZoom, effectiveMsPerPx])

  const zoomByButton = useCallback(
    (factor: number) => {
      const el = scrollRef.current
      applyZoom(effectiveMsPerPx * factor, el === null ? 0 : el.clientWidth / 2)
    },
    [applyZoom, effectiveMsPerPx],
  )

  /* -------------------------------------------------------------- render */

  /**
   * The right-edge marker comes from the layout, never from the local clock:
   * while live it is NOW, and once the server reports the team stopped the same
   * component renders the FROZEN end time under a different class and label —
   * so a reader never sees a moving "now" on an idle chart.
   */
  /**
   * The lane's `wait_agent` blocks. Placed on the message track, because that row
   * already means "this agent is dealing with someone else"; the turn/step bars
   * above it mean "working", which a wait is precisely not.
   */
  const waitBands = useMemo(() => {
    const out: WaitBandRect[] = []
    // Read the LAYOUT's window and scale, not a re-derivation: they already carry
    // the time filter, and using anything else put every wait off the canvas.
    const laneWindow = { start: layout.window.start, end: layout.window.end }
    // Waits must obey the same folded time map as spans and markers.
    const timeToX = buildGapTimeMap(gapPlan, layout.window, layout.msPerPx).xOf
    data.lanes.forEach((lane, index) => {
      const waits = lane.waits
      if (waits === undefined || waits.length === 0) return
      out.push(
        ...waitBandRects(waits, {
          laneId: lane.id,
          laneIndex: index,
          windowStart: laneWindow.start,
          windowEnd: laneWindow.end,
          msPerPx: layout.msPerPx,
          cull: true,
          viewportWidth: Math.max(1, viewport.width),
          scrollLeft: scroll.left,
          laneY: DEFAULT_HEADER_HEIGHT + index * DEFAULT_LANE_HEIGHT,
          laneHeight: DEFAULT_LANE_HEIGHT,
          timeToX,
        }),
      )
    })
    return out
  }, [data, gapPlan, layout.window, layout.msPerPx, viewport.width, scroll.left])

  /**
   * Does this element own the currently open popover? Stable across renders so it can
   * be handed to every card without invalidating them: the card that owns it derives
   * `true` from its own ref, which is what suspends its native `title`.
   */
  const isPopoverAnchor = useCallback(
    (element: HTMLElement | null): boolean => element !== null && element === hoveredPopover?.anchor,
    [hoveredPopover],
  )

  const endMarker = layout.endMarker
  const chartAria = `${uiLabel('chartAria', {
    lanes: layout.lanes.length,
    tasks: layout.tasks.length,
    from: formatDateTime(win.start, tzOffsetMinutes),
    to: formatDateTime(win.end, tzOffsetMinutes),
  })}${live ? '' : `, ${uiLabel('frozenHint')}`}`
  const drawnPerLane = (box: LaneBox): number => box.lane.tasks.length
  const visibleFoldedGaps = layout.gaps.filter((gap) => gap.folded && gap.visible)
  const expandedGaps = layout.gaps.filter((gap) => !gap.folded)
  const hoveredGapRecord = hoveredGap === null ? undefined : gapPlan.records.find((gap) => gap.id === hoveredGap.gapId)

  return (
    <div
      ref={rootRef}
      className={['dtg-chart', visible ? '' : 'dtg-paused', live ? '' : 'dtg-frozen'].filter(Boolean).join(' ')}
      role="group"
      aria-label={chartAria}
      data-dsh-task-gantt=""
      data-dtg-live={live ? 'true' : 'false'}
      data-gap-scheme={gapPrefs.scheme}
    >
      {gapPrefs.scheme === 'B' && gapPlan.records.length > 0 ? (
        <GapRecordStrip
          gaps={gapPlan.records}
          onToggleGap={toggleGap}
          tzOffsetMinutes={tzOffsetMinutes}
        />
      ) : null}
      <div className="dtg-body">
        <div className="dtg-heads" style={{ width: LANE_HEAD_WIDTH }}>
          <div
            className="dtg-heads-inner"
            style={{ transform: `translateY(${-layout.scrollTop}px)` }}
            role="list"
          >
            <div className="dtg-head-corner" style={{ height: DEFAULT_HEADER_HEIGHT }} role="presentation">
              {uiLabel('activityLabel')}
            </div>
            {layout.lanes.map((lane) => (
              <LaneHead
                key={lane.laneId}
                box={lane}
                tzOffsetMinutes={tzOffsetMinutes}
                drawnTasks={drawnPerLane(lane)}
                color={laneColors.get(lane.laneId)}
                navigate={navigate}
              />
            ))}
          </div>
        </div>

        <div
          className="dtg-scroll"
          ref={scrollRef}
          onScroll={onScroll}
          tabIndex={0}
          aria-label={uiLabel('zoomHint')}
        >
          <div
            className="dtg-canvas"
            style={{ width: layout.contentWidth, height: layout.contentHeight }}
          >
            <Axis
              layout={layout}
              tzOffsetMinutes={tzOffsetMinutes}
              live={live}
              onJumpToNow={onJumpToNow}
              gaps={layout.gaps}
              gapScheme={gapPrefs.scheme}
              onGapToggle={toggleGap}
              onGapHover={openGapHover}
              onGapLeave={closeGapHover}
            />
            <div className="dtg-layer" aria-hidden="true">
              {layout.lanes.map((lane) => (
                <span
                  key={lane.laneId}
                  className={lane.index % 2 === 1 ? 'dtg-lane-bg dtg-lane-bg-alt' : 'dtg-lane-bg'}
                  /* The lane stripe stops at the DATA edge: in follow mode the canvas is
                     wider than the data, and painting the lane into that gutter would
                     claim the session had lanes where it has no events yet. */
                  style={{ top: lane.y, width: layout.dataWidth, height: lane.height }}
                />
              ))}
              {expandedGaps
                .filter((gap) => gap.visible)
                .map((gap) => (
                  <span
                    key={`gap-open-bg:${gap.id}`}
                    className="dtg-gap-open-bg"
                    style={{
                      left: gap.x,
                      width: gap.w,
                      top: DEFAULT_HEADER_HEIGHT,
                      height: Math.max(0, layout.contentHeight - DEFAULT_HEADER_HEIGHT),
                    }}
                  />
                ))}
              {/* Gridlines only where there is data. The AXIS still labels the gutter
                  (see `axisExtentPx`), so the strip reads as future time rather than a
                  bare band; a gridline out there would imply events that do not exist. */}
              {layout.ticks
                .filter((tick) => tick.x <= layout.dataWidth + 1e-6)
                .map((tick) => (
                  <span
                    key={`grid:${tick.time}`}
                    className={tick.major ? 'dtg-gridline dtg-gridline-major' : 'dtg-gridline'}
                    style={{ left: tick.x, height: layout.contentHeight }}
                  />
                ))}
              {/* Wait blocks sit UNDER the message markers: a wait is a period,
                  a marker is an instant. Each one draws both ends: a filled cap at
                  the start, and either a filled cap (it finished) or an open,
                  dashed cap (it is still blocking) at the end. */}
              {waitBands.map((band) => (
                <WaitBand key={`wait:${band.laneId}:${band.start}:${band.end ?? 'open'}`} band={band} />
              ))}
              {/* Two passes so every faint turn band paints UNDER every solid
                  step bar, whatever order the host folded the spans in. These are
                  ALWAYS drawn: the 活动+消息 switch that could hide this layer was
                  removed on request ("这个开关感觉意义不大，取消这个功能吧"). */}
              {layout.spans.map((span, index) =>
                span.kind === 'turn' ? (
                  <SpanBar key={`turn:${index}:${spanKey(span)}`} span={span} color={laneColors.get(span.laneId)} />
                ) : null,
              )}
              {layout.spans.map((span, index) =>
                span.kind === 'step' ? (
                  <SpanBar key={`step:${index}:${spanKey(span)}`} span={span} color={laneColors.get(span.laneId)} />
                ) : null,
              )}
              {/* Message markers paint ON TOP of the bars: they are the finest
                  detail on the chart and must stay legible. */}
              {layout.messages.map((marker) => (
                <MessageMarker
                  key={`msg:${marker.key}`}
                  marker={marker}
                  laneName={laneNameOf.get(marker.laneId) ?? marker.laneId}
                  paint={markerPaint(marker, laneColors, laneIdOf, userPaint, systemPaint)}
                  selected={marker.key === selectedMessageKey}
                  onSelect={onSelectMessage}
                  tzOffsetMinutes={tzOffsetMinutes}
                  onHoverChange={(element) => {
                    if (element === null) {
                      setHoveredPopover(null)
                      return
                    }
                    setHoveredGap(null)
                    const resolved = markerPaint(marker, laneColors, laneIdOf, userPaint, systemPaint)
                    const questionDetail = marker.question
                    setHoveredPopover({
                      anchor: element,
                      kind: 'message',
                      message:
                        marker.kind === 'question' ? (
                          <QuestionPopoverBody
                            laneName={laneNameOf.get(marker.laneId) ?? marker.laneId}
                            when={formatDateTime(marker.time, tzOffsetMinutes)}
                            question={questionDetail}
                          />
                        ) : (
                          <MessagePopoverBody
                            kind={marker.kind}
                            route={`${uiLabel(messageRouteKey(marker.kind, resolved.direction === 'outgoing'))} ${resolved.peerName}`}
                            when={formatDateTime(marker.time, tzOffsetMinutes)}
                            preview={marker.preview ?? ''}
                          />
                        ),
                    })
                  }}
                  isPopoverAnchor={isPopoverAnchor}
                />
              ))}
              {endMarker !== null && endMarker.visible ? (
                <span
                  className={live ? 'dtg-now' : 'dtg-now dtg-now-ended'}
                  style={{ left: endMarker.x }}
                />
              ) : null}
            </div>
            {layout.tasks.map((rect) => (
              <TaskCard
                key={`${rect.task.id}@${rect.laneIndex}`}
                rect={rect}
                selected={rect.task.id === selectedTaskId}
                onSelectTask={onSelectTask}
                tzOffsetMinutes={tzOffsetMinutes}
                msPerPx={layout.msPerPx}
                color={laneColors.get(rect.laneId)}
                onHoverChange={(element) => {
                  if (element !== null) setHoveredGap(null)
                  setHoveredPopover(element === null ? null : { anchor: element, kind: 'task', taskId: rect.task.id })
                }}
                isPopoverAnchor={isPopoverAnchor}
              />
            ))}
            {layout.lanes.map((lane) =>
              lane.lane.spans.length === 0 &&
              lane.lane.tasks.length === 0 &&
              (lane.lane.messages?.length ?? 0) === 0 ? (
                <span
                  key={`empty:${lane.laneId}`}
                  className="dtg-empty-lane"
                  style={{ left: 6, top: lane.y + 20 }}
                >
                  {t('noTask')}
                </span>
              ) : null,
            )}
            {visibleFoldedGaps.map((gap) => {
              const summary = gapSummaryText(gap)
              const range = gapRangeText(gap, tzOffsetMinutes)
              const aria = uiLabel(gap.folded ? 'gapAriaFold' : 'gapAriaOpen', { summary, range })
              return (
                <button
                  key={`gap-band:${gap.id}`}
                  type="button"
                  className={gapPrefs.scheme === 'A' ? 'dtg-gap-band dtg-gap-band-a' : 'dtg-gap-band dtg-gap-band-b'}
                  data-gap-band={gap.id}
                  aria-expanded={false}
                  aria-label={aria}
                  style={{
                    left: gap.x,
                    width: gap.w,
                    top: DEFAULT_HEADER_HEIGHT,
                    height: Math.max(0, layout.contentHeight - DEFAULT_HEADER_HEIGHT),
                  }}
                  onClick={() => toggleGap(gap.id)}
                  onMouseEnter={(event) => openGapHover(gap.id, event.currentTarget)}
                  onMouseLeave={closeGapHover}
                  onFocus={(event) => openGapHover(gap.id, event.currentTarget)}
                  onBlur={closeGapHover}
                >
                  {gapPrefs.scheme === 'A' ? (
                    <span className="dtg-gap-label">{summary}</span>
                  ) : null}
                </button>
              )
            })}
            {expandedGaps
              .filter((gap) => gap.x + gap.w >= scroll.left - 80 && gap.x <= scroll.left + viewport.width + 80)
              .map((gap) => {
                const summary = gapSummaryText(gap)
                const range = gapRangeText(gap, tzOffsetMinutes)
                const aria = uiLabel(gap.folded ? 'gapAriaFold' : 'gapAriaOpen', { summary, range })
                const width = Math.min(300, Math.max(58, gap.w - 12))
                const left = Math.max(0, Math.min(gap.x + 6, Math.max(0, layout.contentWidth - width - 4)))
                return (
                  <button
                    key={`gap-open:${gap.id}`}
                    type="button"
                    className="dtg-gap-open-pill"
                    data-gap-open={gap.id}
                    aria-expanded={true}
                    aria-label={aria}
                    style={{
                      left,
                      width,
                      top: DEFAULT_HEADER_HEIGHT + 6,
                    }}
                    onClick={() => toggleGap(gap.id)}
                    onMouseEnter={(event) => openGapHover(gap.id, event.currentTarget)}
                    onMouseLeave={closeGapHover}
                    onFocus={(event) => openGapHover(gap.id, event.currentTarget)}
                    onBlur={closeGapHover}
                  >
                    <span className="dtg-gap-open-text">{summary}</span>
                    <span className="dtg-gap-open-action">{uiLabel('gapCollapse')}</span>
                  </button>
                )
              })}
          </div>
        </div>
      </div>

      {/*
        The hover popover lives here, a SIBLING of `.dtg-scroll` and outside
        `.dtg-canvas`. Two separate traps made that mandatory, both measured:

        1. an absolutely-positioned descendant adds to its ancestor's scrollable
           overflow — a 148px caption once inflated `.dtg-scroll` from 248 to 399
           and broke the follow toggle;
        2. `.dtg-scroll` is `overflow: auto` and `.dtg-canvas` is `overflow: hidden`,
           so a fixed popover rendered inside either is CLIPPED. Measured while it
           was inside: the box was 280px wide at x=338 while the scroller ended at
           x=380, and `elementFromPoint` beyond that returned BODY — 238px of the
           popover, including all of its text, was invisible.

        `position: fixed` from the card's own `getBoundingClientRect()` then places
        it in viewport coordinates, where neither container can clip it.
      */}
      {hoveredGap !== null && hoveredGapRecord !== undefined ? (
        <HoverPopover anchor={hoveredGap.anchor}>
          <GapHoverBody
            gap={hoveredGapRecord}
            scheme={gapPrefs.scheme}
            tzOffsetMinutes={tzOffsetMinutes}
          />
        </HoverPopover>
      ) : null}
      {hoveredPopover === null ? null : (
        <HoverPopover anchor={hoveredPopover.anchor}>
          {hoveredPopover.kind === 'message'
            ? hoveredPopover.message
            : (() => {
                /**
                 * Resolved HERE, on every render, so `now` is current. A task that is
                 * still running therefore shows a duration that grows with the clock,
                 * which is the whole point of the descriptor above.
                 */
                const live = layout.tasks.find((rect) => rect.task.id === hoveredPopover.taskId)?.task
                const task = live ?? data.tasks.find((candidate) => candidate.id === hoveredPopover.taskId)
                return task === undefined ? null : (
                  <TaskPopoverBody task={task} tzOffsetMinutes={tzOffsetMinutes} now={now} />
                )
              })()}
        </HoverPopover>
      )}

      <div className="dtg-foot">
        <button
          type="button"
          className="dtg-foot-btn"
          onClick={() => zoomByButton(1 / ZOOM_STEP)}
          title={uiLabel('zoomOut')}
          aria-label={uiLabel('zoomOut')}
        >
          −
        </button>
        <button
          type="button"
          className="dtg-foot-btn"
          onClick={() => {
            setMsPerPx(null)
            setExpandedScale(null)
            setFitLatch(null)
          }}
          title={uiLabel('zoomReset')}
          aria-label={uiLabel('zoomReset')}
        >
          ⤢
        </button>
        <button
          type="button"
          className="dtg-foot-btn"
          onClick={() => zoomByButton(ZOOM_STEP)}
          title={uiLabel('zoomIn')}
          aria-label={uiLabel('zoomIn')}
        >
          +
        </button>
        <span className="dtg-zoom-readout" title={uiLabel('zoomHint')}>
          {uiLabel('zoomLevel', {
            seconds: (effectiveMsPerPx / 1000).toFixed(effectiveMsPerPx < 1000 ? 2 : 0),
          })}
        </span>
        <span className="dtg-spacer" />
        <button
          type="button"
          className="dtg-foot-btn dtg-foot-legend"
          onClick={() => setLegendOpen((open) => !open)}
          aria-expanded={legendOpen}
          aria-haspopup="dialog"
          title={uiLabel('legendHint')}
        >
          {uiLabel('legendButton')}
        </button>
      </div>
      {legendOpen ? (
        <LegendPopover
          markerCount={markerCount}
          waitBandCount={waitBandCount}
          gapCount={gapPlan.records.length}
          unplaced={layout.unplacedTaskIds.length}
          live={live}
          onClose={() => setLegendOpen(false)}
        />
      ) : null}
      {gapMenuOpen === true && gapMenuAnchor?.current != null ? (
        <GapMenu
          anchor={gapMenuAnchor.current}
          plan={gapPlan}
          preferences={gapPrefs}
          onChangePreferences={onChangeGapPreferences}
          onToggleGap={toggleGap}
          onClose={onCloseGapMenu ?? (() => undefined)}
          tzOffsetMinutes={tzOffsetMinutes}
        />
      ) : null}
    </div>
  )
}

/* ------------------------------------------------------------- sub-parts */

function spanKey(span: SpanRect): string {
  return `${span.laneId}:${span.kind}:${span.start}:${span.end}:${span.turn ?? ''}:${span.step ?? ''}`
}


function statusText(status: string | undefined): string {
  if (status === undefined) return '—'
  return status === 'pending' ||
    status === 'in_progress' ||
    status === 'completed' ||
    status === 'deleted'
    ? taskStatusText(status)
    : memberStatusText(status as MemberStatus)
}

/**
 * One lane head — the y-axis label, and (requirement 2) the click target that
 * opens that member's conversation.
 *
 * Clickability is decided SOLELY by `lane.navigation`: a lane with no session
 * behind it (the `unassigned` bucket, a roster row without an id) stays a plain
 * `listitem` with no pointer affordance, so nothing invites a click that cannot
 * go anywhere. When it IS navigable the head becomes a real `<button>` inside
 * the listitem, which keeps list semantics and gives Enter/Space for free.
 */
function LaneHead({
  box,
  tzOffsetMinutes,
  drawnTasks,
  color,
  navigate,
}: {
  box: LaneBox
  tzOffsetMinutes: number
  drawnTasks: number
  color?: LaneColorTokens | undefined
  navigate?: ((target: LaneNavigation) => boolean) | undefined
}): ReactNode {
  const lane = box.lane
  const status = lane.status ?? 'idle'
  const activity = laneActivity(lane)
  const working = activity.working
  /**
   * The tooltip carries the FULL sentence the head column is too narrow to print
   * (`正在运行命令：pnpm vitest run`), because the user's reference row reads
   * `正在分析请求` and a 2-4 character word cannot say that. `detail` is appended only when
   * the host supplied one, and it is already bounded to ACTIVITY_DETAIL_MAX.
   */
  const activityTip = activityTooltip(activity)
  const statusTitle = activityTip === null
    ? undefined
    : activityTip.detail === null
      ? uiLabel(activityTip.fullKey)
      : `${uiLabel(activityTip.fullKey)}：${activityTip.detail}`
  const ink = `dtg-ink dtg-ink-${status}`
  const spans = lane.spans.length
  const messages = lane.messages?.length ?? 0
  const navigation = lane.navigation
  const navigable = navigation !== undefined && navigate !== undefined
  const aria = navigable
    ? `${uiLabel('laneAria', { name: lane.name, status: statusText(status), tasks: drawnTasks, spans })}, ${t('openSession')}`
    : uiLabel('laneAria', { name: lane.name, status: statusText(status), tasks: drawnTasks, spans })
  const detail = [
    lane.name,
    roleText(lane.role),
    statusText(status),
    lane.model ?? '',
    lane.createdAt === undefined ? '' : formatDateTime(lane.createdAt, tzOffsetMinutes),
    lane.error ?? '',
    /** FULL phrasing here on purpose: the head row is compact, the tooltip is not. */
    messages > 0 && drawnTasks > 0
      ? uiLabel('countsFullLabel', { tasks: drawnTasks, messages })
      : messages > 0
        ? uiLabel('messageCountLabel', { count: messages })
        : drawnTasks > 0
          ? `${drawnTasks} ${uiLabel('tasksLabel')}`
          : '',
    navigable ? t('openSession') : t('noSession'),
  ]
    .filter((part) => part !== '')
    .join(' · ')
  // The identity colour is painted on the row's left edge and on the lane dot.
  // The status GLYPH and word stay status-driven, so colour is never the only
  // signal for "who" vs "what state".
  const rowStyle: CSSProperties = {
    height: box.height,
    ...(color === undefined ? {} : { borderLeftColor: color.bar }),
  }

  const body = (
    <>
      <div className="dtg-head-top">
        {/* The identity DOT was removed: the name pill already carries the lane colour,
            and the single status indicator on the right is the one status mark. */}
        {/* The identity colour is the NAME's background, with white text — the user's
            ask: "改成是 agent 名称的背景色，例如 lead 文字是白色，有个背景色是蓝色".
            It used to be a 2px border on the row's left edge, which read as a hairline
            rather than as identity. The colour is set inline because the CSS must stay
            free of literal paint (the theme scan enforces that), and `color.bar` is
            already resolved by `lanePaint` into `var(...)` or a `color-mix(...)`. */}
        <span
          className="dtg-head-name"
          title={lane.name}
          // BOTH the fill and the ink come from the payload. The ink must, because the
          // theme's "text on a saturated fill" ALIAS flips with the skin (white in the
          // light one, `#353638` in the dark one) and on a blue fill that is 2.34:1. The
          // host sends a static white for exactly this reason; hardcoding the alias here
          // or in the stylesheet would put dark grey text on a blue pill in the dark skin.
          style={color === undefined ? undefined : { background: color.bar, color: lanePaint(color.on) }}
        >
          {lane.name}
        </span>
        {/*
          A small rotating spinner while the agent is working, the same IDEA as the
          `dsh-turn-outline` plugin the user pointed at ("就好像 任务管理那个插件一样") but
          with our own markup, tokens and keyframes.

          It REPLACES the static glyph rather than sitting beside it: the glyph already
          means "status", so two status marks in a 24px row would crowd it, and the head
          must not grow. The glyph returns the moment the lane stops working.
        */}
        {/*
          The top row is now JUST the pill and the status mark. The status WORD moved to
          the meta line, because keeping it here squeezed the name: the user's screenshot
          showed `le.` / `ui.` with the name ellipsised, which they rejected outright.
          A 24px row with three items (pill + word + spinner) could not hold a name.
        */}
        <span className={ink} aria-hidden="true">
          {working ? (
            <span className="dtg-spin" />
          ) : (
            <span className="dtg-glyph">{STATUS_GLYPH[status] ?? '·'}</span>
          )}
        </span>
      </div>
      <div className="dtg-head-meta">
        {/*
          Status word FIRST, then the counts: `运行中 · 5 任务 · ✉ 259`, in the meta line.
          The word is a separate span rather than being folded into the joined text so the
          filter/styling can treat it independently, and so the counts keep their own
          ellipsis behaviour.
        */}

        {/* NO role badge here. It was a bordered chip printing the role, and for the Lead
            it printed "Lead" directly under a name pill that already said the same word
            — the user's "下面多了一个白色框+ agent名称，这个已经是多余的了". Removing it
            also frees 16px of the head column, which was at zero margin.
            The role is not lost: it stays in the row's tooltip and accessible name. */}
        {/*
          ONE line: `空闲 · 3 任务 · ✉5`. The user, looking at a 9-lane board:
          "「状态，任务数量，消息数量」是不是可以变成一行，这样泳道图下方就会留有这么多的空位"
          — three stacked rows cost three line boxes per lane, and the lane height is
          driven by the track stack, so those rows were pure padding.

          Joined with a middle dot and rendered as a single nowrap text node, so a long
          name/label degrades by truncating (ellipsis) rather than by wrapping into the
          rows we just removed.
        */}
        <span
          className="dtg-head-meta-text"
          title={messages > 0 ? uiLabel('messageCountLabel', { count: messages }) : undefined}
        >
          {/*
            NO status word here. The user: "「空闲」这个状态文本我觉得没必要了" — the
            status is already carried by the glyph beside the name pill, and it stays in
            the row's aria-label and title (`detail` above), so nothing is lost for a
            screen reader or a tooltip.
            Dropping it also fixes the truncation the user photographed
            (`空闲 · 5 任务 · …`): it frees ~30px, which is what the message count needed
            to fit inside the head column instead of being ellipsised away.
          */}
          {/*
            FULL COUNT WORDING IS BACK (`5 任务 · ✉ 407`). The compact `5 · ✉ 407` existed
            only because the activity word shared this box and the pair could not fit the
            107px column — that was a compromise against silent truncation, never a
            preference. With the word moved to its own row below, the counts have the whole
            column again (measured: `5 任务 · ✉ 1234` is ~80px of 107px), so the words
            任务/消息 belong here for everyone, not just in the tooltip.
          */}
          {[
            drawnTasks > 0 ? `${drawnTasks} ${uiLabel('tasksLabel')}` : null,
            messages > 0 ? `✉ ${messages}` : null,
          ]
            .filter((part) => part !== null)
            .join(' · ')}
        </span>
      </div>
      {/*
        THE ACTIVITY WORD GETS ITS OWN ROW, BELOW THE COUNTS. The user: "这个文本应该出现
        在统计数据的下方（任务数和消息数）". Three rows total: the pill row, the counts row,
        and this line.

        Only a working lane has a word (idle lanes say nothing, unchanged). The fallback
        chain still applies: `lane.activity` present → its short word; absent but the lane
        is working → 运行中 / 启动中; idle → nothing.
      */}
      {activity.statusKey === null ? null : (
        <div className="dtg-head-activity" title={statusTitle}>
          <span className="dtg-head-status" aria-hidden="true">{uiLabel(activity.statusKey)}</span>
        </div>
      )}
    </>
  )

  const rowClass = status === 'idle' ? 'dtg-head-row dtg-head-row-idle' : 'dtg-head-row'

  if (!navigable || navigation === undefined) {
    return (
      <div className={rowClass} style={rowStyle} role="listitem" aria-label={aria} title={detail}>
        {body}
      </div>
    )
  }

  return (
    <div className={rowClass} style={rowStyle} role="listitem" aria-label={aria} title={detail}>
      <button
        type="button"
        className="dsh-task-gantt-lane-head-navigable dtg-head-btn"
        style={{ height: box.height - 2 }}
        title={detail}
        aria-label={`${lane.name}: ${t('openSession')}`}
        onClick={() => {
          // A hostile/broken host must not break the chart: the shell's callback
          // already catches, but a stray throw here would still unmount the tab.
          try {
            navigate(navigation)
          } catch {
            /* silent: a jump that did not happen changes nothing on screen */
          }
        }}
      >
        {body}
      </button>
    </div>
  )
}

function Axis({
  layout,
  tzOffsetMinutes,
  live,
  onJumpToNow,
  gaps,
  gapScheme,
  onGapToggle,
  onGapHover,
  onGapLeave,
}: {
  layout: TimelineLayout
  tzOffsetMinutes: number
  live: boolean
  onJumpToNow?: (() => void) | undefined
  gaps: readonly GapFoldRect[]
  gapScheme: GapScheme
  onGapToggle: (gapId: string) => void
  onGapHover: (gapId: string, anchor: HTMLElement) => void
  onGapLeave: () => void
}): ReactNode {
  const marker = layout.endMarker
  // The axis clips at the canvas edge; near the right edge the label flips to
  // the left of its line so it stays readable.
  const flipLabel = marker !== null && marker.x > layout.contentWidth - 60
  // A folded trailing gap puts its chip right against the NOW line; the NOW capsule
  // would cover that chip and its label. The toolbar NOW button still jumps to now,
  // so the axis capsule steps aside for the gap record.
  const nowHeadHidden = gaps.some((gap) => gap.trailing && gap.folded)
  const locale = currentLocale()
  return (
    <div className="dtg-axis" style={{ height: DEFAULT_HEADER_HEIGHT, width: layout.contentWidth }}>
      {gaps.filter((gap) => gap.folded && gap.visible).map((gap) => {
        const chipWidth = gapScheme === 'A' ? Math.min(44, Math.max(18, gap.w - 4)) : 18
        const left = gap.x + Math.max(0, (gap.w - chipWidth) / 2)
        const summary = gapSummaryText(gap)
        const range = gapRangeText(gap, tzOffsetMinutes)
        const aria = uiLabel('gapAriaFold', { summary, range })
        return (
          <button
            key={`gap-chip:${gap.id}`}
            type="button"
            className={gapScheme === 'A' ? 'dtg-gap-chip dtg-gap-chip-a' : 'dtg-gap-chip dtg-gap-chip-b'}
            data-gap-chip={gap.id}
            aria-expanded={false}
            aria-label={aria}
            style={{ left, width: chipWidth }}
            onClick={() => onGapToggle(gap.id)}
            onMouseEnter={(event) => onGapHover(gap.id, event.currentTarget)}
            onMouseLeave={onGapLeave}
            onFocus={(event) => onGapHover(gap.id, event.currentTarget)}
            onBlur={onGapLeave}
          >
            <GapBreakIcon />
            {gapScheme === 'A' ? <span>{formatGapCompact(gap.durationMs, locale)}</span> : null}
          </button>
        )
      })}
      {layout.ticks.map((tick) => (
        <span
          key={`tick:${tick.time}`}
          className={tick.major ? 'dtg-tick dtg-tick-major' : 'dtg-tick'}
          style={{ left: tick.x }}
        >
          {/*
            A label whose text would cross the canvas edge flips to the LEFT of its
            line, the same way the now-head does. Without this the headroom's own tick
            was half cut off (measured: its label ran to x=338 of a 310px canvas), so the
            strip that exists to avoid an empty edge showed a clipped one instead.
          */}
          <span
            className={
              tick.x > layout.contentWidth - 60 ? 'dtg-tick-label dtg-tick-label-flip' : 'dtg-tick-label'
            }
          >
            {tick.label}
          </span>
        </span>
      ))}
      {marker === null || !marker.visible || nowHeadHidden ? null : (
        <button
          type="button"
          className={live ? 'dtg-now-head' : 'dtg-now-head dtg-now-head-ended'}
          style={{ left: marker.x, ...(flipLabel ? { transform: 'translateX(-100%)' } : {}) }}
          onClick={() => onJumpToNow?.()}
          title={
            live
              ? `${uiLabel('jumpToNow')} · ${formatDateTime(marker.time, tzOffsetMinutes)}`
              : `${uiLabel('endedLabel')} ${formatDateTime(marker.time, tzOffsetMinutes)}`
          }
          aria-label={
            live
              ? `${uiLabel('jumpToNow')} · ${formatDateTime(marker.time, tzOffsetMinutes)}`
              : `${uiLabel('endedLabel')} ${formatDateTime(marker.time, tzOffsetMinutes)}`
          }
        >
          {live
            ? `${uiLabel('nowLabel')} · ${formatClock(marker.time, tzOffsetMinutes, { seconds: false })}`
            : `${uiLabel('endedLabel')} · ${formatClock(marker.time, tzOffsetMinutes, { seconds: false })}`}
        </button>
      )}
    </div>
  )
}

function SpanBar({ span, color }: { span: SpanRect; color?: LaneColorTokens | undefined }): ReactNode {
  const classes = ['dtg-step']
  if (span.kind === 'turn') classes[0] = 'dtg-turn'
  else if (span.open) classes.push('dtg-step-open', 'dtg-span-open')
  const style: CSSProperties = {
    left: span.x,
    top: span.y,
    width: span.w,
    height: span.h,
    ...(color === undefined ? {} : { background: color.bar }),
  }
  return <span className={classes.join(' ')} style={style} title={spanTitle(span)} />
}

/**
 * One `wait_agent` block: a low-saturation band with a cap at EACH end.
 *
 * Both ends are drawn because the user asked to see when a wait began and when
 * it ended. The end cap differs by outcome:
 *   - finished, and a peer arrived -> a solid cap;
 *   - finished, timed out         -> a differently shaped cap (bar), so "nobody
 *     ever came" is visible without reading the tooltip;
 *   - still blocking              -> NO cap, and the band fades out, because that
 *     end has not happened yet;
 *   - outcome unreadable          -> a neutral cap, never a guess.
 */
function WaitBand({ band }: { band: WaitBandRect }): ReactNode {
  const classes = ['dtg-wait']
  if (band.open) classes.push('dtg-wait-open')
  else if (band.timedOut === true) classes.push('dtg-wait-timeout')
  else if (band.timedOut === false) classes.push('dtg-wait-woken')
  else classes.push('dtg-wait-unknown')
  const seconds = band.end === null ? null : Math.round((band.end - band.start) / 1000)
  const outcome =
    band.open
      ? uiLabel('waitOutcomeOpen')
      : band.timedOut === true
        ? uiLabel('waitOutcomeTimedOut')
        : band.timedOut === false
          ? uiLabel('waitOutcomeWoken')
          : uiLabel('waitOutcomeUnknown')
  const from = formatDateTime(band.start, -new Date(band.start).getTimezoneOffset())
  // An open wait states its outcome once, not twice: the duration IS "still
  // blocking" there, so a separate duration phrase repeated the same words.
  const label =
    seconds === null
      ? uiLabel('waitAriaOpen', { from, outcome })
      : uiLabel('waitAria', { from, duration: uiLabel('waitSeconds', { count: seconds }), outcome })
  return (
    <span
      className={classes.join(' ')}
      style={{ left: band.x, top: band.y, width: band.w, height: band.h }}
      title={label}
      aria-label={label}
      data-lane-wait={band.laneId}
      data-wait-open={band.open ? 'true' : 'false'}
      data-wait-outcome={band.open ? 'open' : band.timedOut === true ? 'timeout' : band.timedOut === false ? 'woken' : 'unknown'}
    >
      {/* start cap: always present, the wait definitively began */}
      <span className="dtg-wait-cap dtg-wait-cap-start" aria-hidden="true" />
      {/* end cap: only when the end exists */}
      {band.open ? null : <span className="dtg-wait-cap dtg-wait-cap-end" aria-hidden="true" />}
    </span>
  )
}

function spanTitle(span: SpanRect): string {
  const head = span.open ? `${span.kind} · ${uiLabel('spanOpen')}` : span.kind
  const parts = [head]
  if (span.turn !== undefined) parts.push(`turn ${span.turn}`)
  if (span.step !== undefined) parts.push(`step ${span.step}`)
  return parts.join(' · ')
}

/** Human-readable `from`/`to` of one message marker. */
function speakerName(speaker: { kind: string; name: string } | undefined): string {
  if (speaker === undefined) return '—'
  if (speaker.kind === 'user') return t('you')
  return speaker.name === '' ? speaker.kind : speaker.name
}

/**
 * One message marker: "at this moment, X told Y something".
 *
 * The time is the message's own record — decimation can omit a marker, but it
 * can never move one, so every tooltip states a fact. The marker carries a
 * redundant, non-colour signal too (`✉` for a delivery, `✎` for the human's own
 * prompt, plus a solid vs dotted outline), because colour alone must not be the
 * only way to tell "I said this" from "a teammate said this".
 */
/* ------------------------------------------------------------------ waits */

/** Local finite-number guard, so wait geometry never depends on an unexported helper. */
function finiteOr(value: number | null | undefined, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

/** One `wait_agent` block, in content px. */
export interface WaitBandRect {
  laneId: string
  laneIndex: number
  /** Epoch ms the wait started. Never clamped away: the START is a fact. */
  start: number
  /** Epoch ms it returned, or `null` while it is still blocking (open end). */
  end: number | null
  /** `true` while `end` is null: drawn out to the NOW edge and left open. */
  open: boolean
  /**
   * `true` / `false` from the tool result, or UNDEFINED when it could not be
   * read. Undefined renders neutrally — guessing here would assert something
   * about what an agent was doing that the log does not say.
   */
  timedOut: boolean | undefined
  timeoutMs: number | undefined
  x: number
  w: number
  /** Vertical placement on the message track. */
  y: number
  h: number
  /**
   * `true` when the wait began BEFORE this window: the band is clipped to x = 0,
   * so its left edge is the window, not the real start.
   */
  clippedLeft: boolean
  /** Left (start) and right (end) caps, so "begin and end" are both legible. */
  capLeftX: number
  capRightX: number
  viewX: number
  visible: boolean
}

/**
 * Lay out a lane's `wait_agent` spans on the ACTIVITY track, coinciding with the
 * turn band and the step bar centred inside it.
 *
 * This row was originally the message track, on the reasoning that a wait is a
 * social act ("blocked on a teammate") while the activity bars mean "working". The
 * user overruled that: "我觉得等待的灰色条可以重合在 span，这样表达更清晰" — a wait is
 * ALSO what the agent was doing during that stretch, so drawing it on the span it
 * belongs to reads more directly than putting it on a different row. The wait is
 * still told apart from work by its own texture and caps, not by its row.
 *
 * Only the vertical slice moved; the caps, the striped mask, the
 * open/timedOut/unknown classes and the window behaviour are unchanged.
 *
 * @param waits - the lane's waits, in any order.
 * @param input - the window and scale to project into content px.
 */
export function waitBandRects(
  waits: readonly LaneWait[],
  input: {
    laneId: string
    laneIndex: number
    windowStart: number
    windowEnd: number
    msPerPx: number
    cull?: boolean
    viewportWidth?: number
    scrollLeft?: number
    /** Top of the lane row in content px; the band is placed on the message track. */
    laneY?: number
    /** Height of the lane row, used to size the band. */
    laneHeight?: number
    /** Optional piecewise time map; folded charts pass the same map as the lanes. */
    timeToX?: (time: number) => number
  },
): WaitBandRect[] {
  const msPerPx = input.msPerPx > 0 ? input.msPerPx : 1
  const width = input.viewportWidth ?? Number.POSITIVE_INFINITY
  const scrollLeft = input.scrollLeft ?? 0
  const piecewise = input.timeToX
  const toX = (time: number): number => {
    const clamped = clamp(time, input.windowStart, input.windowEnd)
    return piecewise === undefined ? (clamped - input.windowStart) / msPerPx : piecewise(clamped)
  }
  const out: WaitBandRect[] = []
  for (const wait of waits) {
    if (wait === null || typeof wait !== 'object') continue
    const start = finiteOr(wait.start, Number.NaN)
    if (!Number.isFinite(start)) continue
    const resolvedEnd = finiteOr(wait.end ?? Number.NaN, Number.NaN)
    const open = wait.end === null || wait.end === undefined || !Number.isFinite(resolvedEnd)
    const end = open ? null : resolvedEnd
    // Same window test the tasks and spans use, so a filtered board treats every
    // kind of interval consistently: an interval entirely BEFORE the window is
    // gone, one that straddles the left edge is kept and clipped to x = 0, and an
    // open wait takes the window end as its right edge so it is always in view.
    const effectiveEnd = end === null ? input.windowEnd : end
    if (!inWindow(start, effectiveEnd, { start: input.windowStart, end: input.windowEnd })) continue
    const clippedLeft = start < input.windowStart
    const startX = toX(start)
    const endX = end === null ? toX(input.windowEnd) : toX(end)
    const x = Math.min(startX, endX)
    // An open wait runs to the window edge; a closed one keeps its real duration.
    const w = Math.max(1, Math.abs(endX - startX))
    const viewX = x - scrollLeft
    const visible = viewX + w >= 0 && viewX <= width
    if (input.cull === true && !visible) continue
    out.push({
      laneId: input.laneId,
      laneIndex: input.laneIndex,
      start,
      end,
      open,
      timedOut: wait.timedOut,
      timeoutMs: wait.timeoutMs,
      x,
      w,
      clippedLeft,
      // On the ACTIVITY track, coinciding with the turn band and the step bar inside
      // it: the user asked for the wait to overlap the span ("等待的灰色条可以重合在
      // span，这样表达更清晰"), because a wait IS what the agent was doing during that
      // stretch — it was blocked on a teammate.
      y: (input.laneY ?? 0) + ACTIVITY_TRACK_TOP,
      h: ACTIVITY_TRACK_HEIGHT,
      capLeftX: x,
      capRightX: x + w,
      viewX,
      visible,
    })
  }
  return out
}

/**
 * Decide where the scroll container should be so the NOW edge stays in view.
 *
 * A pure truth table rather than "did we call scrollTo": what matters is the
 * behaviour in each combination, not how many times something was invoked.
 *
 * - follow OFF: never move the container. The user's manual scroll position is
 *   theirs; we do not fight it, and we never flip the toggle behind their back.
 * - follow ON but not live (nobody working): nothing moves, so nothing to chase.
 * - otherwise: put the NOW line at `viewportWidth - margin`, clamped to the
 *   scrollable range. With a time filter the range is short, so this collapses to
 *   "scroll to the far right" — one code path for both cases.
 *
 * @param input - the current follow flag, liveness and geometry.
 * @returns the absolute `scrollLeft` to apply, or `null` to leave it alone.
 */
export function shouldFollowScroll(input: {
  follow: boolean
  live: boolean
  nowX: number
  viewportWidth: number
  contentWidth: number
  scrollLeft: number
  /**
   * Retained for callers that want a tighter inset; the default is now the FOLLOW
   * gutter itself, so following and the layout agree on one number.
   */
  margin?: number
}): { scrollTo: number | null } {
  if (!input.follow || !input.live) return { scrollTo: null }
  const maxScroll = Math.max(0, input.contentWidth - input.viewportWidth)
  if (maxScroll <= 0) return { scrollTo: null }
  /**
   * HYSTERESIS, not a pin.
   *
   * 0.2.19 pinned `now` to 3/4 by re-targeting on EVERY call, which is not what was
   * asked for. The user corrected it:
   *
   *   > 他不是永远停在 3/4 位置，而是条到这个位置后，时间线往后推，推到边缘位置又再回到
   *   > 3/4，这个意思
   *
   * So the cycle is: snap `now` to 3/4, then LEAVE THE SCROLL ALONE while time advances
   * (the line drifts right on its own and eats the headroom), and only when it reaches
   * the right edge snap it back to 3/4 again.
   *
   * Therefore: a target is returned ONLY when `now` has reached or passed the right
   * edge. Anywhere inside the viewport this returns `null`, which is what makes the
   * drift observable — the scroll container is not touched at all.
   *
   * The tail tolerance is half a pixel so a sub-pixel overshoot does not skip the
   * trigger; it is far smaller than the ~1/4 viewport the snap moves.
   */
  const nowViewX = input.nowX - input.scrollLeft
  if (nowViewX < input.viewportWidth - 0.5) return { scrollTo: null }
  const gutter = input.margin ?? input.viewportWidth * FOLLOW_GUTTER_RATIO
  const target = clamp(input.nowX - (input.viewportWidth - gutter), 0, maxScroll)
  // Already where the snap would put it: do nothing rather than write the same value.
  if (Math.abs(target - input.scrollLeft) < 0.5) return { scrollTo: null }
  return { scrollTo: target }
}

/**
 * The paint + direction a marker needs, resolved outside JSX so a test can
 * assert it (verify imports {@link markerPaint} rather than walking elements,
 * so the tested function and the painted result cannot drift).
 */
export interface MarkerPaint {
  paint: LaneColorTokens
  direction: MessageDirection
  peerName: string
  peerMatched: boolean
  isUser: boolean
}

/**
 * Colour a message marker for the lane it is drawn on.
 *
 * The colour is always the COUNTERPART's lane colour ("A's lane shows B's
 * colour"), while the user's own fixed two-tone paint is used whenever the
 * counterpart is the human. A counterpart that is not a lane of this board
 * (`system`, or a member already gone) falls back to the neutral paint instead
 * of an invented one, and `peerMatched` carries that fact into the tooltip.
 */
export function markerPaint(
  marker: MessageMarkerRect,
  laneColors: Map<string, LaneColorTokens>,
  laneIdOf: (sessionId: string) => string | null,
  userPaint: LaneColorTokens,
  systemPaint: LaneColorTokens,
): MarkerPaint {
  const resolved = messageMarkerPaint(
    {
      kind: marker.kind,
      time: marker.time,
      end: marker.end,
      from: marker.from,
      to: marker.to,
      preview: marker.preview,
      sessionId: marker.from.id,
    },
    marker.laneId,
    laneColors,
    laneIdOf,
    userPaint,
    systemPaint,
  )
  return {
    paint: resolved.paint,
    direction: resolved.direction,
    peerName: resolved.peerName,
    peerMatched: resolved.peerMatched,
    isUser: resolved.isUser,
  }
}

function MessageMarker({
  marker,
  laneName,
  paint,
  tzOffsetMinutes,
  selected,
  onSelect,
  onHoverChange,
  isPopoverAnchor,
}: {
  /**
   * Carries `question` itself for `kind: 'question'` (see `MessageMarkerRect.question`) —
   * which is why this component no longer takes it as a separate prop.
   */
  marker: MessageMarkerRect
  /** The owning lane's display name, for the question aria label. */
  laneName: string
  paint: MarkerPaint
  tzOffsetMinutes: number
  selected: boolean
  onSelect?: ((key: string | null) => void) | undefined
  /** Reports hover/focus to the popover host, or null on close. */
  onHoverChange?: ((element: HTMLElement | null) => void) | undefined
  /** Tells this marker whether it currently owns the open popover. */
  isPopoverAnchor?: ((element: HTMLElement | null) => boolean) | undefined
}): ReactNode {
  const color = paint.paint
  const outgoing = paint.direction === 'outgoing'
  const isUser = paint.isUser
  /**
   * Does this marker draw an ARROW? Only an arrow has a tip, so only an arrow's box is
   * pulled left to put that tip on the message's time coordinate (see `style.left`). The
   * turn tick and the human's bubble keep the old anchor: for them the visual CENTRE is
   * what reads, and shifting them 9.3px would be an unrequested move.
   */
  const arrowMarker = marker.kind !== 'turn' && marker.kind !== 'question' && !isUser
  /**
   * HOW MUCH THE BOX IS PULLED LEFT, per shape — the anchor is not the same for all three.
   *
   *   - an ARROW: its TIP is the anchor (the user: "箭头是指向时间点"), so the box gives up
   *     ARROW_TIP_INSET_PX and the tip lands on the instant.
   *   - a QUESTION: a `?` has no tip and no direction — it marks "something happened AT this
   *     instant", so it is the glyph's CENTRE that belongs on the coordinate. The centre of
   *     a box of width `marker.w` sits half a box in, so the inset is exactly that half:
   *     derived from the box, not typed in.
   *   - a turn tick / the human's bubble: unchanged, box left on the coordinate.
   */
  const anchorInset =
    marker.kind === 'question' ? marker.w / 2 : arrowMarker ? ARROW_TIP_INSET_PX : 0
  /**
   * A QUESTION is not the human's own prompt, even though its `to` is the user — it is the
   * LANE asking them. `isUser` is derived from the payload's addressing and therefore says
   * "the user is one end of this", which for a question is the wrong end to name. Letting
   * the user class through also dragged in `.dtg-msg-user .dtg-msg-glyph` (specificity
   * 0,2,0), which repainted the glyph with the primary ink and silently defeated the
   * per-status colours below it. So a question gets its own class and neither of the two.
   */
  const isQuestion = marker.kind === 'question'
  const classes = ['dtg-msg']
  if (isQuestion) classes.push('dtg-msg-question')
  else classes.push(isUser ? 'dtg-msg-user' : 'dtg-msg-agent')
  classes.push(outgoing ? 'dtg-msg-out' : 'dtg-msg-in')
  if (marker.kind === 'turn') classes.push('dtg-msg-turn')
  /**
   * A dispatch is partially special-cased, and ONLY here: it keeps the ordinary arrow
   * path (so the parent -> child direction still reads exactly like every other transfer)
   * but gains a class the stylesheet uses for a DASHED stroke. That is the one treatment
   * that says "derived" rather than "recorded", which is precisely what the contract says
   * a dispatch is, and it is unmistakable at 11px next to the solid message arrows.
   *
   * This branch is load-bearing for a different reason too: `kind` is an open union that
   * has already grown once (`'dispatch'` was added after this file existed), and a new
   * member that no branch mentions would render as a plain teammate arrow with no error.
   * Naming it here means the next kind added has an obvious place to be handled.
   */
  if (marker.kind === 'dispatch') classes.push('dtg-msg-dispatch')
  /**
   * A QUESTION marker: the model asked the human something at this instant.
   *
   * The user: "有提问的时候…在那一刻要有一个 ? 的 icon…点击问号可以看到问题的详情、状态、
   * 以及选择的结果". It is a POINT event with no direction and no counterpart lane, so it
   * carries its own glyph and states its STATUS instead of a lane colour.
   *
   * Only three statuses exist upstream (`waiting` / `answered` / `failed`) — the contract
   * says there is no timeout state and no cancel event, so no branch is invented for them.
   * `unparsed` is orthogonal: the ask still happened, we just could not structure the
   * reply, so it keeps its status styling and changes only what the popover shows.
   */
  const question = marker.question
  const questionStatus = question?.status ?? 'answered'
  if (isQuestion) {
    classes.push(`dtg-msg-q-${questionStatus}`)
    if (question?.unparsed === true) classes.push('dtg-msg-q-unparsed')
  }
  if (selected) classes.push('dtg-msg-active')
  const when = formatDateTime(marker.time, tzOffsetMinutes)
  // The route is stated from THIS lane's point of view, so it is self-evident
  // which way the message went and who the other side is.
  const route = `${uiLabel(messageRouteKey(marker.kind, outgoing))} ${paint.peerName}`
  const peerNote = paint.peerMatched ? '' : ` · ${uiLabel('messagePeerUnknown')}`
  const dropped = marker.droppedBefore > 0 ? ` · ${uiLabel('messageOmitted', { count: marker.droppedBefore })}` : ''
  const label =
    marker.kind === 'question'
      ? uiLabel('questionAria', {
          time: when,
          lane: laneName,
          status: uiLabel(
            questionStatus === 'waiting'
              ? 'questionStatusWaiting'
              : questionStatus === 'failed'
                ? 'questionStatusFailed'
                : 'questionStatusAnswered',
          ),
        })
      : uiLabel('messageAria', { time: when, route, preview: marker.preview ?? '' })
  /**
   * The counterpart's lane FILL — the marker's ink.
   *
   * This is the user's colour rule: "A 发给 B，A 的泳道显示 收件人B 的颜色". Note it
   * is the counterpart's `bar` (the lane FILL), never its `on` (the ink for text
   * sitting on that fill). Substituting the ink here painted every white-inked lane
   * as a white arrow on the white panel — invisible, and measured: 48 of 48 arrows
   * came out `rgb(255,255,255)` on a `rgb(255,255,255)` surface.
   */
  const counterpart = color === undefined ? undefined : color.bar
  const arrowInk = counterpart ?? 'var(--dsw-alias-label-secondary)'
  /**
   * The marker's paint.
   *
   * - an agent message: NO plate and NO ring — the arrow is the whole icon, so
   *   nothing boxes in the shape the reader is trying to recognise. Direction is
   *   carried three ways at once: the arrow points ↗ or ↙, it is FILLED for a
   *   message this lane sent and OUTLINED for one it received, and the ink is the
   *   counterpart's lane colour.
   * - the human's own prompt: a punched-out disc with the two-tone ring, because
   *   a prompt must never read as a lane transfer and no single hue is legible on
   *   both skins. This branch deliberately wins over the incoming styling.
   * - a turn marker: the quiet `▸` tick, on no plate at all.
   */
  const shape: 'solid' | 'hollow' = outgoing ? 'solid' : 'hollow'
  const style: CSSProperties = {
    /**
     * THE ARROW TIP IS THE ANCHOR.
     *
     * `marker.x` IS the message's time coordinate, and the tip is drawn 9.3px right of the
     * box's left edge (tip at x=9.8 in the 12-unit icon, which is centred in the 11px
     * marker box, handing back 0.5 — see ARROW_TIP_INSET_PX). So the box starts that much
     * earlier and the tip lands exactly on the time.
     *
     * Before this the tip sat 9.29px PAST the time. Harmless in the middle of a lane, but
     * a message close to `now` had its tip beyond the now line — the user, looking at
     * exactly that: "接收消息箭头指向的位置在时间线后面，也就是箭头指向位置不是实际接收的
     * 时间，不然不可能会超过时间线". The sent side moves too, deliberately: both directions
     * had the SAME +9.29 offset, so shifting only one would have broken the symmetry that
     * made them comparable.
     */
    left: marker.x - anchorInset,
    top: marker.y,
    width: marker.w,
    height: marker.h,
    background: 'transparent',
    // The human's bubble is drawn in the panel's own primary ink, which flips with the
    // skin, and carries the SAME surface halo as every other marker. It used to be a
    // punched-out white disc with a two-tone ring and a dark glyph inside, which the
    // user described exactly: "变成一个白色框黑心的东西". A disc plus a ring plus a dark
    // centre is three shapes at 11px; the bubble alone is one, and it says what it means.
    /**
     * A question is ALWAYS the vivid static red the user asked for: "这个问号要用红色
     * 鲜艳的那种红". `--dsw-static-red-600` is the theme's most saturated red and is a
     * STATIC token, so it does not flip between skins — measured #ec1313, 4.50:1 on the
     * light surface and 3.49:1 on the dark one (see the spec for both).
     *
     * Colour no longer distinguishes the three states, so they are told apart by SHAPE and
     * MOTION instead: `waiting` pulses, `failed` carries a dashed outline, `answered` is
     * plain. See the `.dtg-msg-q-*` rules.
     */
    color: marker.kind === 'question'
      ? 'var(--dsw-static-red-600)'
      : isUser
        ? 'var(--dsw-alias-label-primary)'
        : arrowInk,
  }
  /**
   * A hairline of the PANEL SURFACE behind every marker.
   *
   * A lane colour is only guaranteed legible against its OWN fill — the marker sits on
   * the PANEL. Measured: `--dsw-static-green-500` (#22c55e) appears at 2.28:1 on the
   * light panel, below the 3:1 graphical minimum, so a bare green arrow would be a
   * smudge. The same is true of the human's ink on a dark skin. Punching a hairline of
   * the surface out behind the icon makes its own edge readable while leaving its
   * middle the ink colour, and it is why no marker needs a plate or a frame.
   */
  style.boxShadow = '0 0 0 1.5px var(--dsw-alias-bg-layer-1)'
  // A BUTTON, so the body is reachable by mouse and keyboard. The long body is
  // deliberately NOT in `title` (browser tooltips truncate and cannot scroll):
  // the tooltip stays the one-line summary, and the detail view carries the text.
  const interactive = typeof onSelect === 'function'
  const Tag = interactive ? 'button' : 'span'
  /**
   * The marker element, for hit-testing the popover's ownership and for its rect.
   * Typed as a button ref because the interactive branch renders a button; the
   * non-interactive branch never attaches it (and never opens a popover).
   */
  const markerRef = useRef<HTMLButtonElement | null>(null)
  /*
   * The SAME popover as the task cards, so it is opened here only when this marker is
   * interactive (a plain span cannot take keyboard focus, and would give the reader a
   * tooltip with no way to reach the body text).
   */
  const popoverOpen = interactive && (isPopoverAnchor?.(markerRef.current) ?? false)
  useSuspendedTitle(markerRef.current as HTMLElement | null, popoverOpen)
  const reportHover = (): void => onHoverChange?.(markerRef.current as HTMLElement | null)
  return (
    <Tag
      {...(interactive ? { ref: markerRef } : {})}
      {...(interactive ? { type: 'button', onClick: () => onSelect(selected ? null : marker.key), 'aria-pressed': selected } : {})}
      className={classes.join(' ')}
      style={style}
      title={`${when} · ${route}${peerNote}${dropped}`}
      aria-label={label}
      {...(interactive
        ? {
            onMouseEnter: reportHover,
            onMouseLeave: () => onHoverChange?.(null),
            onFocus: reportHover,
            onBlur: () => onHoverChange?.(null),
          }
        : {})}
      data-msg-kind={marker.kind}
      data-msg-shape={shape}
      data-msg-direction={paint.direction}
      data-msg-peer={paint.peerName}
      data-msg-key={marker.key}
      data-msg-from={marker.from.id}
      {...(marker.to === undefined ? {} : { 'data-msg-to': marker.to.id })}
    >
      {marker.kind === 'turn' ? (
        <span className="dtg-msg-glyph" aria-hidden="true">▸</span>
      ) : marker.kind === 'question' ? (
        // The user asked for exactly this: "一个 ? 的 icon". A question mark is already the
        // universal "someone is being asked something", so it needs no invented glyph — and
        // at 11px a drawn icon would be less legible than the character.
        <span className="dtg-msg-glyph dtg-msg-question-glyph" aria-hidden="true">?</span>
      ) : isUser ? (
        // The human's own prompt is not a lane transfer, so it does not get an arrow.
        // It used to draw the same arrow in the punched-out disc, which the user read as
        // "变成一个白色框黑心的东西" — a dark glyph inside a white ring says nothing about
        // WHO spoke. A speech bubble is the shape everyone already reads as "a person
        // typed this", and it is unmistakable next to the arrows.
        <BubbleIcon className="dtg-msg-bubble" ink={`var(${UR_MARKER_RING_TOKENS[0]})`} />
      ) : (
        <ArrowIcon className="dtg-msg-arrow" direction={outgoing ? 'out' : 'in'} ink={arrowInk} />
      )}
      {marker.droppedBefore > 0 ? <span className="dtg-msg-count" aria-hidden="true">{`+${marker.droppedBefore}`}</span> : null}
    </Tag>
  )
}

/**
 * Suspend an element's native `title` while it owns the open popover.
 *
 * Both are tooltips and the browser's own paints on top of ours (measured in
 * task-25: the dark native bubble covered the right half of the popover), so the
 * attribute is removed while open and the SAME string put back afterwards.
 *
 * `aria-label` is untouched, so keyboard and screen-reader users lose nothing, and
 * the title is present at rest — which is what task-21 requires.
 *
 * The restore is written through the DOM from an effect cleanup rather than by
 * clearing a state flag, so it runs on EVERY close path — mouseleave, blur, the
 * scroll-driven dismissal and unmount — because each of those turns the cleanup.
 * A card that unmounts while hovered still gets its attribute back before its node
 * goes away, so no path can leave an element without its title.
 *
 * Shared by task cards AND message markers: one implementation, so the two cannot
 * drift apart.
 *
 * @param element - the element whose title should be suspended while open.
 * @param open - whether this element currently owns the popover.
 */
function useSuspendedTitle(element: HTMLElement | null, open: boolean): void {
  const saved = useRef<string | null>(null)
  useEffect(() => {
    const el = element
    if (el === null) return
    if (open) {
      if (saved.current === null) {
        saved.current = el.getAttribute('title')
        el.removeAttribute('title')
      }
      return
    }
    if (saved.current !== null) {
      const restore = saved.current
      saved.current = null
      el.setAttribute('title', restore)
    }
  }, [element, open])
  useEffect(
    () => () => {
      if (saved.current === null) return
      element?.setAttribute('title', saved.current)
      saved.current = null
    },
    [element],
  )
}


/**
 * The full title, on hover or keyboard focus.
 *
 * Why a real element instead of the `title` attribute: the native tooltip has an
 * OS-controlled delay, cannot be styled, and truncates long text. The user asked for
 * a popover: "鼠标悬停到任务卡时候，可以有个浮窗来完整显示任务的标题".
 *
 * Positioning rules, all measured rather than assumed:
 * - `position: fixed` from the card's own `getBoundingClientRect()`, and rendered as a
 *   SIBLING of the scroll container. An absolutely-positioned descendant contributes
 *   to its ancestor's scrollable overflow — a 148px caption once inflated
 *   `.dtg-scroll` from 248 to 399 and broke the follow toggle — so the popover is kept
 *   out of that container entirely rather than merely fixed inside it;
 * - flipped above the card when there is not enough room below;
 * - clamped horizontally so it cannot leave the viewport;
 * - `pointer-events: none`, so it can never swallow the pointer that opened it.
 */
function HoverPopover({
  anchor,
  children,
}: {
  /** The anchor element itself; its rect is re-read here so it is never stale. */
  anchor: HTMLElement
  /** The body. Supplied by the caller so ONE popover serves tasks and markers. */
  children: ReactNode
}): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null)
  const [metrics, setMetrics] = useState<{ natural: number; childBottoms: number[] } | null>(null)
  /**
   * Measure the body BEFORE the browser paints, then position with the real height.
   *
   * The height decides whether the popover flips above the anchor and how much of the body
   * is visible, so guessing it would either flip a short tooltip for no reason or clip a
   * tall one. `useLayoutEffect` runs after the DOM is built but before paint, so the
   * second render is the only one the user sees — there is no jump.
   */
  useLayoutEffect(() => {
    const element = ref.current
    if (element === null) return
    const previous = element.style.maxHeight
    element.style.maxHeight = 'none'
    /**
     * The BORDER box, which is what `max-height` bounds: `box-sizing` is border-box here,
     * so the box's own border and padding come out of the allowance. Using `scrollHeight`
     * instead measures content + padding and leaves the 2px border unaccounted for, which
     * left every popover 2px too short and therefore permanently scrollable — measured on a
     * SINGLE question, which should never scroll at all.
     */
    const height = Math.ceil(element.getBoundingClientRect().height)
    /**
     * WHERE THE CONTENT'S OWN BLOCKS END, measured from the border box's top while the box
     * is unconstrained. The rendered height is later snapped to one of these, because a
     * scroll container always cuts SOMEWHERE and cutting between two blocks is the only
     * choice that never slices a line of text — which is the user's "被切在半行上".
     */
    const top = element.getBoundingClientRect().top
    const childBottoms = Array.from(element.children).map((child) =>
      Math.ceil(child.getBoundingClientRect().bottom - top),
    )
    element.style.maxHeight = previous
    setMetrics((current) =>
      current !== null && current.natural === height && current.childBottoms.join() === childBottoms.join()
        ? current
        : { natural: height, childBottoms },
    )
  }, [children])

  const rect = anchor.getBoundingClientRect()
  const GAP = 6
  const MARGIN = 8
  const MAX_W = 280
  /**
   * WHERE the popover may sit — expressed in the coordinate space its `top`/`left` are
   * measured in, which is the viewport only while `position: fixed` resolves against the
   * viewport. `overlaySpace` returns the containing block's offset (0 when there is none)
   * so the same numbers land where the viewport arithmetic says, and the containing block's
   * box so we never place the popover outside something that actually clips it.
   *
   * The bounds are the INTERSECTION of the viewport and that box. Clamping to the panel
   * alone — which this used to do — is the trap the menu hit: a dropdown may overflow its
   * panel and stay visible, so the viewport is the real limit, and the ancestor box only
   * matters when a transform makes it a containing block that clips us.
   */
  const space = overlaySpace(anchor)
  const viewport: OverlayBounds = {
    left: -space.offsetX,
    right: (typeof window === 'undefined' ? 1024 : window.innerWidth) - space.offsetX,
    top: -space.offsetY,
    bottom: (typeof window === 'undefined' ? 768 : window.innerHeight) - space.offsetY,
    width: 0,
  }
  viewport.width = viewport.right - viewport.left
  const container: OverlayBounds = {
    left: space.bounds.left - space.offsetX,
    right: space.bounds.right - space.offsetX,
    top: space.bounds.top - space.offsetY,
    bottom: space.bounds.bottom - space.offsetY,
    width: 0,
  }
  container.width = container.right - container.left
  const bounds: OverlayBounds = {
    left: Math.max(viewport.left, container.left),
    right: Math.min(viewport.right, container.right),
    top: Math.max(viewport.top, container.top),
    bottom: Math.min(viewport.bottom, container.bottom),
    width: 0,
  }
  bounds.width = bounds.right - bounds.left

  const anchorTop = rect.top - space.offsetY
  const anchorBottom = rect.bottom - space.offsetY
  const anchorLeft = rect.left - space.offsetX
  const width = Math.min(MAX_W, Math.max(120, bounds.width - 2 * MARGIN))

  /**
   * The height, in three rules applied in order:
   *
   *  1. never taller than the body needs, so a short popover never scrolls;
   *  2. never taller than the room between the anchor and the viewport edge;
   *  3. when it MUST scroll, make the body box a WHOLE NUMBER OF LINE BOXES, so the bottom
   *     edge falls between lines instead of slicing one in half — the user's "被切在半行上".
   *     A scroll container always cuts somewhere; this makes the cut land on a boundary.
   */
  const natural = metrics?.natural ?? null
  const wanted = Math.min(POPOVER_MAX_PX, natural ?? POPOVER_MAX_PX)
  const roomBelow = bounds.bottom - MARGIN - (anchorBottom + GAP)
  const roomAbove = anchorTop - GAP - MARGIN - bounds.top
  // Flip only when it helps: below cannot hold what we want AND above genuinely has more.
  const flipAbove = roomBelow < wanted && roomAbove > roomBelow
  const room = Math.max(0, flipAbove ? roomAbove : roomBelow)
  const capped = Math.min(POPOVER_MAX_PX, room)
  const budget = Math.max(0, capped - POPOVER_CHROME_PX)
  /**
   * Snap the visible content to the LAST BLOCK that fits, so the bottom edge falls between
   * blocks instead of through a line. Falls back to whole line boxes when not even the
   * first block fits, and never exceeds the room, so the popover can never leave the
   * viewport to avoid a cut.
   */
  const limit = POPOVER_INSET_TOP_PX + budget
  const fitting = (metrics?.childBottoms ?? []).filter((bottom) => bottom <= limit + 0.5)
  const snapped = fitting.length > 0 ? Math.max(...fitting) : null
  const content =
    snapped === null
      ? Math.max(1, Math.floor(budget / POPOVER_LINE_PX)) * POPOVER_LINE_PX
      : Math.max(1, snapped - POPOVER_INSET_TOP_PX)
  const onGrid = content + POPOVER_CHROME_PX
  const maxHeight = Math.max(0, Math.min(natural ?? onGrid, onGrid, room))

  const maxLeft = Math.max(bounds.left + MARGIN, bounds.right - width - MARGIN)
  const left = Math.min(Math.max(bounds.left + MARGIN, anchorLeft), maxLeft)
  // `top` only: a `bottom` offset is measured from the containing block's bottom edge, which
  // misplaces the popover whenever that block is not the viewport (the menu hit this).
  const top = flipAbove
    ? Math.max(bounds.top + MARGIN, anchorTop - GAP - maxHeight)
    : Math.min(bounds.bottom - MARGIN - maxHeight, anchorBottom + GAP)

  const style: CSSProperties = { left, top, width, maxHeight }
  return (
    <div className="dtg-popover" style={style} ref={ref} role="tooltip">
      {children}
    </div>
  )
}

/**
 * The diagonal arrow that IS the marker.
 *
 * Drawn as an SVG path rather than set as a text glyph: the character renders as a
 * hairline at the 9-11px this track has room for, its weight depends on the font,
 * and no font-size makes it as legible as a thick stroke with round caps. The
 * user's reference image is exactly this shape — a fat rounded diagonal with a fat
 * rounded head — and the earlier revisions' problem was a plate around the glyph
 * competing with its tip.
 *
 * Both directions describe the SAME arrow, and now share the SAME weight and fill —
 * only the aim differs:
 *
 * | | aim | stroke | fill |
 * |---|---|---|---|
 * | outgoing | up-right  | 2px | none |
 * | incoming | down-left | 2px | none |
 *
 * The earlier 3.4px/2px split is what the user reported as two different icon styles
 * ("发送略粗，接收比较细"); the received treatment is the one they asked to keep.
 *
 * Visibility on the panel is handled OUTSIDE the icon: the marker carries a hairline
 * of the panel surface behind it (see `MessageMarker`), so a pale lane colour still
 * reads as an edge. That keeps this component free of any contrast branching.
 *
 * @param props.direction - `'out'` points up-right (this lane sent it), `'in'`
 *   points down-left (this lane received it).
 * @param props.ink - the counterpart's lane FILL, as a CSS colour.
 */
/**
 * A task card's popover body: full title, description and the dated range.
 *
 * Kept as its own small component so `HoverPopover` stays generic and the host can
 * choose the body per anchor kind (task vs message marker).
 */

function TaskPopoverBody({
  task,
  tzOffsetMinutes,
  now,
}: {
  task: TimelineTask
  tzOffsetMinutes: number
  /**
   * The live clock, passed IN rather than read here, so a running task's duration can be
   * recomputed on every render. This is why the hover host stores a task ID + `now`
   * instead of a pre-built body: a cached body froze the duration (the defect the user
   * saw as "duration 9s" on a task that was still running).
   */
  now: number
}): ReactNode {
  const times = taskRunTimes(task, now)
  const format = (time: number): string => formatDateTime(time, tzOffsetMinutes)
  return (
    <>
      {/*
        The FULL subject, wrapping (0.2.17): "就要完整显示标题，不能缩略了". The description
        stays OUT — it has its own home in the TaskDetails panel.
      */}
      <div className="dtg-popover-title">{task.subject === '' ? '—' : task.subject}</div>
      <div className="dtg-popover-meta">
        {/* created / started / ended, one per line, plus the run duration. */}
        <span>{`${uiLabel('taskCreatedAt')} ${format(times.created)}`}</span>
        <span>{`${uiLabel('taskStartedAt')} ${format(times.started)}`}</span>
        {/*
          An unfinished task says so. The old body labelled this line "finished" and fed
          it the LAST transition, which is how a running task came to show a fake end
          time — the user caught exactly that: "finished 10-12 22:50:21 进行中".
        */}
        <span>{times.ended === null ? `${uiLabel('taskEndedAt')} — ${uiLabel('taskNotEnded')}` : `${uiLabel('taskEndedAt')} ${format(times.ended)}`}</span>
        <span>{`${uiLabel('taskDuration')} ${formatDuration(times.durationMs)}`}</span>
        <span>{`${statusText(task.status)}${times.startedIsFallback ? ` · ${uiLabel('taskStartedFromCreated')}` : ''}`}</span>
      </div>
    </>
  )
}

/**
 * A message marker's popover body.
 *
 * Every string here is the SAME one the marker's `title`/`aria-label` already carry
 * (built once in `MessageMarker` and passed in), never re-derived: two derivations of
 * "who sent what to whom" is exactly how a tooltip and a screen-reader label drift.
 */
function MessagePopoverBody({
  kind,
  route,
  when,
  preview,
}: {
  kind: string
  /** The direction stated from THIS lane's point of view, e.g. "sent to alpha". */
  route: string
  when: string
  preview: string
}): ReactNode {
  return (
    <>
      <div className="dtg-popover-title">{route}</div>
      <div className="dtg-popover-meta">{when}</div>
      {preview === '' ? null : (
        <>
          {/* A dispatch body is the hand-off's DESCRIPTION, not a message body: calling it
              "message content" would describe it in the vocabulary of the thing it is not. */}
          <div className="dtg-popover-desc">
            {uiLabel(kind === 'dispatch' ? 'messageDispatchedPreview' : 'messagePopoverPreview')}
          </div>
          <div className="dtg-popover-body">{preview}</div>
        </>
      )}
      {kind === 'turn' ? <div className="dtg-popover-meta">{uiLabel('waitLegend')}</div> : null}
      {/* Why a dispatch looks different from a message: saying so in the popover is how a
          reader learns the convention without a legend entry. */}
      {kind === 'dispatch' ? (
        <div className="dtg-popover-meta">{uiLabel('messageDispatchedHint')}</div>
      ) : null}
    </>
  )
}

/**
 * The detail view for a `?` marker: WHO asked, WHEN, and every question with its outcome.
 *
 * The user: "点击问号可以看到问题的详情、状态、以及选择的结果".
 *
 * Three things this must NOT do, all of them from the contract:
 *
 *   1. **Never invent a timeout or a cancel branch.** Only `waiting` / `answered` /
 *      `failed` exist upstream — there is no timeout state and no cancel event.
 *   2. **Never imply the human chose nothing.** An empty `selected` is a REAL outcome: the
 *      contract records people typing instead of clicking, and `custom` is where that text
 *      lives. So the empty case is reported as "the result recorded no option", which
 *      describes the DATA rather than asserting what the person did.
 *   3. **Never re-read the journal for the result.** Context compaction appends a second
 *      `tool/result` for the same callId containing a "[已裁剪]" placeholder; the host
 *      already resolves one result per callId (preferring the parseable, earliest one) and
 *      makes `unparsed` and `selected` mutually exclusive. This view renders `status` and
 *      `unparsed` as given — picking "the last result" here is the bug that was fixed.
 *
 * 1-4 questions per call, so the body is a list; answers arrive keyed by question id and
 * may be out of order or absent, which is why selection is matched by LABEL per question
 * and never by position.
 */
export function QuestionPopoverBody({
  laneName,
  when,
  question,
}: {
  laneName: string
  when: string
  question: QuestionDetail | undefined
}): ReactNode {
  const status = question?.status ?? 'answered'
  const statusKey =
    status === 'waiting'
      ? 'questionStatusWaiting'
      : status === 'failed'
        ? 'questionStatusFailed'
        : 'questionStatusAnswered'
  const items = question?.questions ?? []
  /**
   * QUESTION + ANSWER, and nothing else.
   *
   * The user, on the previous version: "里面显示内容不合适，应该是显示 问题 + 答案…如果还在等待
   * 就是只有问题". What it showed instead was every option with its full description — the
   * long "read the source, read the docs, take notes, produce findings.md" text they
   * called out. So an answered question now prints the option LABELS that were chosen and
   * the typed text, and never the unchosen options or their descriptions.
   *
   * `waiting` prints the questions ALONE: there is no answer to show, and listing the
   * choices would imply one is coming from a list the human has not seen.
   */
  return (
    <>
      <div className="dtg-popover-title">{laneName}</div>
      <div className="dtg-popover-meta">
        {uiLabel('questionRoute')} · {when}
      </div>
      <div className={`dtg-q-status dtg-q-status-${status}`}>{uiLabel(statusKey)}</div>
      {status === 'waiting' ? (
        <>
          {/* "只有问题" — the status chip above already says 等待回复, so no second line
              of prose and, deliberately, NO options: none of them has been answered. */}
          {items.map((item, index) => (
            <div className="dtg-q-item" key={item.id === '' ? `q${index}` : item.id}>
              {item.header === undefined || item.header === '' ? null : (
                <div className="dtg-q-header">{item.header}</div>
              )}
              <div className="dtg-q-prompt">{item.prompt}</div>
            </div>
          ))}
        </>
      ) : null}
      {status === 'failed' ? (
        <>
          {/* The measured failure is `UserQuestionError/DELEGATED_CALLER`: the call was
              rejected ~11ms in, so the question never reached the human. Say that rather
              than showing empty choices, which would read as "nobody answered". */}
          <div className="dtg-popover-meta">{uiLabel('questionFailedHint')}</div>
          {question?.errorCode === undefined ? null : (
            <div className="dtg-popover-body">{question.errorCode}</div>
          )}
          {question?.errorText === undefined ? null : (
            <div className="dtg-popover-body">{question.errorText}</div>
          )}
        </>
      ) : null}
      {status !== 'waiting' && status !== 'failed' && question?.unparsed === true ? (
        <>
          <div className="dtg-popover-desc">{uiLabel('questionUnparsed')}</div>
          <div className="dtg-popover-body">{question.raw ?? ''}</div>
        </>
      ) : null}
      {status !== 'waiting' && status !== 'failed' && question?.unparsed !== true
        ? items.map((item, index) => (
            <div className="dtg-q-item" key={item.id === '' ? `q${index}` : item.id}>
              {item.header === undefined || item.header === '' ? null : (
                <div className="dtg-q-header">{item.header}</div>
              )}
              <div className="dtg-q-prompt">{item.prompt}</div>
              <div className="dtg-q-answer">
                <span className="dtg-q-answer-label">{uiLabel('questionAnswerLabel')}</span>
                {item.selected.length === 0 ? null : (
                  <div className="dtg-q-choices">
                    {/* `selected` holds option LABELS — matched by value, never by index,
                        because answers arrive out of order and may omit questions. */}
                    {item.selected.map((label) => (
                      <span className="dtg-q-choice" key={label}>
                        {label}
                      </span>
                    ))}
                  </div>
                )}
                {item.custom === undefined || item.custom === '' ? null : (
                  <div className="dtg-q-custom">
                    <span className="dtg-q-custom-label">{uiLabel('questionCustomLabel')}</span>
                    {item.custom}
                  </div>
                )}
                {item.selected.length === 0 && (item.custom === undefined || item.custom === '') ? (
                  // An empty `selected` is a REAL outcome, so the wording describes the
                  // RESULT and never asserts what the person did.
                  <div className="dtg-q-none">{uiLabel('questionNoSelectionRecorded')}</div>
                ) : null}
              </div>
            </div>
          ))
        : null}
    </>
  )
}

/**
 * The lane arrow. ONE style for both directions.
 *
 * The user: "发送和接收的箭头 icon 样式应该一致，现在发送略粗，接收比较细，统一一下",
 * and then, asked which of the two to keep: "改成更接收一样的 icon 只是方向变了". So
 * both directions are now the received treatment — a single 2px stroke with no fill —
 * and the ONLY difference is which way the diagonal points. There is deliberately no
 * `filled` parameter any more: a style difference that cannot be expressed cannot be
 * reintroduced by accident.
 */
function ArrowIcon({
  className,
  direction,
  ink,
  size = 12,
}: {
  className: string
  direction: 'out' | 'in'
  ink: string
  size?: number
}): ReactNode {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke={ink}
      strokeWidth={ARROW_STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      transform={direction === 'out' ? undefined : RECEIVED_ARROW_TRANSFORM}
    >
      <path d={ARROW_PATH} />
    </svg>
  )
}


/**
 * The speech bubble that marks the human's own prompt.
 *
 * A rounded rectangle with a tail, drawn as an OUTLINE. Solid would put a dark blob in
 * the marker position, which is the "白色框黑心的东西" the user was describing; an outline
 * reads as a bubble at 11px and still cannot be confused with the lane arrows that mean
 * "this lane sent / received a message". One path, one `currentColor`.
 */
function BubbleIcon({ className, ink }: { className: string; ink: string }): ReactNode {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      width={11}
      height={11}
      aria-hidden="true"
      focusable="false"
      style={{ fill: 'none', stroke: ink, strokeWidth: 1.4, strokeLinejoin: 'round' }}
    >
      <path d="M2.4 1.8 H9.6 A1.6 1.6 0 0 1 11.2 3.4 V7 A1.6 1.6 0 0 1 9.6 8.6 H6.1 L3.4 10.9 V8.6 H2.4 A1.6 1.6 0 0 1 0.8 7 V3.4 A1.6 1.6 0 0 1 2.4 1.8 Z" />
    </svg>
  )
}


/**
 * The arrow's geometry, in the 12x12 box: ONE centreline, drawn at two weights.
 *
 * This is deliberately one path and not two. Two earlier revisions used a FILLED
 * path for the sent arrow and a stroked one for the received arrow, and both times
 * the filled variant came out wrong — first because the shared path was all open
 * segments (a fill on open lines paints almost nothing, so the sent marker collapsed
 * to "just a small triangle"), then because the replacement polygon had no real
 * arrowhead and its head ran outside the viewBox and was clipped. A stroke gives the
 * head barbs for free, which is why both directions are strokes now.
 *
 * Both directions use the SAME weight and no fill (measured in the browser: both read
 * 2px stroke-width, neither has a fill). The earlier 3.4px/2px split made the sent
 * arrow visibly heavier, which the user reported as two different icon styles.
 *
 * The centreline is inset one unit from the outer silhouette, because a 2px stroke
 * reaches 1px either side of it; that keeps the painted arrow inside the 12px box
 * (the polygon attempt reached 10.8 and clipped).
 */
const ARROW_PATH = 'M3.3 9.7 L6.6 6.4 M3.7 3 H9.8 V9.1'

/**
 * Stroke width for a lane arrow, in BOTH directions.
 *
 * One value on purpose: the sent/received pair is distinguished by the direction of
 * the diagonal and by the marker's own shape, never by weight. See {@link ArrowIcon}.
 */
const ARROW_STROKE = 2

/**
 * The popover's height budget.
 *
 * `POPOVER_LINE_PX` is the question body's dominant line box — 12px type on an 18px line,
 * i.e. `--dsw-font-xxs-12` — and it is the unit the scroll height is rounded to so the
 * bottom edge never slices a line. `POPOVER_CHROME_PX` is `.dtg-popover`'s own padding
 * (6 + 6) plus its border (1 + 1), which the box adds around the scrolling content.
 * `POPOVER_MAX_PX` is generous on purpose: four answered questions measure ~400-550px, and
 * the point of this change is that they read WITHOUT scrolling whenever the panel allows.
 */
const POPOVER_LINE_PX = 18
const POPOVER_CHROME_PX = 14
/** Border (1) + padding (6) above the scrolling content of `.dtg-popover`. */
const POPOVER_INSET_TOP_PX = 7
const POPOVER_MAX_PX = 560

/**
 * How the received arrow is derived from the sent one.
 *
 * NOT a 180-degree rotation. The user: "现在 ui 上接收信息的 icon 是从右上指向左下，改成从
 * 左上指向右下" — i.e. the received diagonal must run the OTHER way (`↖` -> `↘`), which is a
 * reflection, not a rotation. `scale(-1,-1)` (the old value) is a 180-degree turn and maps
 * the shaft `↗` to `↙`; the requested end state is the MIRROR of the sent glyph, so a
 * single-axis flip is what expresses the intent.
 *
 * Kept as a named constant, with this note, so a later reader cannot "simplify" it back to
 * `scale(-1,-1)` on the theory that a flipped icon is the same thing: it is not, and the
 * two differ in which corner the head lands on.
 *
 * WHY THE TIP STILL SITS ON THE TIME COORDINATE: `marker.x` is the message's time
 * coordinate and the marker is placed with `left: marker.x`, so the anchor is the marker's
 * left edge. `scale(1,-1)` reflects VERTICALLY ONLY, so every x — including the tip's — is
 * unchanged, and the tip keeps the same distance from the anchor that it had before. (The
 * old `scale(-1,-1)` moved x as well, which is why its ink started 1.7px in.) No
 * `transform-origin` or anchor change is needed precisely because the flip is vertical;
 * that is a second, independent reason to prefer a single-axis reflection here.
 *
 * There is deliberately still NO `filled` parameter: the two directions remain the same
 * glyph in the same style, and only the direction differs.
 */
const RECEIVED_ARROW_TRANSFORM = 'scale(1,-1)'

/**
 * WHERE THE TIP SITS RELATIVE TO THE TIME COORDINATE — and why nothing moves it.
 *
 * The user: "箭头是指向时间点". The message's time coordinate is `marker.x`, and the marker
 * is placed with `left: marker.x`, so the anchor is the marker's LEFT EDGE. The tip (the
 * sharp end of the diagonal) is authored at x=9.8 in the 12-unit icon box, and the 12px
 * icon is centred in the 11px marker box (`MESSAGE_MARKER_WIDTH`), handing back 0.5px:
 *
 *     tip x on screen = boxLeft - 0.5 + 9.8 = boxLeft + 9.3
 *
 * Measured on the live markers with the CTM, for BOTH directions:
 *
 *     sent (no transform)       tip - time = +9.29
 *     received (scale(1,-1))    tip - time = +9.29
 *
 * The two are IDENTICAL because the received aim is a VERTICAL-ONLY reflection: `scale(1,-1)`
 * negates y and leaves every x untouched. The tip therefore keeps exactly the distance from
 * the anchor that the sent arrow has — the "same convention as the sent side" the task asks
 * for — and the sent side is not moved, as required.
 *
 * THIS IS NOW A POSITIONING VALUE, not just a documented relationship: `style.left` is
 * `marker.x - ARROW_TIP_INSET_PX`, which puts the tip on the time coordinate (measured
 * 0.01px). It used to be documentation only, because the offset was harmless — until a
 * message landed near `now` and the tip crossed the now line (see `style.left`).
 *
 * WHY THE MARKER BOX MOVES AND NOT THE ICON INSIDE IT. The obvious alternative is to slide
 * the glyph left within its box with a negative inline-start margin. It was measured and it
 * is wrong twice over: it overshoots (the response is 1:1, so the value that zeroes the gap
 * is 9.3, not the icon's 12), AND it drags the glyph clear of the 11px marker box that
 * carries `boxShadow: 0 0 0 1.5px` — the surface halo that is the ONLY thing making a
 * lane-coloured arrow legible on the panel. The halo would stay put as a detached empty
 * ring. Moving the whole box keeps the halo on the glyph, and moving it for BOTH directions
 * (and for dispatches, which share this layout) keeps their offsets equal, which is what
 * made them comparable in the first place.
 */
export const ARROW_TIP_INSET_PX = 9.3


/**
 * The task's own STATE glyph, drawn INSIDE the bar at its right edge.
 *
 * The old chart drew three transition glyphs (＋ / ▶ / ✓) on a rail UNDER every bar
 * and then needed a legend entry to explain them. The approve redesign keeps ONE
 * status mark inside the bar — a shape that survives label truncation — and moves
 * the only time-of-interest fact, "when was it claimed", onto the claim rail below.
 *
 * `pending` is a hollow circle, `in_progress` a filled dot, `completed` a tick and
 * `failed` a cross: shape, not just colour, so it reads without the hue.
 */
const TASK_STATE_GLYPH: Record<TaskStatus, string> = {
  pending: '○',
  in_progress: '●',
  completed: '✓',
  deleted: '✕',
}

/** The narrowest bar that shows the state glyph without eating the label. */
const TASK_BAR_STATE_MIN_WIDTH = 58

/**
 * The CLAIM rail under a task bar: two segments and one tick.
 *
 * The bar answers two of the three instants with its own ends — left edge = created,
 * right edge = completed (or NOW while running). The third, `claimed` / "work
 * started", used to have no place on the chart. It is drawn here, 2px under the bar,
 * instead of inside it: the bar is only 22px tall and its text occupies 5-17px, so
 * any vertical line inside would cut through the label.
 *
 *   idle segment  created → claimed   (a queued task is entirely this colour)
 *   run segment   claimed → end       (the executing part)
 *   tick          the claim instant itself
 *
 * A task that was never claimed gets a full idle rail and NO tick — which is the
 * honest picture of "queued, never started". A live card (no dated history) gets no
 * rail at all (the caller gates on `anchor === 'history'`).
 */
function ClaimRail({ rect, msPerPx }: { rect: TaskCardRect; msPerPx: number }): ReactNode {
  const width = Math.max(0, rect.w)
  const claimAt = rect.claimAt
  // The layout computes the offset through the piecewise gap map; the pure linear
  // fallback keeps hand-built test rects (which omit the field) working.
  const offset = rect.claimOffset ?? claimOffsetPx(rect, msPerPx)
  return (
    <span
      className="dtg-claim"
      style={{ left: rect.x, top: rect.barY + rect.barH + 2, width }}
      aria-hidden="true"
      data-claim={claimAt === null ? 'none' : 'claimed'}
    >
      <span className="dtg-claim-idle" style={{ width: offset }} />
      <span className="dtg-claim-run" style={{ left: offset, width: Math.max(0, width - offset) }} />
      {claimAt === null ? null : <span className="dtg-claim-tick" style={{ left: offset }} />}
    </span>
  )
}

/**
 * The footer's legend popover.
 *
 * Closed by default: the chart is supposed to explain itself, and the old footer
 * printed eleven legend items on two rows (about 15% of the panel) whether or not the
 * reader needed them. The popover keeps the full key one gesture away.
 */
function LegendPopover({
  markerCount,
  waitBandCount,
  gapCount,
  unplaced,
  live,
  onClose,
}: {
  markerCount: number
  waitBandCount: number
  gapCount: number
  unplaced: number
  live: boolean
  onClose: () => void
}): ReactNode {
  const ref = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') onClose()
    }
    const onPointer = (event: MouseEvent): void => {
      const target = event.target as Node | null
      if (target !== null && ref.current?.contains(target) === true) return
      onClose()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onPointer)
    }
  }, [onClose])
  return (
    <div className="dtg-legend-pop" role="dialog" aria-label={uiLabel('legendButton')} ref={ref}>
      <div className="dtg-legend-pop-title">{uiLabel('legendButton')}</div>
      <div className="dtg-legend-pop-grid">
        <span className="dtg-legend-item">
          <span className="dtg-legend-turn" />
          {uiLabel('turnLegend')}
        </span>
        <span className="dtg-legend-item">
          <span className="dtg-legend-step" />
          {uiLabel('stepLegend')}
        </span>
        <span className="dtg-legend-item">
          <span className="dtg-legend-card" />
          {uiLabel('taskLegend')}
        </span>
        {gapCount === 0 ? null : (
          <span className="dtg-legend-item" title={uiLabel('gapLegendHint')}>
            <span className="dtg-legend-gap" aria-hidden="true" />
            {uiLabel('gapLegend')}
          </span>
        )}
        <span className="dtg-legend-item" title={uiLabel('claimLegend')}>
          <span className="dtg-legend-claim" />
          {uiLabel('claimLegend')}
        </span>
        {markerCount === 0 ? null : (
          <>
            <span className="dtg-legend-item" title={uiLabel('messageLegendHint')}>
              <span className="dtg-legend-arrow" aria-hidden="true">
                <ArrowIcon className="dtg-msg-arrow" direction="out" ink="currentColor" />
              </span>
              {uiLabel('messageLegendSent')}
            </span>
            <span className="dtg-legend-item" title={uiLabel('messageLegendHint')}>
              <span className="dtg-legend-arrow" aria-hidden="true">
                <ArrowIcon className="dtg-msg-arrow" direction="in" ink="currentColor" />
              </span>
              {uiLabel('messageLegendReceived')}
            </span>
            {waitBandCount === 0 ? null : (
              <span className="dtg-legend-item" title={uiLabel('waitLegendHint')}>
                <span className="dtg-legend-wait" aria-hidden="true" />
                {uiLabel('waitLegend')}
              </span>
            )}
          </>
        )}
        <span className="dtg-legend-item" title={taskStatusText('completed')}>
          <span className="dtg-legend-state" aria-hidden="true">✓</span>
          {taskStatusText('completed')}
        </span>
        <span className="dtg-legend-item" title={taskStatusText('in_progress')}>
          <span className="dtg-legend-state" aria-hidden="true">●</span>
          {taskStatusText('in_progress')}
        </span>
        <span className="dtg-legend-item" title={taskStatusText('pending')}>
          <span className="dtg-legend-state" aria-hidden="true">○</span>
          {taskStatusText('pending')}
        </span>
        {live ? null : (
          <span className="dtg-legend-item" title={uiLabel('frozenHint')}>
            {uiLabel('endedLabel')}
          </span>
        )}
        {unplaced === 0 ? null : (
          <span className="dtg-legend-item dtg-ink-failed">
            {uiLabel('notPlaced', { count: unplaced })}
          </span>
        )}
      </div>
    </div>
  )
}

function TaskCard({
  rect,
  selected,
  onSelectTask,
  tzOffsetMinutes,
  msPerPx,
  color,
  onHoverChange,
  isPopoverAnchor,
}: {
  rect: TaskCardRect
  selected: boolean
  onSelectTask: (taskId: string | null) => void
  tzOffsetMinutes: number
  /** Scale of the chart, so an event's mark lands at its own real time. */
  msPerPx: number
  color?: LaneColorTokens | undefined
  /** Reports hover/focus (as a live element) to the popover host, or null on close. */
  onHoverChange?: ((element: HTMLElement | null) => void) | undefined
  /** Tells this card whether it currently owns the open popover. */
  isPopoverAnchor?: ((element: HTMLElement | null) => boolean) | undefined
}): ReactNode {
  const cardRef = useRef<HTMLButtonElement | null>(null)
  const task: TimelineTask = rect.task
  const selection = rect.live
    ? uiLabel('taskAriaLive')
    : uiLabel('taskAriaHistory', { from: formatDateTime(rect.at, tzOffsetMinutes) })
  const aria = uiLabel('taskAria', {
    subject: task.subject,
    status: statusText(task.status),
    anchor: selection,
  })
  // The tooltip carries the same endpoints + elapsed time as the details panel,
  // so a user can check "why is this box this long" on hover, without clicking.
  const elapsed = taskDurationLine(task, (time) => formatDateTime(time, tzOffsetMinutes), {
    created: uiLabel('taskCreatedAt'),
    finished: uiLabel('taskFinishedAt'),
    lastTransition: uiLabel('taskLastTransitionAt'),
    duration: uiLabel('taskDuration'),
    unknown: uiLabel('taskDurationUnknown'),
    line: uiLabel('taskDurationLine'),
  })
  const full = `${task.subject}\n${task.description}${elapsed.known ? `\n${elapsed.from} → ${elapsed.label} ${elapsed.to} (${elapsed.duration})` : `\n${elapsed.text}`}`
  const onKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelectTask(selected ? null : task.id)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onSelectTask(null)
    }
  }
  /**
   * The task box IS the duration. There is no separate bar and no fixed-width chip.
   *
   * The previous revision drew two objects per task: a thin bar whose length was the
   * real duration, and a 36px card at a FIXED 148px that held the label. The user read
   * the fixed one as "the task" and reported it: "任务框的长度应该是按实际时间线来，而不是
   * 有个最小固定长度大小（这样意义上不合理）". A box that is 148px for a 5-second task and
   * 148px for a 5-minute one carries no information, and it contradicted the bar drawn
   * beside it.
   *
   * The fill is the lane's identity colour with the lane's `on` ink — the same
   * treatment the lane NAME gets, so "the coloured box is the task" is one idea.
   */
  const boxStyle: CSSProperties = {
    left: rect.x,
    top: rect.barY,
    width: rect.w,
    height: rect.barH,
    // The agent colour is ONLY the 3px left edge (restored from 00e58a6^). The fill
    // stays the neutral surface token so the box reads as a label card, not as a
    // solid identity swatch: a solid agent-coloured box was what the user asked to
    // undo, while the geometry (one box, length = duration) stays as it is.
    ...(color === undefined ? {} : { borderLeftColor: color.bar }),
  }
  const inside = rect.labelPlacement === 'inside'
  /**
   * The middle tier: too narrow for text, wide enough to admit it. The user's rule was
   * "对于这些一个文本都显示不出来的，我觉得最少也要显示 ... 这样有内容" — a box that shows
   * NOTHING reads as broken, so a literal ellipsis stands in for the suppressed title.
   * It is a glyph, not the truncated subject: at this width the subject would render
   * zero characters, so the ellipsis is the only honest content.
   */
  const showEllipsis = rect.labelPlacement === 'ellipsis'
  const subject = task.subject === '' ? '—' : task.subject
  /** This card owns the open popover; derived from the element, so only one matches. */
  const popoverOpen = isPopoverAnchor?.(cardRef.current) ?? false
  useSuspendedTitle(cardRef.current, popoverOpen)
  /**
   * Hand the popover host the card element. A ref object is never null, so the element
   * is read from `.current` and the report is skipped if it is not mounted yet —
   * reporting a fabricated rect would place the popover at the origin.
   */
  const reportHover = (): void => {
    if (onHoverChange === undefined) return
    onHoverChange(cardRef.current)
  }
  return (
    <span className="dtg-task-wrap" data-task-id={task.id}>
      <button
        ref={cardRef}
        type="button"
        className={`dtg-task dtg-ink-${task.status}${rect.live ? ' dtg-task-live' : ''}`}
        style={boxStyle}
        title={full}
        aria-label={aria}
        aria-pressed={selected}
        onClick={() => onSelectTask(selected ? null : task.id)}
        onKeyDown={onKeyDown}
        onMouseEnter={reportHover}
        onMouseLeave={() => onHoverChange?.(null)}
        onFocus={reportHover}
        onBlur={() => onHoverChange?.(null)}
        data-task-anchor={rect.anchor}
        data-label-placement={rect.labelPlacement}
      >
        {/*
          The label is drawn INSIDE this box or not at all: the user asked for
          "only inside the bar; if it does not fit, show less text". `'none'` means
          the layout decided the granularity cannot fit text (at the coarsest zoom
          all twelve captions collapsed onto one 18.1px column), so nothing is
          rendered; `title`/`aria-label` still carry subject and description, which
          makes them the only text affordance in that state.
        */}
        {inside ? <span className="dtg-task-subject">{subject}</span> : null}
        {showEllipsis ? <span className="dtg-task-ellipsis" aria-hidden="true">…</span> : null}
        {/* The task's own STATE, inside the bar at its right edge: a shape signal that
            survives when the label truncates. Only when the bar is wide enough that
            the glyph does not eat the text. */}
        {rect.w >= TASK_BAR_STATE_MIN_WIDTH ? (
          <span className={`dtg-task-state dtg-task-state-${task.status}`} aria-hidden="true">
            {TASK_STATE_GLYPH[task.status] ?? '·'}
          </span>
        ) : null}
      </button>
      {rect.anchor === 'history' ? <ClaimRail rect={rect} msPerPx={msPerPx} /> : null}
    </span>
  )
}
