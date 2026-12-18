/**
 * Component-tree and source-shape locks for blank-gap UI.
 *
 * Vitest runs without a DOM and with inert React hooks, so this cannot click a real
 * button; the browser run is the visual/behavioural evidence (documented in the task
 * report). Here we lock the reachable element tree and the wiring that the inert tree
 * can see:
 *   - scheme B renders its fixed records strip with a <button aria-expanded> per gap;
 *   - the gap menu renders settings selects + records and calls the preference callback
 *     with a validated pair;
 *   - the approved aria/hover/click/scale/follow wiring exists in the renderer and shell.
 */
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { LaneColorTokens, TimelineLane, TimelineResponse } from '../src/shared/contract.ts'
import { GanttChart } from '../src/client/ui/GanttChart.tsx'
import { DEFAULT_GAP_PREFERENCES, type GapPreferences } from '../src/client/ui/gap-fold.ts'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const COLOR: LaneColorTokens = { bar: '--dsw-static-blue-600', on: '--dsw-static-neutral-bluish-00' }
const T0 = 1_800_000_000_000
const HOUR = 3_600_000

const CHART_SOURCE = readFileSync(resolve(ROOT, 'src/client/ui/GanttChart.tsx'), 'utf8')
const BOARD_SOURCE = readFileSync(resolve(ROOT, 'src/client/ui/BoardView.tsx'), 'utf8')
const STYLE_SOURCE = readFileSync(resolve(ROOT, 'src/client/ui/styles.ts'), 'utf8')
const SHELL_STYLE_SOURCE = readFileSync(resolve(ROOT, 'src/client/ui/styles-shell.ts'), 'utf8')
const LABELS_SOURCE = readFileSync(resolve(ROOT, 'src/client/ui/labels.ts'), 'utf8')

function fixture(): TimelineResponse {
  const lead: TimelineLane = {
    id: 'lead',
    name: 'lead',
    role: 'lead',
    hasHistory: true,
    status: 'idle',
    color: COLOR,
    navigation: { type: 'session', value: 's-lead' },
    spans: [
      { kind: 'turn', start: T0, end: T0 + 2 * HOUR, turn: 1 },
      { kind: 'turn', start: T0 + 5 * HOUR, end: T0 + 7 * HOUR, turn: 2 },
    ],
    messages: [],
    tasks: [],
  }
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
  }
}

type Node = { type: unknown; props: Record<string, unknown> }

function walk(node: unknown, out: Node[] = []): Node[] {
  if (node === null || node === undefined || typeof node !== 'object') return out
  if (Array.isArray(node)) {
    for (const child of node) walk(child, out)
    return out
  }
  const element = node as Node
  if (element.props !== undefined) {
    out.push(element)
    if (element.props.children !== undefined) walk(element.props.children, out)
  }
  return out
}

function textOf(nodes: Node[]): string {
  return nodes
    .map((node) => {
      const children = node.props.children
      if (typeof children === 'string' || typeof children === 'number') return String(children)
      if (Array.isArray(children)) return children.filter((c) => typeof c === 'string').join('')
      return ''
    })
    .join(' ')
}

function classes(node: Node): string {
  return typeof node.props.className === 'string' ? node.props.className : ''
}

/**
 * The inert tree stops at a function-component boundary (its element carries props but
 * no rendered children). Call the named sub-component directly — the hooks stub handles
 * its useRef/useEffect — and walk the returned tree.
 */
function expandNamed(tree: Node[], name: string): Node[] {
  const boundaries = tree.filter((node) => typeof node.type === 'function' && (node.type as { name?: string }).name === name)
  expect(boundaries.length, `${name} boundary in tree`).toBeGreaterThan(0)
  return boundaries.flatMap((boundary) =>
    walk((boundary.type as (props: Record<string, unknown>) => unknown)(boundary.props ?? {})),
  )
}

/** Expand a component boundary plus its GapRecordRow children (one nested call). */
function expandWithRows(tree: Node[], name: string): Node[] {
  const top = expandNamed(tree, name)
  const rows = top.filter((node) => typeof node.type === 'function' && (node.type as { name?: string }).name === 'GapRecordRow')
  const rendered = rows.flatMap((row) => walk((row.type as (props: Record<string, unknown>) => unknown)(row.props)))
  return [...top, ...rendered]
}

function hasExactClass(node: Node, cls: string): boolean {
  return classes(node).split(/\s+/).includes(cls)
}

const baseProps = {
  data: fixture(),
  visible: true,
  now: T0 + 10 * HOUR,
  selectedTaskId: null,
  onSelectTask: () => undefined,
}

// Normalise the UI locale: the copy under test is the approved Chinese wording, and
// Node has no document.lang unless a test provides one. Restored by unstubGlobals.
beforeEach(() => {
  vi.stubGlobal('document', { documentElement: { lang: 'zh-CN' } })
})
afterEach(() => {
  vi.unstubAllGlobals()
})

