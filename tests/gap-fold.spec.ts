/**
 * Pure tests for blank-gap folding: coverage, gap boundaries, the fold rules, the
 * piecewise time map and the persisted UI preference.
 *
 * The contract these tests lock:
 *   - coverage is the union of turn/step spans, message timestamps and task-history
 *     timestamps; a task's own span is NOT coverage;
 *   - leading blanks are never gaps; internal and trailing blanks are; gaps are never
 *     merged across a real activity instant;
 *   - default rule 'all' folds even a tiny gap; 2/4/8 h rules fold only gaps at least
 *     that long; expanded gaps stay in `records` but leave `folded`;
 *   - folded gaps are fixed-width and outside `msPerPx`; active time is linear;
 *   - a trailing gap's id stays stable while its end (NOW) advances;
 *   - preferences load/save safely and invalid values fall back to rule 'all', scheme A.
 */
import { describe, expect, it } from 'vitest'
import type { LaneColorTokens, TimelineLane, TimelineResponse } from '../src/shared/contract.ts'
import {
  DEFAULT_GAP_PREFERENCES,
  GAP_FOLD_WIDTHS,
  GAP_PREFERENCES_STORAGE_KEY,
  activityCoverage,
  buildGapTimeMap,
  detectGaps,
  formatGapCompact,
  formatGapDuration,
  gapFoldWidth,
  gapRuleThresholdMs,
  loadGapPreferences,
  normalizeGapPreferences,
  planGapFolds,
  saveGapPreferences,
  type GapStorageLike,
} from '../src/client/ui/gap-fold.ts'

const SECOND = 1_000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const COLOR: LaneColorTokens = { bar: '--dsw-static-blue-600', on: '--dsw-static-neutral-bluish-00' }
const T0 = 1_800_000_000_000

function lane(id: string, over: Partial<TimelineLane> = {}): TimelineLane {
  return {
    id,
    name: id,
    role: id === 'lead' ? 'lead' : 'teammate',
    hasHistory: true,
    status: 'idle',
    color: COLOR,
    navigation: { type: 'session', value: `session-${id}` },
    spans: [],
    messages: [],
    tasks: [],
    ...over,
  }
}

function response(lanes: TimelineLane[], over: Partial<TimelineResponse> = {}): TimelineResponse {
  return {
    apiVersion: 1,
    sessionId: 'lead',
    rootSessionId: 'lead',
    generatedAt: T0,
    range: { start: T0, end: null },
    live: true,
    source: 'log',
    notes: [],
    tasks: [],
    lanes,
    ...over,
  }
}

function msg(time: number, id = 'm') {
  return {
    kind: 'message' as const,
    time,
    end: null,
    from: { kind: 'lead' as const, id: 'lead', name: 'lead' },
    to: { kind: 'teammate' as const, id: 'b', name: 'b' },
    preview: 'x',
    messageId: id,
    sessionId: 'lead',
  }
}

function task(id: string, start: number, end: number | null) {
  return {
    id,
    revision: 1,
    subject: id,
    description: '',
    status: 'completed' as const,
    blockedBy: [],
    writeScopes: [],
    ready: true,
    writeScopeWarnings: [],
    laneId: 'lead',
    history: [
      { time: start, action: 'created' as const, sessionId: 'lead' },
      { time: end ?? start, action: 'completed' as const, sessionId: 'lead' },
    ],
  }
}

const WINDOW = { start: T0, end: T0 + 10 * HOUR, live: true }

