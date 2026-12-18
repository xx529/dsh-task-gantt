/**
 * Blank-gap folding: detection, record selection, piecewise time mapping, and the
 * persisted UI preference for dsh-task-gantt.
 *
 * WHAT A GAP IS. The user's rule: "整体停止到下一次开始" — a stretch where NO lane
 * has any evidence of running. Coverage is the union of:
 *   - every lane's turn / step spans (open spans extend to `now`, clipped to the window);
 *   - every message timestamp;
 *   - every task-history transition timestamp.
 * A task's own span is deliberately NOT coverage: a task can sit open for days while
 * nothing runs, and that idle time is exactly what this feature exposes. Wait blocks
 * are not running either and are not part of the coverage.
 *
 * BOUNDARIES:
 *   - a leading blank (window start -> first coverage) is never a gap;
 *   - an internal blank (between two coverage clusters) is a gap;
 *   - a trailing blank (last coverage -> window end) is a gap flagged `trailing`.
 *     In a live window it reads "to now"; a frozen window's tail reads "to end".
 *   - gaps never merge ACROSS real activity, even if that activity is a single message.
 *
 * RULES: the default `'all'` folds every gap regardless of duration; the `2 | 4 | 8`
 * rules only fold gaps at least that many hours long. Folded gaps occupy a fixed pixel
 * width (A = 48, B = 20) and do not take part in the active `msPerPx` scale. Expanded
 * gaps become real time again and keep their record.
 *
 * This module is pure and DOM-free so the layout tests can call it directly. It does not
 * import `timeline-layout.ts` (that module imports this one); the only shared constants
 * are duplicated deliberately where noted.
 */
import type { TimelineResponse } from '../../shared/contract.ts'

const HOUR_MS = 60 * 60 * 1000
const MINUTE_MS = 60 * 1000

/** Fixed width of one collapsed gap band, per visual scheme. */
export const GAP_FOLD_WIDTHS = { A: 48, B: 20 } as const
export type GapScheme = keyof typeof GAP_FOLD_WIDTHS

/** `'all'` (default) or a minimum gap duration in hours. */
export type GapFoldRule = 'all' | 2 | 4 | 8
export const GAP_FOLD_RULES: readonly GapFoldRule[] = ['all', 2, 4, 8]

export interface GapPreferences {
  rule: GapFoldRule
  scheme: GapScheme
}

export const DEFAULT_GAP_PREFERENCES: Readonly<GapPreferences> = Object.freeze({
  rule: 'all',
  scheme: 'A',
})

/** localStorage key for the two UI settings; bump the version with any shape change. */
export const GAP_PREFERENCES_STORAGE_KEY = 'dsh-task-gantt.gap-fold.v1'

/** Structural subset of the Storage API (easy to stub in Node tests). */
export interface GapStorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

/** A time window, structurally compatible with TimelineWindow. */
export interface GapWindow {
  start: number
  end: number
  live?: boolean
}

export interface GapInterval {
  /** Stable across a growing live tail: keyed by start, not by the moving end. */
  id: string
  start: number
  end: number
  durationMs: number
  trailing: boolean
  /** True only when the trailing gap ends at a live window's NOW edge. */
  toNow: boolean
}

export interface GapFoldRecord extends GapInterval {
  folded: boolean
}

export interface GapFoldPlan {
  rule: GapFoldRule
  scheme: GapScheme
  foldWidth: number
  /** Every gap that satisfies the rule — folded OR expanded. */
  records: GapFoldRecord[]
  /** Only the gaps currently drawn as fixed-width bands. */
  folded: GapFoldRecord[]
  foldedCount: number
  foldedMs: number
  /** Sum of all record durations (folded + expanded), for the summary line. */
  totalRecordMs: number
}

export interface GapFoldOptions {
  rule: GapFoldRule
  scheme: GapScheme
  expandedIds?: readonly string[] | ReadonlySet<string>
  /** Coverage source; defaults to the same data being laid out. */
  source?: TimelineResponse
}

export interface GapTimeSegment {
  start: number
  end: number
  x: number
  width: number
  folded: boolean
  gapId: string | null
}

export interface GapTimeMap {
  segments: GapTimeSegment[]
  dataWidth: number
  xOf(time: number): number
  /** Inverse of {@link xOf}: content x -> time (future gutter time included). */
  timeAtX(x: number): number
}

/* ------------------------------------------------------------------ helpers */

