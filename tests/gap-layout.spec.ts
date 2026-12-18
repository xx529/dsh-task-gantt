/**
 * Layout-integration tests for blank-gap folding.
 *
 * What these lock:
 *   - `dataWidth` = active time / msPerPx + fixed folded widths; folded gaps never
 *     consume the active scale;
 *   - spans, tasks (including a task spanning a folded gap), messages, claim offsets,
 *     NOW and ticks all go through the same piecewise map;
 *   - ticks are not drawn inside a folded gap, and reappear when the gap is expanded;
 *   - expanded gaps take real width (the caller freezes the scale, not the layout);
 *   - the auto-fit formula fits the folded content into the viewport;
 *   - omitted gapFold keeps the old linear behaviour bit-for-bit;
 *   - coverage can come from a wider source than the lanes being drawn (lane filter);
 *   - leading blanks are never folded; trailing blanks are.
 */
import { describe, expect, it } from 'vitest'
import type { LaneColorTokens, MessageSpan, TaskEvent, TimelineLane, TimelineResponse, TimelineTask } from '../src/shared/contract.ts'
import {
  buildGapTimeMap,
  planGapFolds,
} from '../src/client/ui/gap-fold.ts'
import {
  DEFAULT_HEADER_HEIGHT,
  HOUR_MS,
  fitMsPerPxWithGaps,
  layoutTimeline,
  type TimelineViewport,
} from '../src/client/ui/timeline-layout.ts'
import { waitBandRects } from '../src/client/ui/GanttChart.tsx'

const T0 = 1_800_000_000_000
const HOUR = HOUR_MS
const COLOR: LaneColorTokens = { bar: '--dsw-static-blue-600', on: '--dsw-static-neutral-bluish-00' }
const VIEWPORT: TimelineViewport = { width: 600, height: 400, laneHeight: 80, headerHeight: DEFAULT_HEADER_HEIGHT }
const WINDOW = { start: T0, end: T0 + 10 * HOUR, live: true }

function event(time: number, action: TaskEvent['action'] = 'created'): TaskEvent {
  return { time, action, sessionId: 's-lead' }
}

function task(id: string, start: number, end: number, claimAt?: number): TimelineTask {
  const history = [event(start), ...(claimAt === undefined ? [] : [event(claimAt, 'claimed')]), event(end, 'completed')]
  return {
    id,
    revision: 2,
    subject: `task ${id}`,
    description: 'spans a gap',
    status: 'completed',
    blockedBy: [],
    writeScopes: [],
    ready: true,
    writeScopeWarnings: [],
    laneId: 'lead',
    history,
  }
}

function message(time: number, id = 'm1'): MessageSpan {
  return {
    kind: 'message',
    time,
    end: null,
    from: { kind: 'lead', id: 's-lead', name: 'lead' },
    to: { kind: 'teammate', id: 's-peer', name: 'peer' },
    preview: 'hello',
    messageId: id,
    sessionId: 's-lead',
  }
}

function leadLane(over: Partial<TimelineLane> = {}): TimelineLane {
  const t = task('t1', T0 + 1 * HOUR, T0 + 6 * HOUR, T0 + 1.5 * HOUR)
  return {
    id: 'lead',
    name: 'lead',
    role: 'lead',
    hasHistory: true,
    status: 'idle',
    color: COLOR,
    navigation: { type: 'session', value: 's-lead' },
    spans: [
      { kind: 'turn', start: T0, end: T0 + 2 * HOUR, turn: 1 },
      { kind: 'step', start: T0 + 30 * 60_000, end: T0 + 90 * 60_000, step: 1 },
      { kind: 'turn', start: T0 + 5 * HOUR, end: T0 + 7 * HOUR, turn: 2 },
    ],
    messages: [message(T0 + 1.75 * HOUR)],
    waits: [{ start: T0 + 3 * HOUR, end: T0 + 4 * HOUR, timedOut: true, sessionId: 's-lead' }],
    tasks: [t],
    ...over,
  }
}

function data(over: Partial<TimelineResponse> = {}): TimelineResponse {
  const lead = leadLane()
  return {
    apiVersion: 1,
    sessionId: 's-lead',
    rootSessionId: 's-lead',
    generatedAt: T0 + 10 * HOUR,
    range: { start: T0, end: null },
    live: true,
    source: 'log',
    notes: [],
    tasks: [],
    lanes: [lead],
    ...over,
  }
}