describe('activity coverage', () => {
  it('merges spans, message timestamps and task transitions across ALL lanes', () => {
    const data = response([
      lane('lead', { spans: [{ kind: 'turn', start: T0 + HOUR, end: T0 + 2 * HOUR }] }),
      lane('b', { spans: [{ kind: 'step', start: T0 + 3 * HOUR, end: T0 + 4 * HOUR }] }),
      lane('c', { messages: [msg(T0 + 5 * HOUR)] }),
    ], { tasks: [task('t1', T0 + 6 * HOUR, T0 + 7 * HOUR)] })
    const cov = activityCoverage(data, WINDOW, { now: WINDOW.end })
    expect(cov).toEqual([
      { start: T0 + HOUR, end: T0 + 2 * HOUR },
      { start: T0 + 3 * HOUR, end: T0 + 4 * HOUR },
      { start: T0 + 5 * HOUR, end: T0 + 5 * HOUR },
      { start: T0 + 6 * HOUR, end: T0 + 6 * HOUR },
      { start: T0 + 7 * HOUR, end: T0 + 7 * HOUR },
    ])
  })

  it('does NOT count a task bar as coverage — only its transition instants', () => {
    const data = response([
      lane('lead', { tasks: [task('t1', T0 + HOUR, T0 + 8 * HOUR)] }),
    ], { tasks: [task('t1', T0 + HOUR, T0 + 8 * HOUR)] })
    const cov = activityCoverage(data, WINDOW, { now: WINDOW.end })
    // Two instants, not [1h..8h]: the 7 hours between them are still blank.
    expect(cov).toEqual([
      { start: T0 + HOUR, end: T0 + HOUR },
      { start: T0 + 8 * HOUR, end: T0 + 8 * HOUR },
    ])
    const gaps = detectGaps(data, WINDOW, { now: WINDOW.end, live: true })
    expect(gaps.map((g) => g.durationMs)).toEqual([7 * HOUR, 2 * HOUR])
  })

  it('extends an open span to now, clipped to the window; ignores events outside it', () => {
    const data = response([
      lane('lead', { spans: [{ kind: 'turn', start: T0 - HOUR, end: null }] }),
    ])
    const cov = activityCoverage(data, { start: T0, end: T0 + 5 * HOUR, live: true }, { now: T0 + 3 * HOUR })
    expect(cov).toEqual([{ start: T0, end: T0 + 3 * HOUR }])
  })

  it('treats waits as not-running: waits alone do not cover a stretch', () => {
    const data = response([
      lane('lead', {
        spans: [{ kind: 'step', start: T0 + HOUR, end: T0 + 2 * HOUR }],
        waits: [{ start: T0 + 3 * HOUR, end: T0 + 4 * HOUR, timedOut: true, sessionId: 'lead' }],
      }),
    ])
    const gaps = detectGaps(data, WINDOW, { now: WINDOW.end, live: true })
    expect(gaps.map((g) => [g.start, g.end])).toEqual([[T0 + 2 * HOUR, T0 + 10 * HOUR]])
  })
})

describe('gap boundaries', () => {
  it('never folds a leading blank, and when there is no coverage at all there are no gaps', () => {
    const data = response([lane('lead', { spans: [{ kind: 'step', start: T0 + 2 * HOUR, end: T0 + 3 * HOUR }] })])
    const gaps = detectGaps(data, WINDOW, { now: WINDOW.end, live: true })
    // Leading 2h is not a gap; the trailing blank from 3h to 10h is.
    expect(gaps.map((g) => [g.start, g.end])).toEqual([[T0 + 3 * HOUR, T0 + 10 * HOUR]])
    expect(detectGaps(response([lane('lead')]), WINDOW, { now: WINDOW.end, live: true })).toEqual([])
  })

  it('keeps internal gaps as internal and the tail as trailing/toNow on a live window', () => {
    const data = response([
      lane('lead', {
        spans: [
          { kind: 'step', start: T0 + HOUR, end: T0 + 2 * HOUR },
          { kind: 'step', start: T0 + 5 * HOUR, end: T0 + 6 * HOUR },
        ],
      }),
    ])
    const gaps = detectGaps(data, WINDOW, { now: WINDOW.end, live: true })
    expect(gaps).toHaveLength(2)
    expect(gaps[0]).toMatchObject({ start: T0 + 2 * HOUR, end: T0 + 5 * HOUR, trailing: false, toNow: false })
    expect(gaps[1]).toMatchObject({ start: T0 + 6 * HOUR, end: T0 + 10 * HOUR, trailing: true, toNow: true })
    const frozen = detectGaps(
      response([lane('lead', { spans: [{ kind: 'step', start: T0 + HOUR, end: T0 + 2 * HOUR }] })]),
      WINDOW,
      { now: WINDOW.end, live: false },
    )
    expect(frozen[0]).toMatchObject({ trailing: true, toNow: false })
  })

  it('does not merge two gaps across a single real message instant', () => {
    const data = response([
      lane('lead', { spans: [{ kind: 'step', start: T0 + HOUR, end: T0 + 2 * HOUR }] }),
      lane('b', { messages: [msg(T0 + 5 * HOUR)] }),
    ])
    const gaps = detectGaps(data, WINDOW, { now: WINDOW.end, live: true })
    expect(gaps.map((g) => [g.start, g.end])).toEqual([
      [T0 + 2 * HOUR, T0 + 5 * HOUR],
      [T0 + 5 * HOUR, T0 + 10 * HOUR],
    ])
    expect(gaps.every((g) => g.durationMs > 0)).toBe(true)
  })

  it('keeps a trailing gap id stable while NOW advances', () => {
    const data = response([lane('lead', { spans: [{ kind: 'step', start: T0 + HOUR, end: T0 + 2 * HOUR }] })])
    const early = detectGaps(data, { start: T0, end: T0 + 5 * HOUR, live: true }, { now: T0 + 5 * HOUR })
    const later = detectGaps(data, { start: T0, end: T0 + 8 * HOUR, live: true }, { now: T0 + 8 * HOUR })
    expect(early[0]?.id).toBe(later[0]?.id)
    expect(early[0]?.durationMs).toBe(3 * HOUR)
    expect(later[0]?.durationMs).toBe(6 * HOUR)
  })
})