function finite(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function normalizeWindow(window: GapWindow | null | undefined): { start: number; end: number; live: boolean } | null {
  if (window === null || window === undefined || typeof window !== 'object') return null
  const start = finite(window.start) ? window.start : 0
  const end = finite(window.end) ? window.end : start
  if (end <= start) return null
  return { start, end, live: window.live === true }
}

function expandedSet(ids: readonly string[] | ReadonlySet<string> | undefined): ReadonlySet<string> {
  if (ids === undefined || ids === null) return new Set<string>()
  if (typeof (ids as ReadonlySet<string>).has === 'function') {
    return ids as ReadonlySet<string>
  }
  return new Set(ids as readonly string[])
}

/** Normalize a persisted or selected fold rule; anything unknown falls back to `'all'`. */
export function normalizeGapRule(value: unknown): GapFoldRule {
  if (value === 'all') return 'all'
  const n = typeof value === 'number' ? value : typeof value === 'string' && value.trim() !== '' ? Number(value) : Number.NaN
  return n === 2 || n === 4 || n === 8 ? n : 'all'
}

export function normalizeGapScheme(value: unknown): GapScheme {
  return value === 'B' || value === 'b' ? 'B' : 'A'
}

export function normalizeGapPreferences(value: unknown): GapPreferences {
  const record = value !== null && typeof value === 'object' ? (value as Record<string, unknown>) : {}
  return {
    rule: normalizeGapRule(record.rule),
    scheme: normalizeGapScheme(record.scheme),
  }
}

/** Minimum gap duration for a rule; `'all'` means any positive gap. */
export function gapRuleThresholdMs(rule: unknown): number {
  const normalized = normalizeGapRule(rule)
  return normalized === 'all' ? 0 : normalized * HOUR_MS
}

/** Fixed folded width in CSS pixels for a scheme. */
export function gapFoldWidth(scheme: unknown): number {
  return GAP_FOLD_WIDTHS[normalizeGapScheme(scheme)]
}

/* ---------------------------------------------------------------- storage */

function resolveStorage(storage?: GapStorageLike | null): GapStorageLike | null {
  if (storage !== undefined) return storage
  try {
    if (typeof localStorage !== 'undefined') return localStorage
  } catch {
    // Access to localStorage can throw in privacy/sandboxed contexts.
  }
  return null
}

/** Read the two UI preferences; malformed JSON or a blocked storage falls back to defaults. */
export function loadGapPreferences(storage?: GapStorageLike | null): GapPreferences {
  const store = resolveStorage(storage)
  if (store === null) return { ...DEFAULT_GAP_PREFERENCES }
  try {
    const raw = store.getItem(GAP_PREFERENCES_STORAGE_KEY)
    if (raw === null || raw === '') return { ...DEFAULT_GAP_PREFERENCES }
    return normalizeGapPreferences(JSON.parse(raw))
  } catch {
    return { ...DEFAULT_GAP_PREFERENCES }
  }
}

/** Persist the two UI preferences. Returns false when storage is unavailable or rejects the write. */
export function saveGapPreferences(preferences: GapPreferences, storage?: GapStorageLike | null): boolean {
  const store = resolveStorage(storage)
  if (store === null) return false
  try {
    store.setItem(GAP_PREFERENCES_STORAGE_KEY, JSON.stringify(normalizeGapPreferences(preferences)))
    return true
  } catch {
    return false
  }
}

/* --------------------------------------------------------------- coverage */

function intervalList(source: TimelineResponse | null | undefined): {
  lanes: TimelineResponse['lanes']
  tasks: TimelineResponse['tasks']
} {
  if (source === null || source === undefined || typeof source !== 'object') return { lanes: [], tasks: [] }
  return {
    lanes: Array.isArray(source.lanes) ? source.lanes : [],
    tasks: Array.isArray(source.tasks) ? source.tasks : [],
  }
}

/**
 * Union of every activity-evidence interval inside `window`, merged and clipped.
 * Exposed for tests of the error-inclusive boundary rule.
 */
export function activityCoverage(
  source: TimelineResponse,
  window: GapWindow,
  options?: { now?: number },
): { start: number; end: number }[] {
  const w = normalizeWindow(window)
  if (w === null) return []
  const { lanes, tasks } = intervalList(source)
  const now = finite(options?.now) ? options.now : w.end
  const intervals: { start: number; end: number }[] = []
  const addInterval = (start: number, end: number): void => {
    if (!finite(start) || !finite(end)) return
    const rawEnd = Math.max(start, end)
    if (rawEnd < w.start || start > w.end) return
    const s = Math.max(start, w.start)
    const e = Math.min(rawEnd, w.end)
    if (e >= s) intervals.push({ start: s, end: e })
  }
  const addPoint = (time: unknown): void => {
    if (!finite(time) || time < w.start || time > w.end) return
    intervals.push({ start: time, end: time })
  }

  for (const lane of lanes) {
    if (lane === null || typeof lane !== 'object') continue
    for (const span of Array.isArray(lane.spans) ? lane.spans : []) {
      if (span === null || typeof span !== 'object' || !finite(span.start)) continue
      const start = span.start
      const rawEnd = span.end === null || span.end === undefined
        ? Math.min(Math.max(now, start), w.end)
        : Math.max(start, span.end)
      addInterval(start, rawEnd)
    }
    for (const message of Array.isArray(lane.messages) ? lane.messages : []) {
      if (message === null || typeof message !== 'object') continue
      addPoint(message.time)
    }
    for (const task of Array.isArray(lane.tasks) ? lane.tasks : []) {
      if (task === null || typeof task !== 'object') continue
      for (const event of Array.isArray(task.history) ? task.history : []) {
        if (event !== null && typeof event === 'object') addPoint(event.time)
      }
    }
  }
  // Top-level tasks may include entries not repeated in lanes; both copies are folded
  // into the same union, so duplicates are harmless.
  for (const task of tasks) {
    if (task === null || typeof task !== 'object') continue
    for (const event of Array.isArray(task.history) ? task.history : []) {
      if (event !== null && typeof event === 'object') addPoint(event.time)
    }
  }

  intervals.sort((a, b) => a.start - b.start || a.end - b.end)
  const merged: { start: number; end: number }[] = []
  for (const interval of intervals) {
    const last = merged[merged.length - 1]
    if (last === undefined || interval.start > last.end) {
      merged.push({ start: interval.start, end: interval.end })
    } else if (interval.end > last.end) {
      last.end = interval.end
    }
  }
  return merged
}

/**
 * Detect every blank gap inside `window`: internal gaps between coverage clusters and
 * the trailing gap from the last coverage to the window end. A leading blank is not a
 * gap (the axis starts at the first record), and a window without any coverage has no
 * gaps at all rather than one giant fold.
 */
export function detectGaps(
  source: TimelineResponse,
  window: GapWindow,
  options?: { now?: number; live?: boolean },
): GapInterval[] {
  const w = normalizeWindow(window)
  if (w === null) return []
  const coverage = activityCoverage(source, window, options)
  if (coverage.length === 0) return []
  const live = options?.live === true || (options?.live === undefined && w.live)
  const gaps: GapInterval[] = []
  const push = (start: number, end: number, trailing: boolean): void => {
    if (!(end > start)) return
    gaps.push({
      id: `gap:${start}`,
      start,
      end,
      durationMs: end - start,
      trailing,
      toNow: trailing && live,
    })
  }
  for (let index = 1; index < coverage.length; index += 1) {
    const previous = coverage[index - 1]
    const next = coverage[index]
    if (previous !== undefined && next !== undefined && next.start > previous.end) {
      push(previous.end, next.start, false)
    }
  }
  const last = coverage[coverage.length - 1]
  if (last !== undefined && last.end < w.end) push(last.end, w.end, true)
  return gaps
}

/**
 * Apply the fold rule + expanded set to the detected gaps.
 * `records` keeps every eligible gap (folded or expanded); `folded` is only the ones
 * that currently occupy a fixed-width band.
 */
export function planGapFolds(
  source: TimelineResponse,
  window: GapWindow,
  options: {
    rule: GapFoldRule
    scheme: GapScheme
    expandedIds?: readonly string[] | ReadonlySet<string>
    now?: number
    live?: boolean
  },
): GapFoldPlan {
  const rule = normalizeGapRule(options.rule)
  const scheme = normalizeGapScheme(options.scheme)
  const foldWidth = GAP_FOLD_WIDTHS[scheme]
  const expanded = expandedSet(options.expandedIds)
  const minMs = gapRuleThresholdMs(rule)
  const records = detectGaps(source, window, { now: options.now, live: options.live })
    .filter((gap) => gap.durationMs >= minMs)
    .map((gap) => ({ ...gap, folded: !expanded.has(gap.id) }))
  const folded = records.filter((gap) => gap.folded)
  const foldedMs = folded.reduce((sum, gap) => sum + gap.durationMs, 0)
  const totalRecordMs = records.reduce((sum, gap) => sum + gap.durationMs, 0)
  return {
    rule,
    scheme,
    foldWidth,
    records,
    folded,
    foldedCount: folded.length,
    foldedMs,
    totalRecordMs,
  }
}

/* ------------------------------------------------------------ time mapping */

/**
 * Build the single monotone piecewise map used by every layer.
 *
 * Every non-folded millisecond occupies `1 / msPerPx` px; each folded gap occupies
 * exactly `plan.foldWidth` px. Times beyond `window.end` (the FOLLOW gutter) are future
 * time and continue linearly at `msPerPx` after the data edge.
 */
export function buildGapTimeMap(plan: GapFoldPlan, window: GapWindow, msPerPx: number): GapTimeMap {
  const scale = finite(msPerPx) && msPerPx > 0 ? msPerPx : 1000
  const w = normalizeWindow(window)
  const start = w?.start ?? 0
  const end = w?.end ?? start
  const segments: GapTimeSegment[] = []
  let x = 0
  let cursor = start
  if (w !== null) {
    const folded = [...plan.folded].sort((a, b) => a.start - b.start)
    for (const gap of folded) {
      const s = Math.max(gap.start, start)
      const e = Math.min(gap.end, end)
      if (!(e > s)) continue
      if (s > cursor) {
        const width = (s - cursor) / scale
        segments.push({ start: cursor, end: s, x, width, folded: false, gapId: null })
        x += width
      }
      segments.push({ start: s, end: e, x, width: plan.foldWidth, folded: true, gapId: gap.id })
      x += plan.foldWidth
      cursor = e
    }
    if (cursor < end) {
      const width = (end - cursor) / scale
      segments.push({ start: cursor, end, x, width, folded: false, gapId: null })
      x += width
    }
    if (segments.length === 0) {
      const width = (end - start) / scale
      segments.push({ start, end, x: 0, width, folded: false, gapId: null })
      x = width
    }
  }
  const dataWidth = x
  const xOf = (time: number): number => {
    if (!finite(time) || time <= start) return 0
    if (time >= end) return dataWidth + (time - end) / scale
    for (const segment of segments) {
      if (time < segment.start || time > segment.end) continue
      if (segment.folded) {
        const span = segment.end - segment.start
        return segment.x + (span > 0 ? ((time - segment.start) / span) * segment.width : 0)
      }
      return segment.x + (time - segment.start) / scale
    }
    return dataWidth
  }
  const timeAtX = (x: number): number => {
    if (!finite(x) || x <= 0) return start
    if (x >= dataWidth) return end + (x - dataWidth) * scale
    for (const segment of segments) {
      if (x < segment.x || x > segment.x + segment.width) continue
      if (segment.folded) {
        return segment.width > 0
          ? segment.start + ((x - segment.x) / segment.width) * (segment.end - segment.start)
          : segment.end
      }
      return segment.start + (x - segment.x) * scale
    }
    return end
  }
  return { segments, dataWidth, xOf, timeAtX }
}

/* -------------------------------------------------------------- formatting */

function minutesOf(ms: number): number {
  return Math.max(1, Math.round((finite(ms) ? ms : 0) / MINUTE_MS))
}

/**
 * Human-readable gap length. zh: "3 天 4 小时" / "6 小时 30 分钟";
 * en: "3 days 4 hours" / "6 hours 30 minutes". Used in the approved copy
 * "此处约 …无运行".
 */
export function formatGapDuration(ms: number, locale: 'zh' | 'en' = 'zh'): string {
  if (!finite(ms) || ms < MINUTE_MS) {
    return locale === 'zh' ? '不足 1 分钟' : 'less than 1 minute'
  }
  const total = minutesOf(ms)
  const days = Math.floor(total / 1440)
  const hours = Math.floor((total % 1440) / 60)
  const minutes = total % 60
  const parts: string[] = []
  if (locale === 'zh') {
    if (days > 0) parts.push(`${days} 天`)
    if (hours > 0) parts.push(`${hours} 小时`)
    if (minutes > 0) parts.push(`${minutes} 分钟`)
    return parts.length > 0 ? parts.join(' ') : '不足 1 分钟'
  }
  const plural = (n: number, unit: string): string => `${n} ${unit}${n === 1 ? '' : 's'}`
  if (days > 0) parts.push(plural(days, 'day'))
  if (hours > 0) parts.push(plural(hours, 'hour'))
  if (minutes > 0) parts.push(plural(minutes, 'minute'))
  return parts.length > 0 ? parts.join(' ') : 'less than 1 minute'
}

/** Compact axis-chip text: zh "6.5时" / "3天4时" / "45分"; en "6.5h" / "3d4h" / "45m". */
export function formatGapCompact(ms: number, locale: 'zh' | 'en' = 'zh'): string {
  if (!finite(ms) || ms < MINUTE_MS) return locale === 'zh' ? '<1分' : '<1m'
  const total = minutesOf(ms)
  const days = Math.floor(total / 1440)
  const hours = Math.floor((total % 1440) / 60)
  const minutes = total % 60
  const trim = (n: number): string => String(Math.round(n * 10) / 10).replace(/\.0$/, '')
  if (locale === 'zh') {
    if (days > 0) return hours > 0 ? `${days}天${hours}时` : `${days}天`
    if (hours > 0) return minutes > 0 ? `${trim(hours + minutes / 60)}时` : `${hours}时`
    return `${minutes}分`
  }
  if (days > 0) return hours > 0 ? `${days}d${hours}h` : `${days}d`
  if (hours > 0) return minutes > 0 ? `${trim(hours + minutes / 60)}h` : `${hours}h`
  return `${minutes}m`
}