const MS_PER_PX = 60_000 // 1 minute per pixel; 10h window = 600px linear
const foldedIds = (rule: 'all' | 2 | 4 | 8 = 'all', scheme: 'A' | 'B' = 'A') =>
  planGapFolds(data(), WINDOW, { rule, scheme, now: WINDOW.end, live: true }).folded

function layoutWith(over: {
  rule?: 'all' | 2 | 4 | 8
  scheme?: 'A' | 'B'
  expandedIds?: readonly string[]
  source?: TimelineResponse
  dataOverride?: TimelineResponse
  width?: number
  msPerPx?: number
  follow?: boolean
} = {}) {
  return layoutTimeline(
    over.dataOverride ?? data(),
    { ...VIEWPORT, width: over.width ?? 600 },
    {
      now: WINDOW.end,
      msPerPx: over.msPerPx ?? MS_PER_PX,
      tzOffsetMinutes: 0,
      follow: over.follow === true,
      gapFold: {
        rule: over.rule ?? 'all',
        scheme: over.scheme ?? 'A',
        ...(over.expandedIds === undefined ? {} : { expandedIds: over.expandedIds }),
        ...(over.source === undefined ? {} : { source: over.source }),
      },
    },
  )
}

describe('folded layout geometry (scheme A)', () => {
  it('uses fixed-width bands outside the active scale and reports the records', () => {
    const layout = layoutWith()
    // Active: 10h - (3h + 3h) = 4h = 240px at 1min/px; + 2 folded bands * 48px = 336px.
    expect(layout.dataWidth).toBeCloseTo(336, 6)
    expect(layout.contentWidth).toBeCloseTo(336, 6) // follow off => no gutter
    expect(layout.msPerPx).toBe(MS_PER_PX)
    expect(layout.gaps).toHaveLength(2)
    expect(layout.gaps[0]).toMatchObject({
      start: T0 + 2 * HOUR,
      end: T0 + 5 * HOUR,
      durationMs: 3 * HOUR,
      trailing: false,
      toNow: false,
      folded: true,
      x: 120,
      w: 48,
      visible: true,
    })
    expect(layout.gaps[1]).toMatchObject({
      start: T0 + 7 * HOUR,
      end: T0 + 10 * HOUR,
      durationMs: 3 * HOUR,
      trailing: true,
      toNow: true,
      folded: true,
      x: 288,
      w: 48,
    })
  })

  it('maps spans, messages, tasks, claim offsets and NOW through the same piecewise map', () => {
    const layout = layoutWith()
    const map = buildGapTimeMap(planGapFolds(data(), WINDOW, { rule: 'all', scheme: 'A', now: WINDOW.end, live: true }), WINDOW, MS_PER_PX)

    // spans: 0..2h = 0..120; 2..5h folded at 48; 5..7h = 168..288.
    expect(layout.spans[0]).toMatchObject({ start: T0, end: T0 + 2 * HOUR, x: 0 })
    expect(layout.spans[0]?.w).toBeCloseTo(120, 6)
    // The turn 5h..7h starts after the 48px band.
    const secondTurn = layout.spans.find((span) => span.kind === 'turn' && span.start === T0 + 5 * HOUR)
    expect(secondTurn?.x).toBeCloseTo(168, 6)
    expect(secondTurn?.w).toBeCloseTo(120, 6)

    // message at 1h45m: 105px (inside the first real segment).
    expect(layout.messages).toHaveLength(1)
    expect(layout.messages[0]?.x).toBeCloseTo(105, 6)

    // task spans 1h -> 6h, crossing the 3h folded gap: 60px + 48px + 60px = 168px.
    const rect = layout.tasks[0]!
    expect(rect.x).toBeCloseTo(60, 6)
    expect(rect.w).toBeCloseTo(168, 6)
    expect(rect.durationMs).toBe(5 * HOUR)
    // claim at 1.5h is before the gap: 30px after the bar start.
    expect(rect.claimOffset).toBeCloseTo(30, 6)

    // NOW sits at the data edge (end of the trailing folded band).
    expect(layout.endMarker?.x).toBeCloseTo(336, 6)
    expect(layout.nowX).toBeCloseTo(336, 6)

    // Every mapped coordinate agrees with the standalone map.
    for (const span of layout.spans) {
      expect(span.x).toBeCloseTo(map.xOf(Math.min(Math.max(span.start, T0), WINDOW.end)), 6)
    }
  })

  it('never draws a tick inside a folded gap, and draws ticks again when it is expanded', () => {
    const folded = layoutWith()
    const inside = (time: number): boolean =>
      (time > T0 + 2 * HOUR && time < T0 + 5 * HOUR) || (time > T0 + 7 * HOUR && time < T0 + 10 * HOUR)
    expect(folded.ticks.length).toBeGreaterThan(0)
    expect(folded.ticks.every((tick) => !inside(tick.time))).toBe(true)
    // Get a fine tick step by asking for more ticks, and confirm ticks map correctly.
    const fine = layoutTimeline(
      data(),
      { ...VIEWPORT, width: 600 },
      {
        now: WINDOW.end,
        msPerPx: MS_PER_PX,
        tzOffsetMinutes: 0,
        tickCount: 10,
        gapFold: { rule: 'all', scheme: 'A' },
      },
    )
    const map = buildGapTimeMap(planGapFolds(data(), WINDOW, { rule: 'all', scheme: 'A', now: WINDOW.end, live: true }), WINDOW, MS_PER_PX)
    for (const tick of fine.ticks) {
      expect(tick.x).toBeCloseTo(map.xOf(tick.time), 6)
      expect(inside(tick.time)).toBe(false)
    }
    expect(fine.ticks.some((tick) => tick.time === T0 + 6 * HOUR)).toBe(true)

    const expandedId = folded.gaps[0]!.id
    const expanded = layoutWith({ expandedIds: [expandedId], width: 600, msPerPx: MS_PER_PX })
    expect(expanded.gaps[0]).toMatchObject({ id: expandedId, folded: false, x: 120 })
    expect(expanded.gaps[0]?.w).toBeCloseTo(3 * HOUR / MS_PER_PX, 6) // 180px real, not 48px
    expect(expanded.gaps[1]).toMatchObject({ folded: true, x: 420, w: 48 })
    expect(expanded.dataWidth).toBeCloseTo(120 + 180 + 120 + 48, 6)
    // Real-time ticks reappear inside the expanded gap (e.g. 3h and 4h after midnight-ish start).
    expect(expanded.ticks.some((tick) => tick.time > T0 + 2 * HOUR && tick.time < T0 + 5 * HOUR)).toBe(true)
    // Task width becomes its literal 5 real hours.
    expect(expanded.tasks[0]?.w).toBeCloseTo(5 * HOUR / MS_PER_PX, 6)
  })

  it('counts the FOLLOW gutter after the folded data edge and keeps NOW at that edge', () => {
    const layout = layoutWith({ follow: true })
    expect(layout.dataWidth).toBeCloseTo(336, 6)
    expect(layout.contentWidth).toBeCloseTo(336 + 600 / 4, 6)
    expect(layout.nowX).toBeCloseTo(336, 6)
    expect(layout.endMarker?.x).toBeCloseTo(336, 6)
  })

  it('scheme B uses 20px bands, giving active time more room', () => {
    const layout = layoutWith({ scheme: 'B' })
    expect(layout.gaps.every((gap) => gap.w === 20)).toBe(true)
    expect(layout.dataWidth).toBeCloseTo(240 + 2 * 20, 6)
  })
})