describe('fold rules and expansion', () => {
  const data = response([
    lane('lead', {
      spans: [
        { kind: 'step', start: T0, end: T0 + 1 * HOUR },
        { kind: 'step', start: T0 + 1 * HOUR + 30 * MINUTE, end: T0 + 2 * HOUR + 30 * MINUTE },
        { kind: 'step', start: T0 + 6 * HOUR + 30 * MINUTE, end: T0 + 7 * HOUR + 30 * MINUTE },
      ],
    }),
  ])
  // Gaps: 30m, 4h, 2h30m (0:30-1:00 is inside first span; after 2:30 to 6:30 is 4h; after 7:30 to 10:00 is 2h30m)

  it('default all folds every gap, however short, with 48px for A and 20px for B', () => {
    const plan = planGapFolds(data, WINDOW, { rule: 'all', scheme: 'A', now: WINDOW.end, live: true })
    expect(plan.foldWidth).toBe(GAP_FOLD_WIDTHS.A)
    expect(plan.records.map((g) => g.durationMs)).toEqual([30 * MINUTE, 4 * HOUR, 2.5 * HOUR])
    expect(plan.foldedCount).toBe(3)
    expect(plan.foldedMs).toBe(7 * HOUR)
    const b = planGapFolds(data, WINDOW, { rule: 'all', scheme: 'B', now: WINDOW.end, live: true })
    expect(b.foldWidth).toBe(GAP_FOLD_WIDTHS.B)
    expect(gapFoldWidth('B')).toBe(20)
    expect(gapFoldWidth('A')).toBe(48)
  })

  it('2/4/8 hour rules only fold gaps at least that long', () => {
    const two = planGapFolds(data, WINDOW, { rule: 2, scheme: 'A', now: WINDOW.end, live: true })
    expect(two.records.map((g) => g.durationMs)).toEqual([4 * HOUR, 2.5 * HOUR])
    expect(two.foldedCount).toBe(2)
    const four = planGapFolds(data, WINDOW, { rule: 4, scheme: 'A', now: WINDOW.end, live: true })
    expect(four.records.map((g) => g.durationMs)).toEqual([4 * HOUR])
    const eight = planGapFolds(data, WINDOW, { rule: 8, scheme: 'A', now: WINDOW.end, live: true })
    expect(eight.records).toEqual([])
    expect(gapRuleThresholdMs('all')).toBe(0)
    expect(gapRuleThresholdMs(8)).toBe(8 * HOUR)
  })

  it('keeps an expanded gap in records but takes it out of folded', () => {
    const all = planGapFolds(data, WINDOW, { rule: 'all', scheme: 'A', now: WINDOW.end, live: true })
    const id = all.records[1]!.id
    const plan = planGapFolds(data, WINDOW, { rule: 'all', scheme: 'A', expandedIds: [id], now: WINDOW.end, live: true })
    expect(plan.records).toHaveLength(3)
    expect(plan.records.find((g) => g.id === id)?.folded).toBe(false)
    expect(plan.folded.map((g) => g.id)).not.toContain(id)
    expect(plan.foldedMs).toBe(3 * HOUR) // 30m + 2h30m remain folded
  })

  it('ignores expanded ids that are no longer eligible and sanitizes unknown rules', () => {
    const plan = planGapFolds(data, WINDOW, {
      rule: 8,
      scheme: 'B',
      expandedIds: ['gap:does-not-exist'],
      now: WINDOW.end,
      live: true,
    })
    expect(plan.records).toEqual([])
    expect(normalizeGapPreferences({ rule: 'bogus', scheme: 'Z' })).toEqual(DEFAULT_GAP_PREFERENCES)
    expect(normalizeGapPreferences({ rule: '4', scheme: 'B' })).toEqual({ rule: 4, scheme: 'B' })
  })
})