describe('scheme B fixed records strip (element tree)', () => {
  it('renders every eligible gap with full copy and an aria-expanded action button', () => {
    const tree = walk(
      GanttChart({
        ...baseProps,
        gapPreferences: { rule: 'all', scheme: 'B' },
        gapSourceData: fixture(),
      }),
    )
    const stripTree = expandWithRows(tree, 'GapRecordStrip')
    expect(stripTree.some((node) => classes(node).includes('dtg-gap-strip'))).toBe(true)
    const strip = stripTree.find((node) => classes(node).includes('dtg-gap-strip'))
    expect(strip, 'scheme B must render the fixed records strip').toBeDefined()
    const text = textOf(stripTree)
    expect(text).toContain('空白记录')
    expect(text).toContain('此处约 3 小时无运行')
    expect(text).toContain('此处约 3 小时无运行 · 至现在')
    expect(text).toContain('2 段 · 共约 6 小时')

    const buttons = stripTree.filter((node) => classes(node).includes('dtg-gap-row-btn'))
    expect(buttons).toHaveLength(2)
    for (const button of buttons) {
      expect(button.type).toBe('button')
      expect(button.props['aria-expanded']).toBe(false)
      expect(String(button.props['aria-label'])).toMatch(/折叠的空白缺口：此处约 3 小时无运行/)
      expect(typeof button.props.onClick).toBe('function')
    }
    expect(buttons[1]?.props['aria-label']).toContain('至现在')
  })

  it('scheme A does not render the fixed strip (records live in the toolbar popover)', () => {
    const tree = walk(
      GanttChart({
        ...baseProps,
        gapPreferences: { rule: 'all', scheme: 'A' },
        gapSourceData: fixture(),
      }),
    )
    expect(tree.some((node) => typeof node.type === 'function' && (node.type as { name?: string }).name === 'GapRecordStrip')).toBe(false)
  })

  it('the 4h rule removes the 3h gaps from the strip entirely', () => {
    const tree = walk(
      GanttChart({
        ...baseProps,
        gapPreferences: { rule: 4, scheme: 'B' },
        gapSourceData: fixture(),
      }),
    )
    expect(tree.some((node) => typeof node.type === 'function' && (node.type as { name?: string }).name === 'GapRecordStrip')).toBe(false)
  })
})

describe('the toolbar gap menu (element tree)', () => {
  const fakeAnchor = {
    getBoundingClientRect: () => ({ left: 200, top: 40, right: 272, bottom: 66, width: 72, height: 26, x: 200, y: 40 }),
    contains: () => false,
    parentElement: null,
  } as unknown as HTMLElement

  function openMenu(preferences: GapPreferences, onChange = vi.fn()) {
    const tree = walk(
      GanttChart({
        ...baseProps,
        gapPreferences: preferences,
        gapSourceData: fixture(),
        gapMenuOpen: true,
        gapMenuAnchor: { current: fakeAnchor },
        onChangeGapPreferences: onChange,
        onCloseGapMenu: () => undefined,
      }),
    )
    const menuTree = expandWithRows(tree, 'GapMenu')
    return { tree: [...tree, ...menuTree], menuTree, onChange }
  }

  it('renders a dialog with both selects, the records and the footer rule hint', () => {
    const { menuTree } = openMenu({ rule: 'all', scheme: 'A' })
    const dialog = menuTree.find((node) => classes(node).includes('dtg-gap-menu'))
    expect(dialog, 'gap menu must render when open with an anchor').toBeDefined()
    expect(dialog?.props.role).toBe('dialog')
    expect(dialog?.props['aria-label']).toBe('空白记录')

    const selects = menuTree.filter((node) => classes(node).includes('dtg-gap-select'))
    expect(selects).toHaveLength(2)
    expect(selects[0]?.props.value).toBe('all')
    expect(selects[1]?.props.value).toBe('A')
    expect(selects[0]?.props.disabled).toBe(false)

    const text = textOf(menuTree)
    expect(text).toContain('折叠规则')
    expect(text).toContain('断点样式')
    expect(text).toContain('全部空白（默认）')
    expect(text).toContain('此处约 3 小时无运行')
    expect(text).toContain('默认折叠所有“整体停止 → 下次开始”的空白')
    expect(menuTree.filter((node) => hasExactClass(node, 'dtg-gap-row'))).toHaveLength(2)
  })

  it('changing the rule reports a validated rule, and the scheme select reports the new style', () => {
    const { menuTree, onChange } = openMenu({ rule: 'all', scheme: 'A' })
    const selects = menuTree.filter((node) => classes(node).includes('dtg-gap-select'))
    const changeRule = selects[0]?.props.onChange as (event: { target: { value: string } }) => void
    changeRule({ target: { value: '4' } })
    expect(onChange).toHaveBeenLastCalledWith({ rule: 4, scheme: 'A' })
    const changeScheme = selects[1]?.props.onChange as (event: { target: { value: string } }) => void
    changeScheme({ target: { value: 'B' } })
    expect(onChange).toHaveBeenLastCalledWith({ rule: 'all', scheme: 'B' })
  })

  it('scheme B menu explains that records are in the fixed strip and omits the duplicate list', () => {
    const { tree, menuTree } = openMenu({ rule: 'all', scheme: 'B' })
    expect(textOf(menuTree)).toContain('空白记录固定显示在工具栏下方')
    expect(menuTree.filter((node) => hasExactClass(node, 'dtg-gap-row'))).toHaveLength(0)
    // The strip itself is still rendered behind the menu.
    expect(tree.some((node) => typeof node.type === 'function' && (node.type as { name?: string }).name === 'GapRecordStrip')).toBe(true)
  })
})