describe('rules, thresholds and expansion', () => {
  it('rule all folds even a 30-minute gap; a 2h rule leaves it real', () => {
    const shortGap = data({
      lanes: [
        leadLane({
          spans: [
            { kind: 'turn', start: T0, end: T0 + 1 * HOUR },
            { kind: 'turn', start: T0 + 1.5 * HOUR, end: T0 + 10 * HOUR },
          ],
        }),
      ],
    })
    const all = layoutWith({ dataOverride: shortGap, rule: 'all' })
    expect(all.gaps).toHaveLength(1)
    expect(all.gaps[0]?.durationMs).toBe(30 * 60_000)
    expect(all.gaps[0]?.w).toBe(48)
    const two = layoutWith({ dataOverride: shortGap, rule: 2 })
    expect(two.gaps).toEqual([])
    expect(two.dataWidth).toBeCloseTo(600, 6)
  })

  it('threshold 4h / 8h leave the 3h gaps on real time; 2h folds them', () => {
    expect(layoutWith({ rule: 2 }).gaps).toHaveLength(2)
    const four = layoutWith({ rule: 4 })
    expect(four.gaps).toEqual([])
    expect(four.dataWidth).toBeCloseTo(600, 6)
    expect(layoutWith({ rule: 8 }).gaps).toEqual([])
  })

  it('omitting gapFold keeps the legacy linear layout unchanged', () => {
    const plain = layoutTimeline(data(), VIEWPORT, { now: WINDOW.end, msPerPx: MS_PER_PX, tzOffsetMinutes: 0 })
    expect(plain.gaps).toEqual([])
    expect(plain.dataWidth).toBeCloseTo(600, 6)
    expect(plain.tasks[0]?.w).toBeCloseTo(300, 6)
    expect(plain.spans[0]?.w).toBeCloseTo(120, 6)
  })

  it('auto-fit with gaps fits the folded content into the viewport', () => {
    const plan = planGapFolds(data(), WINDOW, { rule: 'all', scheme: 'A', now: WINDOW.end, live: true })
    const fitted = fitMsPerPxWithGaps(WINDOW.end - WINDOW.start, plan, 600)
    const layout = layoutWith({ msPerPx: fitted, rule: 'all' })
    expect(layout.dataWidth).toBeCloseTo(600, 3)
    // Without folds the same helper reduces to the ordinary fit for that duration.
    const none = planGapFolds(data(), WINDOW, { rule: 8, scheme: 'A', now: WINDOW.end, live: true })
    expect(none.foldedCount).toBe(0)
    expect(fitMsPerPxWithGaps(10 * HOUR, none, 600)).toBeCloseTo(10 * HOUR / 600, 6)
  })
})