describe('piecewise time map', () => {
  it('gives folded gaps a fixed width and keeps active time linear at msPerPx', () => {
    const data = response([
      lane('lead', {
        spans: [
          { kind: 'step', start: T0, end: T0 + 2 * HOUR },
          { kind: 'step', start: T0 + 6 * HOUR, end: T0 + 8 * HOUR },
        ],
      }),
    ])
    const W8 = { start: T0, end: T0 + 8 * HOUR, live: true }
    const plan = planGapFolds(data, W8, { rule: 'all', scheme: 'A', now: W8.end, live: true })
    // One 4h gap folded at 48px; active 4h at msPerPx=60_000 (1 min/px) -> 240px + 48px.
    const msPerPx = 60 * 1000
    const map = buildGapTimeMap(plan, W8, msPerPx)
    const h = HOUR / msPerPx
    expect(map.dataWidth).toBeCloseTo(4 * h + 48, 6)
    expect(map.xOf(T0)).toBe(0)
    expect(map.xOf(T0 + 2 * HOUR)).toBeCloseTo(2 * h, 6)
    expect(map.xOf(T0 + 6 * HOUR)).toBeCloseTo(2 * h + 48, 6)
    expect(map.xOf(T0 + 8 * HOUR)).toBeCloseTo(4 * h + 48, 6)
    // Monotone; the 4h gap occupies exactly 48px, independent of duration.
    expect(map.xOf(T0 + 6 * HOUR) - map.xOf(T0 + 2 * HOUR)).toBeCloseTo(48, 6)
    expect(map.segments.map((s) => [s.folded, s.width])).toEqual([
      [false, 2 * h],
      [true, 48],
      [false, 2 * h],
    ])
    // The inverse map agrees with xOf, including the gutter beyond the data edge.
    for (const time of [T0, T0 + HOUR, T0 + 2 * HOUR, T0 + 3 * HOUR, T0 + 4 * HOUR, T0 + 6 * HOUR, T0 + 8 * HOUR]) {
      expect(map.timeAtX(map.xOf(time))).toBeCloseTo(time, 3)
    }
    expect(map.timeAtX(map.dataWidth + 30)).toBeCloseTo(W8.end + 30 * msPerPx, 3)
  })

  it('maps a task spanning a folded gap with a compressed width, not a dropped gap', () => {
    const data = response([
      lane('lead', {
        spans: [
          { kind: 'step', start: T0, end: T0 + 2 * HOUR },
          { kind: 'step', start: T0 + 6 * HOUR, end: T0 + 7 * HOUR },
        ],
      }),
    ])
    const W8 = { start: T0, end: T0 + 8 * HOUR, live: true }
    const plan = planGapFolds(data, W8, { rule: 'all', scheme: 'A', now: W8.end, live: true })
    const msPerPx = 60 * 1000
    const map = buildGapTimeMap(plan, W8, msPerPx)
    const start = map.xOf(T0 + 1 * HOUR)
    const end = map.xOf(T0 + 6.5 * HOUR)
    expect(start).toBeCloseTo(60, 6)
    expect(end).toBeCloseTo(120 + 48 + 30, 6)
    // 5.5 real hours (330px) became 1h + 48px + 0.5h = 138px.
    expect(end - start).toBeCloseTo(138, 6)
  })

  it('gives an expanded gap its real width while other folds stay fixed', () => {
    const data = response([
      lane('lead', {
        spans: [
          { kind: 'step', start: T0, end: T0 + 2 * HOUR },
          { kind: 'step', start: T0 + 6 * HOUR, end: T0 + 8 * HOUR },
        ],
      }),
    ])
    const W8 = { start: T0, end: T0 + 8 * HOUR, live: true }
    const full = planGapFolds(data, W8, { rule: 'all', scheme: 'A', now: W8.end, live: true })
    const id = full.records[0]!.id
    const expanded = planGapFolds(data, W8, { rule: 'all', scheme: 'A', expandedIds: [id], now: W8.end, live: true })
    const msPerPx = 60 * 1000
    expect(buildGapTimeMap(full, W8, msPerPx).dataWidth).toBeCloseTo(4 * 60 + 48, 6)
    expect(buildGapTimeMap(expanded, W8, msPerPx).dataWidth).toBeCloseTo(8 * 60, 6)
  })

  it('maps the gutter beyond the window linearly after the folded data edge', () => {
    const data = response([
      lane('lead', {
        spans: [
          { kind: 'step', start: T0, end: T0 + 2 * HOUR },
          { kind: 'step', start: T0 + 6 * HOUR, end: T0 + 8 * HOUR },
        ],
      }),
    ])
    const W8 = { start: T0, end: T0 + 8 * HOUR, live: true }
    const plan = planGapFolds(data, W8, { rule: 'all', scheme: 'A', now: W8.end, live: true })
    const map = buildGapTimeMap(plan, W8, 60 * 1000)
    expect(map.xOf(W8.end + HOUR)).toBeCloseTo(map.dataWidth + 60, 6)
  })

  it('never throws on invalid times or scale and collapses a zero-width window', () => {
    const plan = { rule: 'all' as const, scheme: 'A' as const, foldWidth: 48, records: [], folded: [], foldedCount: 0, foldedMs: 0, totalRecordMs: 0 }
    const map = buildGapTimeMap(plan, { start: T0, end: T0, live: true }, Number.NaN)
    expect(map.dataWidth).toBe(0)
    expect(map.xOf(Number.NaN)).toBe(0)
    expect(map.xOf(T0 + 10_000)).toBeGreaterThan(0)
  })
})