describe('source wiring for gap interactions and persistence', () => {
  it('GanttChart wires the piecewise map, expansion scale, follow pause and ARIA controls', () => {
    expect(CHART_SOURCE).toContain('fitMsPerPxWithGaps(')
    expect(CHART_SOURCE).toContain('gapFold: {')
    expect(CHART_SOURCE).toContain('buildGapTimeMap(gapPlan, layout.window, layout.msPerPx).xOf')
    expect(CHART_SOURCE).toContain('timeToX,')
    expect(CHART_SOURCE).toContain('setExpandedScale(baseMsPerPx)')
    expect(CHART_SOURCE).toContain("onFollowChange?.(false)")
    expect(CHART_SOURCE).toContain('data-gap-band={gap.id}')
    expect(CHART_SOURCE).toContain('data-gap-chip={gap.id}')
    expect(CHART_SOURCE).toContain('data-gap-open={gap.id}')
    expect(CHART_SOURCE).toContain('aria-expanded={false}')
    expect(CHART_SOURCE).toContain('aria-expanded={true}')
    expect(CHART_SOURCE).toContain('onClick={() => toggleGap(gap.id)}')
    expect(CHART_SOURCE).toContain('onMouseEnter={(event) => openGapHover(gap.id, event.currentTarget)}')
    expect(CHART_SOURCE).toContain('onFocus={(event) => openGapHover(gap.id, event.currentTarget)}')
    expect(CHART_SOURCE).toContain('<GapHoverBody')
    expect(CHART_SOURCE).toContain('<GapMenu')
    expect(CHART_SOURCE).toContain('<GapRecordStrip')
    expect(CHART_SOURCE).toContain('pendingRevealGap')
    // The expansion scale must win over the fitted/auto scale.
    expect(CHART_SOURCE).toContain('const effectiveMsPerPx = expandedScale ?? baseMsPerPx')
  })

  it('BoardView loads/saves the preferences and anchors the toolbar entry', () => {
    expect(BOARD_SOURCE).toContain('loadGapPreferences()')
    expect(BOARD_SOURCE).toContain('saveGapPreferences(normalized)')
    expect(BOARD_SOURCE).toContain('normalizeGapPreferences(next)')
    expect(BOARD_SOURCE).toContain('dtg-gapbtn')
    expect(BOARD_SOURCE).toContain('aria-haspopup="dialog"')
    expect(BOARD_SOURCE).toContain('aria-expanded={gapMenuOpen}')
    expect(BOARD_SOURCE).toContain("uiLabel('gapRecordsHint')")
    expect(BOARD_SOURCE).toContain('gapPreferences={gapPreferences}')
    expect(BOARD_SOURCE).toContain('gapSourceData={data}')
    expect(BOARD_SOURCE).toContain('onFollowChange={setFollow}')
    expect(BOARD_SOURCE).toContain('gapMenuAnchor={gapMenuButtonRef}')
    // The old shell rules remain intact (no banned legacy class sneaked back in).
    expect(BOARD_SOURCE).not.toContain('dtg-chip')
    expect(BOARD_SOURCE).not.toContain('dtg-bar')
  })

  it('both styles plus the gap menu are styled from tokens and both locales carry the copy', () => {
    for (const cls of ['.dtg-gap-band', '.dtg-gap-label', '.dtg-gap-chip', '.dtg-gap-strip', '.dtg-gap-menu', '.dtg-legend-gap']) {
      expect(STYLE_SOURCE, cls).toContain(cls)
    }
    expect(SHELL_STYLE_SOURCE).toContain('.dtg-gapbtn')
    expect(STYLE_SOURCE).not.toMatch(/#[0-9a-fA-F]{3,8}\b/)
    expect(STYLE_SOURCE).not.toMatch(/\brgba?\(/)
    expect(SHELL_STYLE_SOURCE).not.toMatch(/#[0-9a-fA-F]{3,8}\b/)
    expect(SHELL_STYLE_SOURCE).not.toMatch(/\brgba?\(/)
    // Both dictionaries define the approved wording keys (one each).
    expect(LABELS_SOURCE.match(/gapCopy:/g)).toHaveLength(2)
    expect(LABELS_SOURCE.match(/gapAriaFold:/g)).toHaveLength(2)
    expect(LABELS_SOURCE.match(/gapStripNote:/g)).toHaveLength(2)
    expect(DEFAULT_GAP_PREFERENCES).toEqual({ rule: 'all', scheme: 'A' })
  })
})