describe('boundaries and source', () => {
  it('never folds a leading blank', () => {
    const late = data({
      lanes: [leadLane({
        spans: [{ kind: 'turn', start: T0 + 2 * HOUR, end: T0 + 10 * HOUR, turn: 1 }],
        messages: [],
        waits: [],
        tasks: [],
      })],
    })
    const layout = layoutWith({ dataOverride: late, rule: 'all' })
    // Only a leading blank exists (2h), so there is no record and no fold.
    expect(layout.gaps).toEqual([])
    expect(layout.dataWidth).toBeCloseTo(600, 6)
  })

  it('folds the trailing blank and marks it toNow on a live window', () => {
    const layout = layoutWith()
    const tail = layout.gaps.find((gap) => gap.trailing)
    expect(tail).toMatchObject({ start: T0 + 7 * HOUR, end: WINDOW.end, toNow: true, folded: true })
  })

  it('takes coverage from gapFold.source, so hiding an active lane does not invent a gap', () => {
    const full = data({
      lanes: [
        leadLane(),
        {
          id: 'peer',
          name: 'peer',
          role: 'teammate',
          hasHistory: true,
          status: 'idle',
          color: COLOR,
          navigation: { type: 'session', value: 's-peer' },
          spans: [{ kind: 'turn', start: T0 + 2 * HOUR, end: T0 + 5 * HOUR, turn: 9 }],
          messages: [],
          tasks: [],
        },
      ],
    })
    const leadOnly = data({ lanes: [leadLane()] })
    // Drawing only the lead lane without the full source: the 2h-5h blank is a gap.
    expect(layoutWith({ dataOverride: leadOnly, rule: 'all' }).gaps).toHaveLength(2)
    // With the full board as coverage source, the peer's 2h-5h turn fills that gap;
    // only the trailing gap remains, even though the peer lane is not drawn.
    const covered = layoutWith({ dataOverride: leadOnly, source: full, rule: 'all' })
    expect(covered.gaps).toHaveLength(1)
    expect(covered.gaps[0]?.trailing).toBe(true)
  })
})

describe('wait blocks follow the folded map', () => {
  it('projects a wait inside a folded gap through timeToX instead of the linear formula', () => {
    const plan = planGapFolds(data(), WINDOW, { rule: 'all', scheme: 'A', now: WINDOW.end, live: true })
    const map = buildGapTimeMap(plan, WINDOW, MS_PER_PX)
    const bands = waitBandRects(data().lanes[0]!.waits!, {
      laneId: 'lead',
      laneIndex: 0,
      windowStart: WINDOW.start,
      windowEnd: WINDOW.end,
      msPerPx: MS_PER_PX,
      laneY: DEFAULT_HEADER_HEIGHT,
      laneHeight: 80,
      timeToX: map.xOf,
    })
    expect(bands).toHaveLength(1)
    // The wait 3h..4h lies inside the folded 2h..5h band: 1/3..2/3 of 48px after x=120.
    expect(bands[0]?.x).toBeCloseTo(136, 6)
    expect(bands[0]?.w).toBeCloseTo(16, 6)
  })
})