describe('preferences persistence', () => {
  function memoryStorage(initial?: string): GapStorageLike & { value: string | null } {
    return {
      value: initial ?? null,
      getItem(_key) { return this.value },
      setItem(_key, value) { this.value = value },
    }
  }

  it('defaults to rule all + scheme A when storage is absent, empty, corrupt or blocked', () => {
    expect(loadGapPreferences(null)).toEqual({ rule: 'all', scheme: 'A' })
    expect(loadGapPreferences(memoryStorage())).toEqual({ rule: 'all', scheme: 'A' })
    expect(loadGapPreferences(memoryStorage('{oops'))).toEqual({ rule: 'all', scheme: 'A' })
    const throws: GapStorageLike = { getItem() { throw new Error('blocked') }, setItem() { throw new Error('blocked') } }
    expect(loadGapPreferences(throws)).toEqual({ rule: 'all', scheme: 'A' })
    expect(saveGapPreferences({ rule: 4, scheme: 'B' }, throws)).toBe(false)
  })

  it('persists a validated pair and normalizes it on the way back out', () => {
    const store = memoryStorage()
    expect(saveGapPreferences({ rule: 2, scheme: 'B' }, store)).toBe(true)
    expect(store.value).not.toBeNull()
    expect(JSON.parse(store.value ?? '{}')).toEqual({ rule: 2, scheme: 'B' })
    expect(loadGapPreferences(store)).toEqual({ rule: 2, scheme: 'B' })
    store.value = JSON.stringify({ rule: '8', scheme: 'b' })
    expect(loadGapPreferences(store)).toEqual({ rule: 8, scheme: 'B' })
    // Uses one stable namespaced key.
    expect(typeof GAP_PREFERENCES_STORAGE_KEY).toBe('string')
    expect(GAP_PREFERENCES_STORAGE_KEY).toMatch(/^dsh-task-gantt\./)
  })

  it('never writes an invalid rule or scheme', () => {
    const store = memoryStorage()
    saveGapPreferences({ rule: 'all', scheme: 'A' }, store)
    expect(JSON.parse(store.value ?? '{}')).toEqual({ rule: 'all', scheme: 'A' })
  })
})

describe('copy formatting', () => {
  it('formats durations in zh and en', () => {
    expect(formatGapDuration(6.5 * HOUR, 'zh')).toBe('6 小时 30 分钟')
    expect(formatGapDuration(3 * 24 * HOUR + 4 * HOUR, 'zh')).toBe('3 天 4 小时')
    expect(formatGapDuration(6.5 * HOUR, 'en')).toBe('6 hours 30 minutes')
    expect(formatGapDuration(24 * HOUR + HOUR, 'en')).toBe('1 day 1 hour')
    expect(formatGapDuration(20 * SECOND, 'zh')).toBe('不足 1 分钟')
  })

  it('formats compact axis text in zh and en', () => {
    expect(formatGapCompact(6.5 * HOUR)).toBe('6.5时')
    expect(formatGapCompact(22 * HOUR)).toBe('22时')
    expect(formatGapCompact(3 * 24 * HOUR + 4 * HOUR)).toBe('3天4时')
    expect(formatGapCompact(45 * MINUTE)).toBe('45分')
    expect(formatGapCompact(6.5 * HOUR, 'en')).toBe('6.5h')
    expect(formatGapCompact(3 * 24 * HOUR + 4 * HOUR, 'en')).toBe('3d4h')
    expect(formatGapCompact(45 * MINUTE, 'en')).toBe('45m')
  })
})
