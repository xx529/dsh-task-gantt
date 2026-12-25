window.__ModuleLoader__.load({ id: "dsh-task-gantt", factory: (require) => { var module = { exports: {} }; var exports = module.exports;

"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/client/index.ts
var index_exports = {};
__export(index_exports, {
  anyDirectTeammateRunning: () => anyDirectTeammateRunning,
  apply: () => apply,
  countDirectTeammates: () => countDirectTeammates,
  firstTeammateDue: () => firstTeammateDue,
  inject: () => inject,
  isTeammateRow: () => isTeammateRow,
  name: () => name,
  sessionRowsOf: () => sessionRowsOf,
  watchForFirstTeam: () => watchForFirstTeam
});
module.exports = __toCommonJS(index_exports);
var import_react3 = require("react");

// src/shared/contract.ts
var API_VERSION = 1;
var BUILD_LABEL = "v0.3.9";
var TAB_TYPE_ID = "dsh-task-gantt:board";
var ROUTE_PREFIX = "/dsh-task-gantt/api";
var MESSAGE_PREVIEW_MAX = 16384;

// src/client/i18n.ts
var zh = {
  tabTitle: "\u4EFB\u52A1\u7518\u7279\u56FE",
  tabDescription: "\u6309 teammate \u5C55\u793A\u4EFB\u52A1\u65F6\u95F4\u7EBF",
  loading: "\u6B63\u5728\u8BFB\u53D6\u4F1A\u8BDD\u65E5\u5FD7\u2026",
  emptyTitle: "\u5F53\u524D\u4F1A\u8BDD\u6CA1\u6709 agent team",
  emptyBody: "\u672C\u9762\u677F\u5C55\u793A Lead \u4F1A\u8BDD\u4E0E\u5176 teammate \u7684\u4EFB\u52A1\u65F6\u95F4\u7EBF\u3002\u5148\u521B\u5EFA team \u6216\u5171\u4EAB\u4EFB\u52A1\uFF0C\u518D\u56DE\u5230\u8FD9\u91CC\u3002",
  errorTitle: "\u8BFB\u53D6\u65F6\u95F4\u7EBF\u5931\u8D25",
  retry: "\u91CD\u8BD5",
  sourceLog: "\u65F6\u95F4\u6765\u81EA\u4F1A\u8BDD\u65E5\u5FD7",
  sourcePartial: "\u90E8\u5206\u6CF3\u9053\u65E0\u65E5\u5FD7",
  sourceLive: "\u4EC5\u5B9E\u65F6\u72B6\u6001\uFF08\u65E0\u65E5\u5FD7\uFF09",
  lead: "Lead",
  teammate: "Teammate",
  unassigned: "\u672A\u6307\u6D3E",
  statusPending: "\u5F85\u5904\u7406",
  statusInProgress: "\u8FDB\u884C\u4E2D",
  statusCompleted: "\u5DF2\u5B8C\u6210",
  statusFailed: "\u5931\u8D25",
  statusIdle: "\u7A7A\u95F2",
  statusRunning: "\u8FD0\u884C\u4E2D",
  statusProvisioning: "\u521B\u5EFA\u4E2D",
  taskOwner: "\u8D1F\u8D23",
  taskBlockedBy: "\u4F9D\u8D56",
  taskReady: "\u53EF\u5F00\u59CB",
  taskWriteScopes: "\u5199\u5165\u8303\u56F4",
  noTask: "\u6682\u65E0\u4EFB\u52A1",
  now: "\u73B0\u5728",
  zoomIn: "\u653E\u5927\u65F6\u95F4\u8F74",
  zoomOut: "\u7F29\u5C0F\u65F6\u95F4\u8F74",
  zoomReset: "\u91CD\u7F6E\u7F29\u653E",
  liveOnly: "\u5B9E\u65F6\u72B6\u6001\uFF08\u65E0\u5386\u53F2\u65F6\u95F4\uFF09",
  notes: "\u6570\u636E\u8BF4\u660E",
  openSession: "\u6253\u5F00\u8BE5\u4F1A\u8BDD",
  you: "\u4F60",
  noSession: "\u65E0\u4F1A\u8BDD\u53EF\u8DF3\u8F6C",
  taskEventAria: "{time} {event}",
  taskEventHint: "\uFF08\u8BE5\u4EFB\u52A1\u7684\u72B6\u6001\u53D8\u5316\u65F6\u95F4\uFF09",
  laneModel: "\u6A21\u578B"
};
var en = {
  tabTitle: "Task Gantt",
  tabDescription: "Task timeline per teammate",
  loading: "Reading session logs\u2026",
  emptyTitle: "No agent team in this session",
  emptyBody: "This panel charts the timeline of the lead session and its teammates. Create a team or a shared task, then come back.",
  errorTitle: "Could not read the timeline",
  retry: "Retry",
  sourceLog: "Timeline from session logs",
  sourcePartial: "Some lanes have no log",
  sourceLive: "Live state only (no log)",
  lead: "Lead",
  teammate: "Teammate",
  unassigned: "Unassigned",
  statusPending: "Pending",
  statusInProgress: "In progress",
  statusCompleted: "Completed",
  statusFailed: "Failed",
  statusIdle: "Idle",
  statusRunning: "Running",
  statusProvisioning: "Provisioning",
  taskOwner: "Owner",
  taskBlockedBy: "Blocked by",
  taskReady: "Ready",
  taskWriteScopes: "Write scopes",
  noTask: "No tasks",
  now: "Now",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  zoomReset: "Reset zoom",
  liveOnly: "Live state (no dated history)",
  notes: "Notes",
  openSession: "Open this session",
  you: "You",
  noSession: "No session to open",
  taskEventAria: "{time} {event}",
  taskEventHint: "(when this task changed state)",
  laneModel: "Model"
};
var DICTIONARIES = { zh, en };
function detectLocale() {
  const lang = (typeof document !== "undefined" ? document.documentElement?.lang : "") || (typeof navigator !== "undefined" ? navigator.language : "") || "en";
  return /^zh/i.test(lang) ? "zh" : "en";
}
var locale = detectLocale();
function currentLocale() {
  return detectLocale();
}
function t(key) {
  return DICTIONARIES[detectLocale()][key];
}
var dictionaries = {
  zh: { ...zh },
  en: { ...en }
};

// src/client/panel-style.ts
var PLUGIN_ID = "dsh-task-gantt";
var STYLE_TAG_ID = `${PLUGIN_ID}/styles.css`;
var STYLE_MARKER_ATTR = "data-dsh-task-gantt";
var PANEL_CSS = `
/* Tab body root. The host wraps every tab body in a column-flex
   '[data-dsh-native-tab-host]' of height:100% (sidebar.module.css
   .nativeTabHost), so the root fills the pane with flex:1 + min-height:0.
   ':not(style)' keeps this rule off the injected <style> element itself, which
   carries the same marker attribute (a 'display' on a stylesheet tag renders its
   text when it is not parked in a 'display:none' head). */
[data-dsh-task-gantt]:not(style),
.dsh-task-gantt-panel {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  height: 100%;
  box-sizing: border-box;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxs-12);
  -webkit-app-region: no-drag;
}

/* Interactive chrome: toolbars, zoom buttons, lane headers. */
.dsh-task-gantt-chrome {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  padding: 6px 10px;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  -webkit-app-region: no-drag;
}

/* The one scrolling region of the panel (chart canvas). */
.dsh-task-gantt-scroll {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
}

/* Loading / empty / degradation text. */
.dsh-task-gantt-notice {
  padding: 16px;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxs-12);
  text-align: center;
}

.dsh-task-gantt-error {
  color: var(--dsw-alias-state-error-primary);
}

/* Token-styled button; the host draws the rest of the chrome. */
.dsh-task-gantt-button {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  cursor: pointer;
  -webkit-app-region: no-drag;
}

.dsh-task-gantt-button:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.dsh-task-gantt-button:disabled {
  color: var(--dsw-alias-label-dimmed);
  cursor: default;
}

/* Drag-strip exit for ad-hoc chrome (guide \xA712.1). */
.dsh-task-gantt-nodrag {
  -webkit-app-region: no-drag;
}

/* A lane head the board can jump from to that lane's own session (task-9).
   The board applies this class only when a real navigation target exists
   (lane.navigation !== undefined), so cursor: pointer never promises a jump the
   host cannot make; a lane without a target keeps the plain arrow. The
   hover/focus tokens mirror the host's own affordances: hover uses the shared
   interactive surface, and the ring is byte-for-byte the host's focus treatment
   (dsh-better-sidebar/src/client/SideCardSection.module.css:145-148,274-277).
   NOTE: no backticks in these comments \u2014 this stylesheet is a JS template
   literal, so a stray backtick ends the string (learned the hard way). */
.dsh-task-gantt-lane-head-navigable {
  cursor: pointer;
  -webkit-app-region: no-drag;
}

.dsh-task-gantt-lane-head-navigable:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.dsh-task-gantt-lane-head-navigable:focus-visible {
  outline: 2px solid var(--dsw-alias-border-l4);
  outline-offset: 2px;
}

/* Monospace (time ticks). Swaps ONLY the family, and deliberately uses
   font-family rather than the font: shorthand \u2014 a shorthand would reset the
   panel's inherited size/line-height. The family is --ds-font-family-code, the
   host's own code stack ("SF Mono", "JetBrains Mono", ... Menlo, monospace).
   Do NOT use --dsw-font-mono: it is not defined by the host theme (455 tokens in
   tests/fixtures/dsw-theme-tokens.json), and a var() naming an undefined custom
   property makes the WHOLE declaration invalid at computed-value time \u2014 the
   family would silently not apply AND the shorthand would additionally reset
   size/line-height. Legal-looking, invisible, and invisible to a colour scan. */
.dsh-task-gantt-mono {
  font-family: var(--ds-font-family-code);
  color: var(--dsw-alias-label-tertiary);
}
`;
var injected = false;
function injectPanelStyles(css = PANEL_CSS) {
  if (injected) return NOOP;
  try {
    return injectOnce(css);
  } catch {
    return NOOP;
  }
}
function injectOnce(css) {
  const viaLoader = insertViaLoader(css);
  if (viaLoader !== null) {
    injected = true;
    return NOOP;
  }
  if (typeof document === "undefined") return NOOP;
  if (typeof document.createElement !== "function" || typeof document.querySelector !== "function") {
    return NOOP;
  }
  const owned = `style[data-plugin-css=${JSON.stringify(STYLE_TAG_ID)}]`;
  if (document.querySelector(owned) !== null) {
    injected = true;
    return NOOP;
  }
  const tag = document.createElement("style");
  tag.setAttribute("data-plugin", PLUGIN_ID);
  tag.setAttribute("data-plugin-css", STYLE_TAG_ID);
  tag.setAttribute(STYLE_MARKER_ATTR, "");
  tag.textContent = css;
  const parent = document.head ?? document.documentElement;
  parent.appendChild(tag);
  injected = true;
  return () => {
    if (tag.isConnected) tag.remove();
    injected = false;
  };
}
function NOOP() {
}
function insertViaLoader(css) {
  if (typeof window === "undefined") return null;
  const loader = window.__ModuleLoader__;
  const styles = loader?.styles;
  const insert = styles?.insert;
  if (typeof insert !== "function") return null;
  try {
    insert.call(styles, css);
    return true;
  } catch {
    return null;
  }
}

// src/client/transport.ts
function documentRelative(path) {
  return path.startsWith("/") ? path.slice(1) : path;
}
function resolveHostRoute(path, sidebar) {
  if (typeof sidebar?.hostRouteUrl === "function") {
    try {
      return sidebar.hostRouteUrl(path);
    } catch {
    }
  }
  const globals = globalThis;
  const base = globals.__DSH_TRANSPORT__?.streamBaseUrl ?? globals.document?.baseURI;
  if (base === void 0 || base === "") return documentRelative(path);
  try {
    return new URL(documentRelative(path), base).toString();
  } catch {
    return documentRelative(path);
  }
}

// src/client/ui/markdown.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function safeHref(raw) {
  const value = raw.trim();
  if (value === "") return null;
  if (!/^(https?:\/\/|mailto:)/i.test(value)) return null;
  return value;
}
function parseInline(source, depth = 0) {
  if (depth > 4) return [{ type: "text", text: source }];
  const out = [];
  let buffer = "";
  const flush = () => {
    if (buffer !== "") {
      out.push({ type: "text", text: buffer });
      buffer = "";
    }
  };
  let index = 0;
  while (index < source.length) {
    const char = source[index];
    if (char === "`") {
      const end = source.indexOf("`", index + 1);
      if (end > index) {
        flush();
        out.push({ type: "code", text: source.slice(index + 1, end) });
        index = end + 1;
        continue;
      }
    }
    if (source.startsWith("**", index)) {
      const end = source.indexOf("**", index + 2);
      if (end > index + 2) {
        flush();
        out.push({ type: "strong", text: source.slice(index + 2, end) });
        index = end + 2;
        continue;
      }
    }
    if (source.startsWith("~~", index)) {
      const end = source.indexOf("~~", index + 2);
      if (end > index + 2) {
        flush();
        out.push({ type: "del", text: source.slice(index + 2, end) });
        index = end + 2;
        continue;
      }
    }
    if (char === "*" || char === "_") {
      const end = source.indexOf(char, index + 1);
      if (end > index + 1) {
        flush();
        out.push({ type: "em", text: source.slice(index + 1, end) });
        index = end + 1;
        continue;
      }
    }
    if (char === "[") {
      const match = /^\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/.exec(source.slice(index));
      if (match !== null) {
        const label = match[1] ?? "";
        const href = safeHref(match[2] ?? "");
        flush();
        if (href === null) out.push({ type: "text", text: match[0] });
        else out.push({ type: "link", text: label, href });
        index += match[0].length;
        continue;
      }
    }
    buffer += char;
    index += 1;
  }
  flush();
  return out;
}
var FENCE = /^```(.*)$/;
var HEADING = /^(#{1,6})\s+(.*)$/;
var RULE = /^(?:---|\*\*\*|___)\s*$/;
var QUOTE = /^>\s?/;
var UNORDERED = /^\s*[-*+]\s+(.*)$/;
var ORDERED = /^\s*\d+[.)]\s+(.*)$/;
function parseMarkdown(source) {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks = [];
  let paragraph = [];
  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    blocks.push({ type: "paragraph", inlines: parseInline(paragraph.join("\n")) });
    paragraph = [];
  };
  let index = 0;
  while (index < lines.length) {
    const line = lines[index] ?? "";
    const fence = FENCE.exec(line);
    if (fence !== null) {
      flushParagraph();
      const lang = (fence[1] ?? "").trim();
      const code = [];
      index += 1;
      while (index < lines.length && FENCE.exec(lines[index] ?? "") === null) {
        code.push(lines[index] ?? "");
        index += 1;
      }
      index += 1;
      blocks.push({ type: "code", lang, code: code.join("\n") });
      continue;
    }
    if (/^\s*$/.test(line)) {
      flushParagraph();
      index += 1;
      continue;
    }
    const heading = HEADING.exec(line);
    if (heading !== null) {
      flushParagraph();
      blocks.push({ type: "heading", level: (heading[1] ?? "#").length, inlines: parseInline(heading[2] ?? "") });
      index += 1;
      continue;
    }
    if (RULE.test(line)) {
      flushParagraph();
      blocks.push({ type: "hr" });
      index += 1;
      continue;
    }
    if (QUOTE.test(line)) {
      flushParagraph();
      const quoted = [];
      while (index < lines.length && QUOTE.test(lines[index] ?? "")) {
        quoted.push((lines[index] ?? "").replace(QUOTE, ""));
        index += 1;
      }
      blocks.push({ type: "quote", inlines: parseInline(quoted.join("\n")) });
      continue;
    }
    const unordered = UNORDERED.exec(line);
    const ordered = unordered === null ? ORDERED.exec(line) : null;
    if (unordered !== null || ordered !== null) {
      flushParagraph();
      const isOrdered = unordered === null;
      const items = [];
      while (index < lines.length) {
        const current = lines[index] ?? "";
        const match = isOrdered ? ORDERED.exec(current) : UNORDERED.exec(current);
        if (match === null) break;
        items.push(parseInline(match[1] ?? ""));
        index += 1;
        while (index < lines.length && /^\s{2,}\S/.test(lines[index] ?? "")) {
          const tail = (lines[index] ?? "").trim();
          const last = items[items.length - 1];
          if (last === void 0) break;
          last.push({ type: "text", text: `
${tail}` });
          index += 1;
        }
      }
      blocks.push({ type: "list", ordered: isOrdered, items });
      continue;
    }
    paragraph.push(line);
    index += 1;
  }
  flushParagraph();
  return blocks;
}
function renderInline(tokens, keyPrefix) {
  const out = [];
  tokens.forEach((token, index) => {
    const key = `${keyPrefix}:${index}`;
    switch (token.type) {
      case "text": {
        const parts = token.text.split("\n");
        parts.forEach((part, partIndex) => {
          if (partIndex > 0) out.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}, `${key}:br:${partIndex}`));
          if (part !== "") out.push(part);
        });
        break;
      }
      case "code":
        out.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { className: "dtg-md-code", children: token.text }, key));
        break;
      case "strong":
        out.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: token.text }, key));
        break;
      case "em":
        out.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: token.text }, key));
        break;
      case "del":
        out.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("del", { children: token.text }, key));
        break;
      case "link":
        out.push(
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "dtg-md-link", href: token.href, target: "_blank", rel: "noreferrer noopener", children: token.text === "" ? token.href : token.text }, key)
        );
        break;
    }
  });
  return out;
}
function renderBlock(block, index) {
  const key = `b${index}`;
  switch (block.type) {
    case "heading": {
      const level = Math.min(6, Math.max(1, block.level));
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `dtg-md-heading dtg-md-h${level}`, role: "heading", "aria-level": level, children: renderInline(block.inlines, key) }, key);
    }
    case "paragraph":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dtg-md-p", children: renderInline(block.inlines, key) }, key);
    case "code":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { className: "dtg-md-pre", "data-lang": block.lang === "" ? void 0 : block.lang, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: block.code }) }, key);
    case "list": {
      const items = block.items.map((item, itemIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: renderInline(item, `${key}:i${itemIndex}`) }, `${key}:i${itemIndex}`));
      return block.ordered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { className: "dtg-md-list", children: items }, key) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "dtg-md-list", children: items }, key);
    }
    case "quote":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { className: "dtg-md-quote", children: renderInline(block.inlines, key) }, key);
    case "hr":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "dtg-md-hr" }, key);
  }
}
function Markdown({ source }) {
  const blocks = parseMarkdown(source);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dtg-md", children: blocks.map((block, index) => renderBlock(block, index)) });
}

// src/client/ui/BoardView.tsx
var import_react2 = require("react");

// src/client/ui/lane-activity.ts
var ACTIVITY_LABEL_KEY = {
  thinking: "laneActThinking",
  read: "laneActRead",
  readImage: "laneActRead",
  search: "laneActSearch",
  write: "laneActWrite",
  edit: "laneActEdit",
  commands: "laneActCommands",
  code: "laneActCode",
  webSearch: "laneActWebSearch",
  webFetch: "laneActWebFetch",
  subagents: "laneActSubagents",
  plan: "laneActPlan",
  questions: "laneActQuestions",
  tools: "laneActTools"
};
var ACTIVITY_FULL_KEY = {
  laneActThinking: "laneActThinkingFull",
  laneActRead: "laneActReadFull",
  laneActSearch: "laneActSearchFull",
  laneActWrite: "laneActWriteFull",
  laneActEdit: "laneActEditFull",
  laneActCommands: "laneActCommandsFull",
  laneActCode: "laneActCodeFull",
  laneActWebSearch: "laneActWebSearchFull",
  laneActWebFetch: "laneActWebFetchFull",
  laneActSubagents: "laneActSubagentsFull",
  laneActPlan: "laneActPlanFull",
  laneActQuestions: "laneActQuestionsFull",
  laneActTools: "laneActToolsFull",
  laneRunning: "laneWorking",
  laneProvisioning: "laneProvisioning"
};
function activityTooltip(activity) {
  if (activity.statusKey === null || activity.tooltipKey === null) return null;
  const full = ACTIVITY_FULL_KEY[activity.tooltipKey];
  return { fullKey: full ?? activity.tooltipKey, detail: activity.tooltipDetail };
}
var ACTIVITY_DETAIL_MAX = 160;
function activityFields(lane) {
  const descriptor = lane.activity;
  if (descriptor !== void 0 && descriptor !== null && typeof descriptor.kind === "string") {
    const key = ACTIVITY_LABEL_KEY[descriptor.kind];
    if (key !== void 0) {
      const detail = typeof descriptor.detail === "string" ? descriptor.detail : "";
      return {
        statusKey: key,
        tooltipKey: key,
        tooltipDetail: detail === "" ? null : detail.slice(0, ACTIVITY_DETAIL_MAX)
      };
    }
  }
  return { statusKey: null, tooltipKey: null, tooltipDetail: null };
}
var WORKING_STATUS_KEY = {
  running: "laneWorking",
  provisioning: "laneProvisioning"
};
function laneActivity(lane) {
  const openTurn = (lane.spans ?? []).some(isOpenTurn);
  const statusWorking = lane.status === void 0 ? void 0 : WORKING_STATUS_KEY[lane.status];
  const working = statusWorking !== void 0 ? true : lane.status !== void 0 ? false : openTurn;
  if (!working) {
    return { working: false, statusKey: null, reason: "none", tooltipKey: null, tooltipDetail: null };
  }
  const fields = activityFields(lane);
  if (fields.statusKey !== null) {
    return { working: true, ...fields, reason: "activity" };
  }
  const statusKey = statusWorking ?? "laneWorking";
  return { working: true, statusKey, reason: statusWorking === void 0 ? "open-turn" : "status", tooltipKey: statusKey, tooltipDetail: null };
}
function isOpenTurn(span) {
  if (span === null || typeof span !== "object") return false;
  if (span.kind !== "turn") return false;
  if ("open" in span && span.open === true) return true;
  return span.end === null;
}

// src/client/ui/lane-filter.ts
function filterTimelineLanes(data, hidden, allLanes = data.lanes, workingOnly = false) {
  const working = /* @__PURE__ */ new Map();
  const isWorking = (lane) => {
    const cached = working.get(lane.id);
    if (cached !== void 0) return cached;
    const value = laneActivity(lane).working;
    working.set(lane.id, value);
    return value;
  };
  const lanes = data.lanes.filter((lane) => {
    if (isPinnedLane(lane)) return true;
    if (hidden.has(lane.id)) return false;
    if (workingOnly && !isWorking(lane)) return false;
    return true;
  });
  if (lanes.length === data.lanes.length) return data;
  const visible = new Set(lanes.map((lane) => lane.id));
  const tasks = data.tasks.filter((task) => visible.has(task.laneId));
  const laneBySpeaker = /* @__PURE__ */ new Map();
  for (const candidate of allLanes) {
    laneBySpeaker.set(candidate.id, candidate.id);
    for (const key of speakerKeysOf(candidate)) laneBySpeaker.set(key, candidate.id);
  }
  const laneIdOf = (speakerId) => laneBySpeaker.get(speakerId) ?? null;
  const gone = /* @__PURE__ */ new Set();
  for (const lane of data.lanes) {
    if (!lanes.includes(lane)) gone.add(lane.id);
  }
  const dropFrom = hidden.size === 0 ? gone : /* @__PURE__ */ new Set([...hidden, ...gone]);
  return { ...data, lanes: lanes.map((lane) => dropHiddenPeerMessages(lane, dropFrom, laneIdOf)), tasks };
}
function isPinnedLane(lane) {
  return lane.role === "lead" || lane.id === "lead";
}
function dropHiddenPeerMessages(lane, hidden, laneIdOf) {
  if (hidden.size === 0 || lane.messages.length === 0) return lane;
  const messages = lane.messages.filter((message) => {
    for (const endpoint of [message.to, message.from]) {
      if (endpoint === void 0 || endpoint === null || endpoint.id === "") continue;
      const endpointLane = laneIdOf(endpoint.id);
      if (endpointLane !== null && hidden.has(endpointLane)) return false;
    }
    return true;
  });
  if (messages.length === lane.messages.length) return lane;
  return { ...lane, messages };
}
function speakerKeysOf(lane) {
  const keys = [lane.id];
  const navigation = lane.navigation;
  if (navigation !== void 0 && navigation !== null) {
    if (navigation.type === "session" && typeof navigation.value === "string") keys.push(navigation.value);
    else if (navigation.type === "address" && typeof navigation.value.sessionId === "string") keys.push(navigation.value.sessionId);
  }
  return keys;
}

// src/client/ui/overlay-position.ts
function fixedContainingBlock(element) {
  let el = element.parentElement;
  while (el !== null && el !== document.documentElement) {
    const cs = getComputedStyle(el);
    if (cs.transform !== "none" || cs.filter !== "none" || cs.perspective !== "none" || cs.willChange === "transform" || /paint|layout|strict|content|size/.test(cs.contain === "none" ? "" : cs.contain)) {
      return el;
    }
    el = el.parentElement;
  }
  return null;
}
function overlaySpace(element) {
  const viewport = {
    left: 0,
    right: typeof window === "undefined" ? 1024 : window.innerWidth,
    top: 0,
    bottom: typeof window === "undefined" ? 768 : window.innerHeight,
    width: typeof window === "undefined" ? 1024 : window.innerWidth
  };
  if (typeof document === "undefined") return { offsetX: 0, offsetY: 0, bounds: viewport };
  const cb = fixedContainingBlock(element);
  if (cb === null) return { offsetX: 0, offsetY: 0, bounds: viewport };
  const r = cb.getBoundingClientRect();
  return {
    offsetX: r.left,
    offsetY: r.top,
    bounds: { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width }
  };
}

// src/client/api.ts
function routeUrl(method, options) {
  const path = `${ROUTE_PREFIX}/${method}`;
  if (options?.routeBase !== void 0) return options.routeBase(path);
  return resolveHostRoute(path);
}
var ApiHttpError = class extends Error {
  constructor(status, message) {
    super(message);
    __publicField(this, "status");
    this.name = "ApiHttpError";
    this.status = status;
  }
};
async function postJson(method, body, options) {
  const res = await fetch(routeUrl(method, options), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    ...options?.signal === void 0 ? {} : { signal: options.signal }
  });
  const text = await res.text();
  let envelope;
  try {
    envelope = JSON.parse(text);
  } catch {
    envelope = void 0;
  }
  if (envelope === void 0) {
    throw new ApiHttpError(res.status, `HTTP ${res.status}: ${text.slice(0, 200)}`);
  }
  if (!envelope.ok) throw new Error(`${envelope.error.code}: ${envelope.error.message}`);
  return envelope.value;
}
async function fetchTimeline(sessionId, options) {
  return postJson("timeline", { sessionId, apiVersion: API_VERSION }, options);
}

// src/client/ui/GanttChart.tsx
var import_react = require("react");

// src/client/ui/gap-fold.ts
var HOUR_MS = 60 * 60 * 1e3;
var MINUTE_MS = 60 * 1e3;
var GAP_FOLD_WIDTHS = { A: 48, B: 20 };
var DEFAULT_GAP_PREFERENCES = Object.freeze({
  rule: "all",
  scheme: "A"
});
var GAP_PREFERENCES_STORAGE_KEY = "dsh-task-gantt.gap-fold.v1";
function finite(value) {
  return typeof value === "number" && Number.isFinite(value);
}
function normalizeWindow(window2) {
  if (window2 === null || window2 === void 0 || typeof window2 !== "object") return null;
  const start = finite(window2.start) ? window2.start : 0;
  const end = finite(window2.end) ? window2.end : start;
  if (end <= start) return null;
  return { start, end, live: window2.live === true };
}
function expandedSet(ids) {
  if (ids === void 0 || ids === null) return /* @__PURE__ */ new Set();
  if (typeof ids.has === "function") {
    return ids;
  }
  return new Set(ids);
}
function normalizeGapRule(value) {
  if (value === "all") return "all";
  const n = typeof value === "number" ? value : typeof value === "string" && value.trim() !== "" ? Number(value) : Number.NaN;
  return n === 2 || n === 4 || n === 8 ? n : "all";
}
function normalizeGapScheme(value) {
  return value === "B" || value === "b" ? "B" : "A";
}
function normalizeGapPreferences(value) {
  const record = value !== null && typeof value === "object" ? value : {};
  return {
    rule: normalizeGapRule(record.rule),
    scheme: normalizeGapScheme(record.scheme)
  };
}
function gapRuleThresholdMs(rule) {
  const normalized = normalizeGapRule(rule);
  return normalized === "all" ? 0 : normalized * HOUR_MS;
}
function resolveStorage(storage) {
  if (storage !== void 0) return storage;
  try {
    if (typeof localStorage !== "undefined") return localStorage;
  } catch {
  }
  return null;
}
function loadGapPreferences(storage) {
  const store = resolveStorage(storage);
  if (store === null) return { ...DEFAULT_GAP_PREFERENCES };
  try {
    const raw = store.getItem(GAP_PREFERENCES_STORAGE_KEY);
    if (raw === null || raw === "") return { ...DEFAULT_GAP_PREFERENCES };
    return normalizeGapPreferences(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_GAP_PREFERENCES };
  }
}
function saveGapPreferences(preferences, storage) {
  const store = resolveStorage(storage);
  if (store === null) return false;
  try {
    store.setItem(GAP_PREFERENCES_STORAGE_KEY, JSON.stringify(normalizeGapPreferences(preferences)));
    return true;
  } catch {
    return false;
  }
}
function intervalList(source) {
  if (source === null || source === void 0 || typeof source !== "object") return { lanes: [], tasks: [] };
  return {
    lanes: Array.isArray(source.lanes) ? source.lanes : [],
    tasks: Array.isArray(source.tasks) ? source.tasks : []
  };
}
function activityCoverage(source, window2, options) {
  const w = normalizeWindow(window2);
  if (w === null) return [];
  const { lanes, tasks } = intervalList(source);
  const now = finite(options?.now) ? options.now : w.end;
  const intervals = [];
  const addInterval = (start, end) => {
    if (!finite(start) || !finite(end)) return;
    const rawEnd = Math.max(start, end);
    if (rawEnd < w.start || start > w.end) return;
    const s = Math.max(start, w.start);
    const e = Math.min(rawEnd, w.end);
    if (e >= s) intervals.push({ start: s, end: e });
  };
  const addPoint = (time) => {
    if (!finite(time) || time < w.start || time > w.end) return;
    intervals.push({ start: time, end: time });
  };
  for (const lane of lanes) {
    if (lane === null || typeof lane !== "object") continue;
    for (const span of Array.isArray(lane.spans) ? lane.spans : []) {
      if (span === null || typeof span !== "object" || !finite(span.start)) continue;
      const start = span.start;
      const rawEnd = span.end === null || span.end === void 0 ? Math.min(Math.max(now, start), w.end) : Math.max(start, span.end);
      addInterval(start, rawEnd);
    }
    for (const message of Array.isArray(lane.messages) ? lane.messages : []) {
      if (message === null || typeof message !== "object") continue;
      addPoint(message.time);
    }
    for (const task of Array.isArray(lane.tasks) ? lane.tasks : []) {
      if (task === null || typeof task !== "object") continue;
      for (const event of Array.isArray(task.history) ? task.history : []) {
        if (event !== null && typeof event === "object") addPoint(event.time);
      }
    }
  }
  for (const task of tasks) {
    if (task === null || typeof task !== "object") continue;
    for (const event of Array.isArray(task.history) ? task.history : []) {
      if (event !== null && typeof event === "object") addPoint(event.time);
    }
  }
  intervals.sort((a, b) => a.start - b.start || a.end - b.end);
  const merged = [];
  for (const interval of intervals) {
    const last = merged[merged.length - 1];
    if (last === void 0 || interval.start > last.end) {
      merged.push({ start: interval.start, end: interval.end });
    } else if (interval.end > last.end) {
      last.end = interval.end;
    }
  }
  return merged;
}
function detectGaps(source, window2, options) {
  const w = normalizeWindow(window2);
  if (w === null) return [];
  const coverage = activityCoverage(source, window2, options);
  if (coverage.length === 0) return [];
  const live = options?.live === true || options?.live === void 0 && w.live;
  const gaps = [];
  const push = (start, end, trailing) => {
    if (!(end > start)) return;
    gaps.push({
      id: `gap:${start}`,
      start,
      end,
      durationMs: end - start,
      trailing,
      toNow: trailing && live
    });
  };
  for (let index = 1; index < coverage.length; index += 1) {
    const previous = coverage[index - 1];
    const next = coverage[index];
    if (previous !== void 0 && next !== void 0 && next.start > previous.end) {
      push(previous.end, next.start, false);
    }
  }
  const last = coverage[coverage.length - 1];
  if (last !== void 0 && last.end < w.end) push(last.end, w.end, true);
  return gaps;
}
function planGapFolds(source, window2, options) {
  const rule = normalizeGapRule(options.rule);
  const scheme = normalizeGapScheme(options.scheme);
  const foldWidth = GAP_FOLD_WIDTHS[scheme];
  const expanded = expandedSet(options.expandedIds);
  const minMs = gapRuleThresholdMs(rule);
  const records = detectGaps(source, window2, { now: options.now, live: options.live }).filter((gap) => gap.durationMs >= minMs).map((gap) => ({ ...gap, folded: !expanded.has(gap.id) }));
  const folded = records.filter((gap) => gap.folded);
  const foldedMs = folded.reduce((sum, gap) => sum + gap.durationMs, 0);
  const totalRecordMs = records.reduce((sum, gap) => sum + gap.durationMs, 0);
  return {
    rule,
    scheme,
    foldWidth,
    records,
    folded,
    foldedCount: folded.length,
    foldedMs,
    totalRecordMs
  };
}
function buildGapTimeMap(plan, window2, msPerPx) {
  const scale = finite(msPerPx) && msPerPx > 0 ? msPerPx : 1e3;
  const w = normalizeWindow(window2);
  const start = w?.start ?? 0;
  const end = w?.end ?? start;
  const segments = [];
  let x = 0;
  let cursor = start;
  if (w !== null) {
    const folded = [...plan.folded].sort((a, b) => a.start - b.start);
    for (const gap of folded) {
      const s = Math.max(gap.start, start);
      const e = Math.min(gap.end, end);
      if (!(e > s)) continue;
      if (s > cursor) {
        const width = (s - cursor) / scale;
        segments.push({ start: cursor, end: s, x, width, folded: false, gapId: null });
        x += width;
      }
      segments.push({ start: s, end: e, x, width: plan.foldWidth, folded: true, gapId: gap.id });
      x += plan.foldWidth;
      cursor = e;
    }
    if (cursor < end) {
      const width = (end - cursor) / scale;
      segments.push({ start: cursor, end, x, width, folded: false, gapId: null });
      x += width;
    }
    if (segments.length === 0) {
      const width = (end - start) / scale;
      segments.push({ start, end, x: 0, width, folded: false, gapId: null });
      x = width;
    }
  }
  const dataWidth = x;
  const xOf = (time) => {
    if (!finite(time) || time <= start) return 0;
    if (time >= end) return dataWidth + (time - end) / scale;
    for (const segment of segments) {
      if (time < segment.start || time > segment.end) continue;
      if (segment.folded) {
        const span = segment.end - segment.start;
        return segment.x + (span > 0 ? (time - segment.start) / span * segment.width : 0);
      }
      return segment.x + (time - segment.start) / scale;
    }
    return dataWidth;
  };
  const timeAtX = (x2) => {
    if (!finite(x2) || x2 <= 0) return start;
    if (x2 >= dataWidth) return end + (x2 - dataWidth) * scale;
    for (const segment of segments) {
      if (x2 < segment.x || x2 > segment.x + segment.width) continue;
      if (segment.folded) {
        return segment.width > 0 ? segment.start + (x2 - segment.x) / segment.width * (segment.end - segment.start) : segment.end;
      }
      return segment.start + (x2 - segment.x) * scale;
    }
    return end;
  };
  return { segments, dataWidth, xOf, timeAtX };
}
function minutesOf(ms) {
  return Math.max(1, Math.round((finite(ms) ? ms : 0) / MINUTE_MS));
}
function formatGapDuration(ms, locale2 = "zh") {
  if (!finite(ms) || ms < MINUTE_MS) {
    return locale2 === "zh" ? "\u4E0D\u8DB3 1 \u5206\u949F" : "less than 1 minute";
  }
  const total = minutesOf(ms);
  const days = Math.floor(total / 1440);
  const hours = Math.floor(total % 1440 / 60);
  const minutes = total % 60;
  const parts = [];
  if (locale2 === "zh") {
    if (days > 0) parts.push(`${days} \u5929`);
    if (hours > 0) parts.push(`${hours} \u5C0F\u65F6`);
    if (minutes > 0) parts.push(`${minutes} \u5206\u949F`);
    return parts.length > 0 ? parts.join(" ") : "\u4E0D\u8DB3 1 \u5206\u949F";
  }
  const plural = (n, unit) => `${n} ${unit}${n === 1 ? "" : "s"}`;
  if (days > 0) parts.push(plural(days, "day"));
  if (hours > 0) parts.push(plural(hours, "hour"));
  if (minutes > 0) parts.push(plural(minutes, "minute"));
  return parts.length > 0 ? parts.join(" ") : "less than 1 minute";
}
function formatGapCompact(ms, locale2 = "zh") {
  if (!finite(ms) || ms < MINUTE_MS) return locale2 === "zh" ? "<1\u5206" : "<1m";
  const total = minutesOf(ms);
  const days = Math.floor(total / 1440);
  const hours = Math.floor(total % 1440 / 60);
  const minutes = total % 60;
  const trim = (n) => String(Math.round(n * 10) / 10).replace(/\.0$/, "");
  if (locale2 === "zh") {
    if (days > 0) return hours > 0 ? `${days}\u5929${hours}\u65F6` : `${days}\u5929`;
    if (hours > 0) return minutes > 0 ? `${trim(hours + minutes / 60)}\u65F6` : `${hours}\u65F6`;
    return `${minutes}\u5206`;
  }
  if (days > 0) return hours > 0 ? `${days}d${hours}h` : `${days}d`;
  if (hours > 0) return minutes > 0 ? `${trim(hours + minutes / 60)}h` : `${hours}h`;
  return `${minutes}m`;
}

// src/client/ui/task-times.ts
function claimStart(history) {
  for (const event of history) {
    if (event === null || typeof event !== "object") continue;
    if (event.action !== "claimed" && event.action !== "reopened") continue;
    if (Number.isFinite(event.time)) return event.time;
  }
  return null;
}
function taskRunTimes(task, now) {
  const history = task.history ?? [];
  const first = (action) => {
    for (const event of history) {
      if (event !== null && typeof event === "object" && event.action === action && Number.isFinite(event.time)) {
        return event.time;
      }
    }
    return null;
  };
  const firstTime = history.find(
    (event) => event !== null && typeof event === "object" && Number.isFinite(event.time)
  )?.time;
  const created = first("created") ?? firstTime ?? now;
  const finished = task.status === "completed" || task.status === "deleted";
  let ended = null;
  if (finished) {
    for (let i = history.length - 1; i >= 0; i -= 1) {
      const event = history[i];
      if (event !== null && typeof event === "object" && event.action === "completed" && Number.isFinite(event.time)) {
        ended = event.time;
        break;
      }
    }
  }
  const claimed = claimStart(history);
  const startedIsFallback = claimed === null;
  const started = claimed ?? created;
  const durationMs = Math.max(0, (ended ?? Math.max(now, started)) - started);
  return { created, started, ended, durationMs, startedIsFallback };
}

// src/client/ui/labels.ts
var zh2 = {
  zoomIn: "\u653E\u5927",
  zoomOut: "\u7F29\u5C0F",
  zoomReset: "\u9002\u5E94\u7A97\u53E3",
  zoomHint: "Ctrl/\u2318 + \u6EDA\u8F6E\u7F29\u653E\uFF0CShift + \u6EDA\u8F6E\u6A2A\u5411\u6EDA\u52A8",
  refresh: "\u5237\u65B0",
  nowLabel: "\u73B0\u5728",
  liveTaskHint: "\u65E0\u5386\u53F2\u8BB0\u5F55\uFF1A\u53EA\u663E\u793A\u5F53\u524D\u72B6\u6001\uFF0C\u4E0D\u662F\u5386\u53F2\u533A\u95F4",
  detailsTitle: "\u4EFB\u52A1\u8BE6\u60C5",
  close: "\u5173\u95ED",
  expandDetails: "\u67E5\u770B\u5B8C\u6574\u8BE6\u60C5",
  rawText: "\u539F\u6587",
  renderedText: "\u6E32\u67D3",
  rawToggleHint: "\u5728 Markdown \u6E32\u67D3\u4E0E\u539F\u6587\u672C\u4E4B\u95F4\u5207\u6362",
  historyLabel: "\u72B6\u6001\u8FC1\u79FB",
  noHistory: "\u65E0\u5386\u53F2\u8BB0\u5F55\uFF08\u5B9E\u65F6\u6001\uFF0C\u65E5\u5FD7\u91CC\u6CA1\u6709\u53EF\u7528\u7684\u65F6\u95F4\u951A\u70B9\uFF09",
  taskCreatedAt: "\u521B\u5EFA",
  messageSentTo: "\u53D1\u51FA \u2192",
  messageDispatchedTo: "\u6D3E\u53D1\u7ED9",
  messageDispatchedFrom: "\u63A5\u6536\u81EA",
  messageDispatchedHint: "\u5B50\u4EE3\u7406\u6D3E\u53D1\uFF08\u7531\u7236\u5B50\u4F1A\u8BDD\u5173\u7CFB\u63A8\u65AD\uFF0C\u975E\u65E5\u5FD7\u6D88\u606F\uFF09",
  messageDispatchedPreview: "\u6D3E\u53D1\u8BF4\u660E",
  waitStillBlocking: "\u4ECD\u5728\u7B49\u5F85",
  waitSeconds: "{count} \u79D2",
  waitOutcomeOpen: "\u4ECD\u5728\u7B49\u5F85\uFF08\u5C1A\u65E0\u7ED3\u679C\uFF09",
  waitOutcomeTimedOut: "\u7B49\u6EE1\u8D85\u65F6\uFF0C\u6CA1\u4EBA\u6765",
  waitOutcomeWoken: "\u7B49\u5230\u6709\u4EBA\u6765\u4E86",
  waitOutcomeUnknown: "\u7ED3\u679C\u4E0D\u53EF\u8BFB\uFF08\u4E2D\u6027\u663E\u793A\uFF09",
  waitAria: "\u7B49\u5F85\uFF1A{from} \u8D77\uFF0C{duration}\uFF0C{outcome}",
  waitAriaOpen: "\u7B49\u5F85\uFF1A{from} \u8D77\uFF0C{outcome}",
  waitLegend: "\u7B49\u5F85\u5F00\u59CB/\u7ED3\u675F",
  waitLegendHint: "\u659C\u7EB9\u6761 = agent \u5728\u7B49\u522B\u4EBA\uFF08\u4E0D\u662F\u5728\u5DE5\u4F5C\uFF09\uFF1B\u5DE6\u7AEF\u5B9E\u5FC3\u523B\u5EA6 = \u5F00\u59CB\uFF1B\u53F3\u7AEF\u5B9E\u5FC3 = \u6709\u4EBA\u6765\u4E86\uFF0C\u6761\u5F62\u523B\u5EA6 = \u7B49\u6EE1\u8D85\u65F6\uFF0C\u65E0\u523B\u5EA6+\u6E10\u9690 = \u4ECD\u5728\u7B49\u5F85",
  rangeLabel: "\u65F6\u95F4\u6BB5",
  rangeAll: "\u5168\u90E8",
  rangeHint: "\u53EA\u770B\u6700\u8FD1\u4E00\u6BB5\u65F6\u95F4\u5185\u7684\u5185\u5BB9",
  followLabel: "\u8DDF\u968F\u65F6\u95F4\u7EBF",
  laneFilterLabel: "\u7B5B\u9009 teammate",
  laneFilterPinned: "\u56FA\u5B9A\u663E\u793A",
  laneActThinking: "\u5206\u6790\u4E2D",
  laneActThinkingFull: "\u6B63\u5728\u5206\u6790\u8BF7\u6C42",
  laneActReadFull: "\u6B63\u5728\u8BFB\u53D6\u5185\u5BB9",
  laneActSearchFull: "\u6B63\u5728\u641C\u7D22",
  laneActWriteFull: "\u6B63\u5728\u5199\u6587\u4EF6",
  laneActEditFull: "\u6B63\u5728\u7F16\u8F91\u6587\u4EF6",
  laneActCommandsFull: "\u6B63\u5728\u8FD0\u884C\u547D\u4EE4",
  laneActCodeFull: "\u6B63\u5728\u5199\u4EE3\u7801",
  laneActWebSearchFull: "\u6B63\u5728\u8054\u7F51\u641C\u7D22",
  laneActWebFetchFull: "\u6B63\u5728\u6293\u53D6\u7F51\u9875",
  laneActSubagentsFull: "\u6B63\u5728\u8C03\u5EA6\u5B50\u4EE3\u7406",
  laneActPlanFull: "\u6B63\u5728\u89C4\u5212",
  laneActQuestionsFull: "\u6B63\u5728\u5411\u4F60\u63D0\u95EE",
  laneActToolsFull: "\u6B63\u5728\u8C03\u7528\u5DE5\u5177",
  laneActRead: "\u8BFB\u53D6\u4E2D",
  laneActSearch: "\u641C\u7D22\u4E2D",
  laneActWrite: "\u5199\u6587\u4EF6",
  laneActEdit: "\u7F16\u8F91\u4E2D",
  laneActCommands: "\u8FD0\u884C\u547D\u4EE4",
  laneActCode: "\u4EE3\u7801",
  laneActWebSearch: "\u8054\u7F51\u641C\u7D22",
  laneActWebFetch: "\u6293\u53D6\u7F51\u9875",
  laneActSubagents: "\u5B50\u4EE3\u7406",
  laneActPlan: "\u89C4\u5212\u4E2D",
  laneActQuestions: "\u63D0\u95EE\u4E2D",
  laneActTools: "\u8C03\u7528\u5DE5\u5177",
  questionRoute: "\u5411\u4EBA\u7C7B\u63D0\u95EE",
  questionAria: "{time}\uFF0C{lane} {status}\uFF1A\u5411\u4EBA\u7C7B\u63D0\u95EE",
  questionStatusWaiting: "\u7B49\u5F85\u56DE\u590D",
  questionStatusAnswered: "\u5DF2\u56DE\u7B54",
  questionStatusFailed: "\u63D0\u95EE\u5931\u8D25",
  questionAnswerLabel: "\u7B54\u6848",
  questionCustomLabel: "\u81EA\u7531\u8F93\u5165",
  questionNoSelectionRecorded: "\u7ED3\u679C\u4E2D\u672A\u8BB0\u5F55\u9009\u9879\u9009\u62E9",
  questionUnparsed: "\u7ED3\u679C\u65E0\u6CD5\u89E3\u6790\uFF0C\u4EE5\u4E0B\u4E3A\u539F\u6587",
  questionRawLabel: "\u539F\u59CB\u7ED3\u679C",
  questionFailedHint: "\u8C03\u7528\u88AB\u62D2\u7EDD\uFF0C\u95EE\u9898\u6CA1\u6709\u5230\u8FBE\u4EBA\u7C7B",
  laneFilterWorking: "\u53EA\u770B\u5DE5\u4F5C\u4E2D",
  laneFilterWorkingActive: "\u5DE5\u4F5C\u4E2D",
  laneFilterHint: "\u53EA\u663E\u793A\u52FE\u9009\u7684 teammate\uFF1Blead \u56FA\u5B9A\u663E\u793A\uFF0C\u4E0D\u80FD\u9690\u85CF",
  followHint: "\u6253\u5F00\u65F6\u89C6\u56FE\u81EA\u52A8\u8DDF\u7740 NOW \u5F80\u540E\u63A8\uFF1B\u5173\u95ED\u540E\u4E0D\u518D\u81EA\u52A8\u6EDA\u52A8",
  messageDetailTitle: "\u6D88\u606F\u8BE6\u60C5",
  messageSentMark: "\u53D1\u51FA",
  messageReceivedMark: "\u6536\u5230",
  messageWhenLabel: "\u65F6\u95F4",
  messageKindLabel: "\u7C7B\u578B",
  messageLaneLabel: "\u6240\u5728\u6CF3\u9053",
  messageNoBody: "\u65E0\u6B63\u6587",
  messageRecipientUnrecorded: "\uFF08\u672A\u8BB0\u5F55\u6536\u4EF6\u4EBA\uFF09",
  messageTruncated: "\u6B63\u6587\u5DF2\u8FBE {max} \u5B57\u7B26\u4E0A\u9650\uFF0C\u5BBF\u4E3B\u53EF\u80FD\u5DF2\u622A\u65AD\uFF08\u6B64\u5904\u4E0D\u5047\u88C5\u5B8C\u6574\uFF09",
  messageReceivedFrom: "\u6536\u5230 \u2190",
  messagePeerUnknown: "\u5BF9\u7AEF\u4E0D\u5728\u672C\u770B\u677F\uFF08\u4E2D\u6027\u8272\uFF09",
  messageLegendSent: "\u53D1\u51FA",
  messageLegendReceived: "\u6536\u5230",
  taskFinishedAt: "\u5B8C\u6210",
  taskStartedAt: "\u5F00\u59CB",
  taskEndedAt: "\u7ED3\u675F",
  taskNotEnded: "\u8FDB\u884C\u4E2D\uFF08\u5C1A\u672A\u7ED3\u675F\uFF09",
  laneWorking: "\u8FD0\u884C\u4E2D",
  laneProvisioning: "\u542F\u52A8\u4E2D",
  taskStartedFromCreated: "\u5F00\u59CB\u65F6\u95F4\u6309\u521B\u5EFA\u8BA1\uFF08\u4ECE\u672A\u8BA4\u9886\uFF09",
  taskLastTransitionAt: "\u6700\u540E\u8FC1\u79FB",
  taskDuration: "\u65F6\u957F",
  taskDurationUnknown: "\u65F6\u957F\u672A\u77E5\uFF08\u5B9E\u65F6\uFF09",
  taskDurationLine: "{from} \u2192 {to}\uFF08{duration}\uFF09",
  taskDurationLineUnknown: "\u65F6\u957F\u672A\u77E5\uFF08\u5B9E\u65F6\uFF09",
  revisionLabel: "\u7248\u672C",
  statusLabel: "\u72B6\u6001",
  laneLabel: "\u6CF3\u9053",
  failureLabel: "\u56E2\u961F\u6545\u969C",
  notesLabel: "\u63D0\u793A",
  activityLabel: "\u6D3B\u52A8",
  tasksLabel: "\u4EFB\u52A1",
  durationLabel: "\u65F6\u957F",
  blockedByNone: "\u65E0",
  chartAria: "\u4EFB\u52A1\u7518\u7279\u56FE\uFF1A{lanes} \u6761\u6CF3\u9053\u3001{tasks} \u4E2A\u4EFB\u52A1\uFF0C\u65F6\u95F4\u4ECE {from} \u5230 {to}",
  laneAria: "{name}\uFF0C\u72B6\u6001{status}\uFF0C{tasks} \u4E2A\u4EFB\u52A1\uFF0C{spans} \u6BB5\u6D3B\u52A8",
  taskAria: "\u4EFB\u52A1\u300C{subject}\u300D\uFF0C\u72B6\u6001{status}\uFF0C{anchor}",
  taskAriaLive: "\u5B9E\u65F6\u6001\uFF08\u65E0\u5386\u53F2\u8BB0\u5F55\uFF09",
  taskAriaHistory: "\u5386\u53F2\u533A\u95F4\uFF0C\u4ECE {from} \u8D77",
  spanOpen: "\u8FDB\u884C\u4E2D",
  turnLegend: "turn \u533A\u95F4",
  stepLegend: "step \u533A\u95F4",
  taskLegend: "\u4EFB\u52A1\u5361",
  sessionLog: "\u4F1A\u8BDD\u65E5\u5FD7",
  rangeAllTimes: "\u5168\u90E8\u65F6\u6BB5",
  followShort: "\u8DDF\u968F",
  legendButton: "\u56FE\u4F8B",
  legendHint: "\u67E5\u770B\u56FE\u4E2D\u7684\u7F16\u7801\uFF1Aturn / step / \u4EFB\u52A1\u6761 / \u8BA4\u9886 / \u6D88\u606F / \u7B49\u5F85 / \u72B6\u6001",
  jumpToNow: "\u56DE\u5230\u73B0\u5728",
  claimLabel: "\u8BA4\u9886",
  claimLegend: "\u8BA4\u9886\uFF08\u5F00\u59CB\u6267\u884C\uFF09",
  liveLegend: "\u5B9E\u65F6\uFF08\u65E0\u5386\u53F2\uFF09",
  notPlaced: "{count} \u4E2A\u4EFB\u52A1\u7684\u6CF3\u9053\u4E0D\u5728\u540D\u5355\u4E2D\uFF0C\u672A\u7ED8\u5236",
  noLanes: "\u6CA1\u6709\u53EF\u7ED8\u5236\u7684\u6CF3\u9053",
  zoomLevel: "{seconds} \u79D2/\u50CF\u7D20",
  fitPending: "\u6B63\u5728\u6D4B\u91CF\u5BBD\u5EA6\u2026",
  histCreated: "\u521B\u5EFA",
  histClaimed: "\u8BA4\u9886",
  histCompleted: "\u5B8C\u6210",
  histReopened: "\u91CD\u5F00",
  histUpdated: "\u66F4\u65B0",
  histObserved: "\u9996\u6B21\u89C2\u6D4B",
  scopesNone: "\u65E0",
  historySource: "\u65F6\u95F4\u6765\u81EA\u4F1A\u8BDD\u65E5\u5FD7",
  spinner: "\u8BFB\u53D6\u4E2D",
  endedLabel: "\u7ED3\u675F",
  frozenHint: "\u56E2\u961F\u5DF2\u5168\u90E8\u505C\u6B62\uFF1A\u65F6\u95F4\u8F74\u51BB\u7ED3\u5728\u6700\u540E\u4E00\u4E2A\u4E8B\u4EF6\uFF0C\u4E0D\u518D\u5411\u524D\u63A8\u8FDB",
  messageCountLabel: "{count} \u6761\u6D88\u606F",
  countsFullLabel: "{tasks} \u4E2A\u4EFB\u52A1 \xB7 {messages} \u6761\u6D88\u606F",
  messageLegendYou: "\u6211\u53D1\u8D77\uFF08\u6316\u7A7A+\u53CC\u8272\u73AF\uFF09",
  messageLegendTeammate: "teammate \u6D88\u606F\uFF08\u5B9E\u5FC3\uFF09",
  messageLegendHint: "\u6807\u8BB0\u989C\u8272 = \u5BF9\u7AEF\u7684\u6CF3\u9053\u8272\uFF08A \u7684\u6CF3\u9053\u91CC A\u2192B \u7528 B \u7684\u989C\u8272\uFF09\xB7 \u2197=\u53D1\u51FA \xB7 \u2199=\u6536\u5230 \xB7 \u5BF9\u7AEF\u662F\u4EBA\u65F6\u7528\u56FA\u5B9A\u7684\u53CC\u8272\u73AF\uFF1B\u7A7A\u9699\u5904 +N \u8868\u793A\u7701\u7565\u4E86 N \u6761\uFF0C\u4F4D\u7F6E\u4E0D\u52A8",
  messageOmitted: "\u6B64\u5904\u53E6\u6709 {count} \u6761\u672A\u7ED8\u5236",
  messageDropped: "{shown}/{total} \u6761\u6D88\u606F\u5DF2\u7ED8\u5236\uFF08\u5F53\u524D\u65F6\u95F4\u6BB5\u5185\uFF09",
  messageDroppedHint: "\u6309\u50CF\u7D20\u95F4\u8DDD\u62BD\u7A00\uFF1B\u6BCF\u4E2A\u6807\u8BB0\u4ECD\u662F\u5B83\u81EA\u5DF1\u7684\u771F\u5B9E\u65F6\u95F4\uFF0C\u672A\u7ED8\u5236\u7684\u53EA\u88AB\u7701\u7565\u3001\u672A\u88AB\u632A\u52A8",
  messageAria: "{time}\uFF0C{route}\uFF0C{preview}",
  messagePopoverPreview: "\u6D88\u606F\u5185\u5BB9",
  gapMenuTitle: "\u7A7A\u767D\u8BB0\u5F55",
  gapRecordsHint: "\u7A7A\u767D\u8BB0\u5F55\u4E0E\u88C1\u526A\u8BBE\u7F6E",
  gapRuleLabel: "\u6298\u53E0\u89C4\u5219",
  gapRuleAll: "\u5168\u90E8\u7A7A\u767D\uFF08\u9ED8\u8BA4\uFF09",
  gapRuleHours: "\u4EC5 \u2265 {hours} \u5C0F\u65F6",
  gapSchemeLabel: "\u65AD\u70B9\u6837\u5F0F",
  gapSchemeA: "A \xB7 \u5185\u8054\u65AD\u70B9",
  gapSchemeB: "B \xB7 \u7EC6\u65AD\u70B9 + \u8BB0\u5F55\u6761",
  gapCopy: "\u6B64\u5904\u7EA6 {duration}\u65E0\u8FD0\u884C{suffix}",
  gapCopyUnderMinute: "\u6B64\u5904\u7EA6\u4E0D\u8DB3 1 \u5206\u949F\u65E0\u8FD0\u884C{suffix}",
  gapSuffixNow: " \xB7 \u81F3\u73B0\u5728",
  gapSuffixEnd: " \xB7 \u81F3\u7ED3\u675F",
  gapNow: "\u73B0\u5728",
  gapEnd: "\u7ED3\u675F",
  gapExpand: "\u5C55\u5F00",
  gapCollapse: "\u6536\u8D77",
  gapEmpty: "\u5F53\u524D\u89C4\u5219\u4E0B\u6CA1\u6709\u53EF\u6298\u53E0\u7684\u7A7A\u767D\u533A\u95F4\u3002",
  gapTotal: "{count} \u6BB5 \xB7 \u5171\u7EA6 {duration}",
  gapSettingsHint: "\u9ED8\u8BA4\u6298\u53E0\u6240\u6709\u201C\u6574\u4F53\u505C\u6B62 \u2192 \u4E0B\u6B21\u5F00\u59CB\u201D\u7684\u7A7A\u767D\uFF1B\u5F00\u5934\u4E0D\u6298\u53E0\uFF0C\u5C3E\u90E8\u7A7A\u767D\u6298\u53E0\u5E76\u6807\u6CE8\u201C\u81F3\u73B0\u5728\u201D\u3002",
  gapAriaFold: "\u6298\u53E0\u7684\u7A7A\u767D\u7F3A\u53E3\uFF1A{summary}\u3002{range}\u3002\u70B9\u51FB\u5C55\u5F00\u771F\u5B9E\u65F6\u957F\u3002",
  gapAriaOpen: "\u5DF2\u5C55\u5F00\u7684\u7A7A\u767D\u7F3A\u53E3\uFF1A{summary}\u3002{range}\u3002\u70B9\u51FB\u6536\u8D77\u3002",
  gapPeekTitle: "\u7A7A\u767D\u7F3A\u53E3",
  gapPeekFolded: "\u5DF2\u6298\u53E0",
  gapPeekExpanded: "\u5DF2\u5C55\u5F00",
  gapLeave: "\u79BB\u5F00",
  gapResume: "\u6062\u590D",
  gapLastActivity: "\u6700\u540E\u6D3B\u52A8",
  gapDurationLabel: "\u65F6\u957F",
  gapActionLabel: "\u64CD\u4F5C",
  gapClickExpand: "\u70B9\u51FB\u5C55\u5F00",
  gapClickCollapse: "\u70B9\u51FB\u6536\u8D77",
  gapOpenHint: "\u5F53\u524D\u5DF2\u6309\u771F\u5B9E\u6BD4\u4F8B\u5C55\u5F00\u3002\u70B9\u51FB\u201C\u6536\u8D77\u201D\u6062\u590D\u6298\u53E0\u663E\u793A\u3002",
  gapFoldHintA: "\u70B9\u51FB\u65AD\u70B9\u5C55\u5F00\u771F\u5B9E\u65F6\u957F\uFF1B\u5DE5\u5177\u680F\u201C\u7A7A\u767D\u8BB0\u5F55\u201D\u53EF\u67E5\u770B\u5168\u90E8\u3002",
  gapFoldHintB: "\u70B9\u51FB\u65AD\u70B9\u6216\u8BB0\u5F55\u6761\u4E2D\u7684\u201C\u5C55\u5F00\u201D\uFF0C\u6062\u590D\u771F\u5B9E\u65F6\u957F\u3002",
  gapStripNote: "\u7A7A\u767D\u8BB0\u5F55\u56FA\u5B9A\u663E\u793A\u5728\u5DE5\u5177\u680F\u4E0B\u65B9\u3002",
  gapLegend: "\u6298\u53E0\u7A7A\u767D",
  gapLegendHint: "\u659C\u7EB9\u65AD\u70B9\u5E26 = \u88AB\u6298\u53E0\u7684\u65E0\u8FD0\u884C\u7A7A\u767D\uFF1B\u5DE6\u53F3\u865A\u7EBF\u662F\u771F\u5B9E\u8D77\u6B62\u8FB9\u754C\uFF0C\u70B9\u51FB\u53EF\u5C55\u5F00\u3002",
  leadLabel: "Lead"
};
var en2 = {
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  zoomReset: "Fit window",
  zoomHint: "Ctrl/Cmd + wheel to zoom, Shift + wheel to scroll sideways",
  refresh: "Refresh",
  nowLabel: "now",
  liveTaskHint: "No history: current state only, not a measured interval",
  detailsTitle: "Task details",
  close: "Close",
  expandDetails: "Open full details",
  rawText: "Raw",
  renderedText: "Rendered",
  rawToggleHint: "Toggle between rendered Markdown and the raw text",
  historyLabel: "Transitions",
  noHistory: "No history (live state \u2014 the log carried no usable time anchor)",
  taskCreatedAt: "created",
  messageSentTo: "sent to",
  messageDispatchedTo: "dispatched to",
  messageDispatchedFrom: "dispatched from",
  messageDispatchedHint: "subagent dispatch (inferred from the parent/child session link, not a journal message)",
  messageDispatchedPreview: "dispatch brief",
  waitStillBlocking: "still blocking",
  waitSeconds: "{count}s",
  waitOutcomeOpen: "still blocking (no result yet)",
  waitOutcomeTimedOut: "timed out, nobody came",
  waitOutcomeWoken: "a peer arrived",
  waitOutcomeUnknown: "outcome unreadable (shown neutral)",
  waitAria: "wait: from {from}, {duration}, {outcome}",
  waitAriaOpen: "wait: from {from}, {outcome}",
  waitLegend: "wait start/end",
  waitLegendHint: "striped band = the agent is waiting for someone (not working); a filled tick on the left is the START; on the right a filled tick means a peer arrived, a bar means it timed out, and no tick with a fade means it is still blocking",
  rangeLabel: "Time range",
  rangeAll: "All",
  rangeHint: "Show only the most recent stretch of the timeline",
  followLabel: "Follow timeline",
  laneFilterLabel: "Filter teammates",
  laneFilterPinned: "always shown",
  laneActThinking: "thinking",
  laneActThinkingFull: "thinking about the request",
  laneActReadFull: "reading",
  laneActSearchFull: "searching",
  laneActWriteFull: "writing a file",
  laneActEditFull: "editing a file",
  laneActCommandsFull: "running a command",
  laneActCodeFull: "writing code",
  laneActWebSearchFull: "searching the web",
  laneActWebFetchFull: "fetching a page",
  laneActSubagentsFull: "delegating to subagents",
  laneActPlanFull: "planning",
  laneActQuestionsFull: "asking you a question",
  laneActToolsFull: "calling tools",
  laneActRead: "reading",
  laneActSearch: "searching",
  laneActWrite: "writing",
  laneActEdit: "editing",
  laneActCommands: "running",
  laneActCode: "code",
  laneActWebSearch: "web search",
  laneActWebFetch: "web fetch",
  laneActSubagents: "subagents",
  laneActPlan: "planning",
  laneActQuestions: "asking",
  laneActTools: "calling tools",
  questionRoute: "asked the human",
  questionAria: "{time}, {lane} {status}: a question to the human",
  questionStatusWaiting: "waiting",
  questionStatusAnswered: "answered",
  questionStatusFailed: "failed",
  questionAnswerLabel: "Answer",
  questionCustomLabel: "Typed instead",
  questionNoSelectionRecorded: "no option recorded in the result",
  questionUnparsed: "the result could not be parsed; raw text below",
  questionRawLabel: "Raw result",
  questionFailedHint: "the call was rejected, so the question never reached the human",
  laneFilterWorking: "Working only",
  laneFilterWorkingActive: "working",
  laneFilterHint: "Show only the ticked teammates; the lead is always shown and cannot be hidden",
  followHint: "When on, the view advances with NOW; when off it never scrolls on its own",
  messageDetailTitle: "Message details",
  messageSentMark: "sent",
  messageReceivedMark: "received",
  messageWhenLabel: "Time",
  messageKindLabel: "Kind",
  messageLaneLabel: "Lane",
  messageNoBody: "No body",
  messageRecipientUnrecorded: "(recipient not recorded)",
  messageTruncated: "The body reached the {max}-character ceiling, so the host may have clipped it (not pretending otherwise here)",
  messageReceivedFrom: "received from",
  messagePeerUnknown: "counterpart is not on this board (neutral colour)",
  messageLegendSent: "sent",
  messageLegendReceived: "received",
  taskFinishedAt: "finished",
  taskStartedAt: "started",
  taskEndedAt: "ended",
  taskNotEnded: "in progress (not ended yet)",
  taskStartedFromCreated: "start taken from created (never claimed)",
  laneWorking: "working",
  laneProvisioning: "starting",
  taskLastTransitionAt: "last transition",
  taskDuration: "duration",
  taskDurationUnknown: "duration unknown (live)",
  taskDurationLine: "{from} \u2192 {to} ({duration})",
  taskDurationLineUnknown: "duration unknown (live)",
  revisionLabel: "revision",
  statusLabel: "Status",
  laneLabel: "Lane",
  failureLabel: "Team failure",
  notesLabel: "Notes",
  activityLabel: "Activity",
  tasksLabel: "Tasks",
  durationLabel: "Duration",
  blockedByNone: "none",
  chartAria: "Task Gantt chart: {lanes} lanes, {tasks} tasks, time from {from} to {to}",
  laneAria: "{name}, status {status}, {tasks} tasks, {spans} activity spans",
  taskAria: 'Task "{subject}", status {status}, {anchor}',
  taskAriaLive: "live state (no history)",
  taskAriaHistory: "history span starting {from}",
  spanOpen: "running",
  turnLegend: "turn span",
  stepLegend: "step span",
  taskLegend: "task card",
  sessionLog: "Session log",
  rangeAllTimes: "All times",
  followShort: "Follow",
  legendButton: "Legend",
  legendHint: "What the marks mean: turn / step / task / claim / message / wait / state",
  jumpToNow: "Jump to now",
  claimLabel: "claimed",
  claimLegend: "claimed (work started)",
  liveLegend: "live (no history)",
  notPlaced: "{count} task(s) belong to a lane outside the roster and were not drawn",
  noLanes: "No lane to draw",
  zoomLevel: "{seconds} s/px",
  fitPending: "Measuring width\u2026",
  histCreated: "created",
  histClaimed: "claimed",
  histCompleted: "completed",
  histReopened: "reopened",
  histUpdated: "updated",
  histObserved: "first observed",
  scopesNone: "none",
  historySource: "Times come from session logs",
  spinner: "Loading",
  endedLabel: "ended",
  frozenHint: "Every member has stopped: the axis is frozen at the last event and no longer advances",
  messageCountLabel: "{count} messages",
  countsFullLabel: "{tasks} tasks \xB7 {messages} messages",
  messageLegendYou: "from me (hole + two-tone ring)",
  messageLegendTeammate: "teammate message (solid)",
  messageLegendHint: "the marker colour is the COUNTERPART lane colour (in A lane, A\u2192B uses B colour) \xB7 \u2197 = sent \xB7 \u2199 = received \xB7 a human counterpart uses the fixed two-tone ring; a +N in a gap means N more messages sit there, unmoved",
  messageOmitted: "{count} more here, not drawn",
  messageDropped: "{shown}/{total} messages drawn (within the selected range)",
  messageDroppedHint: "Thinned by pixel spacing; every marker keeps its own real time \u2014 omitted ones are never moved",
  messageAria: "{time}, {route}, {preview}",
  messagePopoverPreview: "Message",
  gapMenuTitle: "Blank gaps",
  gapRecordsHint: "Blank gaps and fold settings",
  gapRuleLabel: "Fold rule",
  gapRuleAll: "All gaps (default)",
  gapRuleHours: "Only \u2265 {hours} h",
  gapSchemeLabel: "Gap style",
  gapSchemeA: "A \xB7 Inline break",
  gapSchemeB: "B \xB7 Thin seam + records",
  gapCopy: "\u2248 {duration} with no activity{suffix}",
  gapCopyUnderMinute: "\u2248 less than 1 minute with no activity{suffix}",
  gapSuffixNow: " \xB7 up to now",
  gapSuffixEnd: " \xB7 to end",
  gapNow: "now",
  gapEnd: "ended",
  gapExpand: "Expand",
  gapCollapse: "Collapse",
  gapEmpty: "No foldable blank gaps under the current rule.",
  gapTotal: "{count} gaps \xB7 \u2248 {duration}",
  gapSettingsHint: "By default every stop-to-next-start blank is folded; leading blanks stay unfolded and the trailing blank is marked up to now.",
  gapAriaFold: "Folded blank gap: {summary}. {range}. Click to expand its real duration.",
  gapAriaOpen: "Expanded blank gap: {summary}. {range}. Click to collapse.",
  gapPeekTitle: "Blank gap",
  gapPeekFolded: "Folded",
  gapPeekExpanded: "Expanded",
  gapLeave: "Left",
  gapResume: "Resumed",
  gapLastActivity: "Last activity",
  gapDurationLabel: "Duration",
  gapActionLabel: "Action",
  gapClickExpand: "Click to expand",
  gapClickCollapse: "Click to collapse",
  gapOpenHint: "Expanded at real width. Click Collapse to fold it again.",
  gapFoldHintA: "Click the gap to expand it; the toolbar Blank gaps menu lists all of them.",
  gapFoldHintB: "Click the gap or Expand in the records strip to reveal its real duration.",
  gapStripNote: "Blank gap records are shown in the strip below the toolbar.",
  gapLegend: "folded gap",
  gapLegendHint: "Hatched band = a folded stretch with no running activity; dashed edges are its real endpoints; click to expand.",
  leadLabel: "Lead"
};
var dictionaries2 = { zh: zh2, en: en2 };
function uiLabel(key, vars) {
  const table = dictionaries2[currentLocale()] ?? en2;
  const template = table[key] ?? en2[key] ?? key;
  if (vars === void 0) return template;
  return template.replace(/\{(\w+)\}/g, (_match, name2) => {
    const value = vars[name2];
    return value === void 0 ? `{${name2}}` : String(value);
  });
}
function messageRouteKey(kind, outgoing) {
  if (kind === "dispatch") return outgoing ? "messageDispatchedTo" : "messageDispatchedFrom";
  return outgoing ? "messageSentTo" : "messageReceivedFrom";
}

// src/client/ui/status.ts
var TASK_STATUS_TEXT = {
  pending: () => t("statusPending"),
  in_progress: () => t("statusInProgress"),
  completed: () => t("statusCompleted"),
  deleted: () => t("statusCompleted")
};
var MEMBER_STATUS_TEXT = {
  running: () => t("statusRunning"),
  idle: () => t("statusIdle"),
  provisioning: () => t("statusProvisioning"),
  failed: () => t("statusFailed")
};
var ROLE_TEXT = {
  lead: () => t("lead"),
  teammate: () => t("teammate"),
  unknown: () => t("unassigned")
};
var STATUS_GLYPH = {
  running: "\u25B6",
  idle: "\u23F8",
  provisioning: "\u2026",
  failed: "\u2715",
  pending: "\u25CB",
  in_progress: "\u25B6",
  completed: "\u2713",
  deleted: "\u232B"
};
function taskStatusText(status) {
  if (status === void 0) return "\u2014";
  return (TASK_STATUS_TEXT[status] ?? (() => "\u2014"))();
}
function memberStatusText(status) {
  if (status === void 0) return "\u2014";
  return (MEMBER_STATUS_TEXT[status] ?? (() => "\u2014"))();
}
function roleText(role) {
  return (ROLE_TEXT[role] ?? ROLE_TEXT.unknown)();
}
function historyActionText(action) {
  switch (action) {
    case "created":
      return uiLabel("histCreated");
    case "claimed":
      return uiLabel("histClaimed");
    case "completed":
      return uiLabel("histCompleted");
    case "reopened":
      return uiLabel("histReopened");
    case "observed":
      return uiLabel("histObserved");
    default:
      return uiLabel("histUpdated");
  }
}

// src/client/ui/timeline-layout.ts
var SECOND_MS = 1e3;
var MINUTE_MS2 = 60 * SECOND_MS;
var HOUR_MS2 = 60 * MINUTE_MS2;
var DAY_MS = 24 * HOUR_MS2;
var LANE_HEAD_WIDTH = 136;
var DEFAULT_LANE_HEIGHT = 80;
var DEFAULT_HEADER_HEIGHT = 26;
var FOLLOW_GUTTER_RATIO = 1 / 4;
var DEFAULT_TICK_COUNT = 6;
var LANE_PAD_Y = 6;
var TURN_BAND_HEIGHT = 10;
var STEP_BAR_HEIGHT = 6;
var ACTIVITY_TRACK_HEIGHT = TURN_BAND_HEIGHT;
var MESSAGE_TRACK_HEIGHT = 12;
var TRACK_GAP = 4;
var MESSAGE_TRACK_TOP = LANE_PAD_Y;
var ACTIVITY_TRACK_TOP = MESSAGE_TRACK_TOP + MESSAGE_TRACK_HEIGHT + TRACK_GAP;
var TASK_CARD_TOP = ACTIVITY_TRACK_TOP + ACTIVITY_TRACK_HEIGHT + TRACK_GAP;
var TASK_CARD_HEIGHT = 34;
var MIN_SPAN_PX = 2;
var TASK_BAR_MIN_WIDTH = 1;
var TASK_MARKER_WIDTH = 9;
var TASK_BAR_HEIGHT = 22;
var TASK_BAR_TOP_OFFSET = 0;
var TASK_LABEL_MIN_WIDTH = 36;
var TASK_LABEL_ELLIPSIS_MIN_WIDTH = 22;
function claimInstant(history) {
  return claimStart(history);
}
function claimOffsetPx(rect, msPerPx) {
  const width = Math.max(0, rect.w);
  if (rect.claimAt === null || !Number.isFinite(msPerPx) || msPerPx <= 0) return width;
  return Math.max(0, Math.min(width, (rect.claimAt - rect.at) / msPerPx));
}
function taskLabelPlacement(anchor, w) {
  if (anchor !== "history" || !Number.isFinite(w)) return "none";
  if (w >= TASK_LABEL_MIN_WIDTH) return "inside";
  if (w >= TASK_LABEL_ELLIPSIS_MIN_WIDTH) return "ellipsis";
  return "none";
}
var MIN_MS_PER_PX = 50;
var MAX_MS_PER_PX = 6e5;
var DEFAULT_MS_PER_PX = 1e3;
var MIN_ZOOM_MS_PER_PX = 1 * SECOND_MS;
var MAX_TICKS = 400;
var MESSAGE_MARKER_MIN_GAP_PX = 9;
var MESSAGE_MARKER_WIDTH = 11;
var MESSAGE_MARKER_HEIGHT = 11;
var MESSAGE_MARKER_TOP = MESSAGE_TRACK_TOP;
var MESSAGE_MARKER_MAX = 40;
var TICK_STEPS = [
  SECOND_MS,
  2 * SECOND_MS,
  5 * SECOND_MS,
  10 * SECOND_MS,
  15 * SECOND_MS,
  30 * SECOND_MS,
  MINUTE_MS2,
  2 * MINUTE_MS2,
  5 * MINUTE_MS2,
  10 * MINUTE_MS2,
  15 * MINUTE_MS2,
  30 * MINUTE_MS2,
  HOUR_MS2,
  2 * HOUR_MS2,
  3 * HOUR_MS2,
  6 * HOUR_MS2,
  12 * HOUR_MS2,
  DAY_MS,
  2 * DAY_MS,
  7 * DAY_MS
];
function messageKindRank(kind) {
  switch (kind) {
    case "turn":
      return 0;
    case "question":
      return 1;
    case "dispatch":
      return 2;
    case "message":
      return 3;
    case "user-prompt":
      return 4;
    default:
      return 5;
  }
}
function clamp(value, lo, hi) {
  if (value < lo) return lo;
  if (value > hi) return hi;
  return value;
}
function num(value, fallback) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
function positive(value, fallback) {
  const v = num(value, Number.NaN);
  return Number.isFinite(v) && v > 0 ? v : fallback;
}
function rectVisible(viewX, w, viewportWidth) {
  return viewX + w > 0 && viewX < viewportWidth;
}
function inWindow(from, to, win) {
  return to >= win.start && from <= win.end;
}
function pad2(value) {
  return value < 10 ? `0${value}` : `${value}`;
}
function clampMsPerPx(value) {
  if (!Number.isFinite(value) || value <= 0) return DEFAULT_MS_PER_PX;
  return clamp(value, MIN_MS_PER_PX, MAX_MS_PER_PX);
}
function clampZoomMsPerPx(value, current) {
  if (!Number.isFinite(value) || value <= 0) return clampMsPerPx(current);
  const from = clampMsPerPx(current);
  return clamp(value, Math.min(MIN_ZOOM_MS_PER_PX, from), MAX_MS_PER_PX);
}
function fitMsPerPx(durationMs, widthPx) {
  const d = Number.isFinite(durationMs) && durationMs > 0 ? durationMs : 1;
  const w = Number.isFinite(widthPx) && widthPx > 0 ? widthPx : 1;
  return clampMsPerPx(d / w);
}
function fitMsPerPxWithGaps(durationMs, plan, widthPx) {
  const activeMs = Math.max(1, durationMs - plan.foldedMs);
  const activePx = Math.max(1, widthPx - plan.foldedCount * plan.foldWidth);
  return fitMsPerPx(activeMs, activePx);
}
function pickTickStep(targetMs) {
  const target = Number.isFinite(targetMs) && targetMs > 0 ? targetMs : TICK_STEPS[0] ?? SECOND_MS;
  for (const step of TICK_STEPS) {
    if (step >= target) return step;
  }
  return TICK_STEPS[TICK_STEPS.length - 1] ?? DAY_MS;
}
function formatClock(time, tzOffsetMinutes = 0, options) {
  const shifted = new Date(num(time, 0) + tzOffsetMinutes * MINUTE_MS2);
  const hm = `${pad2(shifted.getUTCHours())}:${pad2(shifted.getUTCMinutes())}`;
  return options?.seconds === false ? hm : `${hm}:${pad2(shifted.getUTCSeconds())}`;
}
function formatDateTime(time, tzOffsetMinutes = 0) {
  const shifted = new Date(num(time, 0) + tzOffsetMinutes * MINUTE_MS2);
  return `${pad2(shifted.getUTCMonth() + 1)}-${pad2(shifted.getUTCDate())} ${formatClock(time, tzOffsetMinutes)}`;
}
function formatTickLabel(time, kind, tzOffsetMinutes = 0) {
  if (kind === "time") return formatClock(time, tzOffsetMinutes, { seconds: false });
  const shifted = new Date(num(time, 0) + tzOffsetMinutes * MINUTE_MS2);
  return `${pad2(shifted.getUTCMonth() + 1)}-${pad2(shifted.getUTCDate())}`;
}
function isLiveBoard(data) {
  return data?.live !== false;
}
function dataExtent(data, fallback) {
  const seed = num(fallback, 0);
  let rawStart = seed;
  let rawEnd = seed;
  const consider = (value) => {
    if (typeof value !== "number" || !Number.isFinite(value)) return;
    if (value < rawStart) rawStart = value;
    if (value > rawEnd) rawEnd = value;
  };
  for (const lane of data?.lanes ?? []) {
    for (const span of lane.spans ?? []) {
      consider(span.start);
      consider(span.end);
    }
    for (const message of lane.messages ?? []) {
      if (message === null || typeof message !== "object") continue;
      consider(message.time);
      consider(message.end);
    }
    for (const task of lane.tasks ?? []) {
      for (const event of task.history ?? []) consider(event.time);
    }
  }
  for (const task of data?.tasks ?? []) {
    for (const event of task.history ?? []) consider(event.time);
  }
  return { start: rawStart, end: rawEnd };
}
function effectiveWindowStart(now, windowSpanMs, earliestDatum) {
  if (typeof windowSpanMs !== "number" || !Number.isFinite(windowSpanMs) || windowSpanMs <= 0) return null;
  const clockStart = num(now, 0) - windowSpanMs;
  return Math.max(clockStart, num(earliestDatum, clockStart));
}
function computeWindow(data, now, windowSpanMs, anchorStartMs) {
  const fallback = num(now, 0);
  const rangeStart = num(data?.range?.start, fallback);
  const hasRangeEnd = typeof data?.range?.end === "number" && Number.isFinite(data.range.end);
  const rangeEnd = hasRangeEnd ? num(data?.range?.end, fallback) : null;
  const live = isLiveBoard(data);
  const extent = dataExtent(data, rangeStart);
  const start = extent.start;
  const rawEnd = extent.end;
  const endSource = live ? "now" : rangeEnd !== null ? "range" : "datum";
  const right = endSource === "now" ? Math.max(fallback, rawEnd) : endSource === "range" ? Math.max(rangeEnd ?? rawEnd, rawEnd) : rawEnd;
  const end = Math.max(right, start + 1);
  const span = typeof windowSpanMs === "number" && Number.isFinite(windowSpanMs) && windowSpanMs > 0 ? windowSpanMs : null;
  const anchor = typeof anchorStartMs === "number" && Number.isFinite(anchorStartMs) ? Math.max(anchorStartMs, start) : null;
  const filteredStart = anchor !== null ? anchor : span === null ? start : Math.max(start, end - span);
  return { start: filteredStart, end, durationMs: end - filteredStart, live };
}
function decimateMarkers(list, input) {
  const gapPx = input.gapPx > 0 ? input.gapPx : MESSAGE_MARKER_MIN_GAP_PX;
  const maxPerLane = input.maxPerLane > 0 ? Math.floor(input.maxPerLane) : MESSAGE_MARKER_MAX;
  const msPerPx = input.msPerPx > 0 ? input.msPerPx : DEFAULT_MS_PER_PX;
  const candidates = [];
  for (let index = 0; index < list.length; index += 1) {
    const span = list[index];
    if (span === void 0 || span === null || typeof span !== "object") continue;
    if (!Number.isFinite(num(span.time, Number.NaN))) continue;
    if (input.mode === "both" && span.kind === "turn") continue;
    candidates.push(index);
  }
  const ordered = [...candidates].sort((a, b) => {
    const ta = num(list[a]?.time, 0);
    const tb = num(list[b]?.time, 0);
    return ta === tb ? a - b : ta - tb;
  });
  const spanPx = Math.max(0, (input.widthPx > 0 ? input.widthPx : 0) || 0);
  const bucketSizePx = Math.max(gapPx, spanPx > 0 ? spanPx / Math.max(1, Math.ceil(spanPx / gapPx)) : gapPx);
  const bucketCount = spanPx > 0 ? Math.max(1, Math.ceil(spanPx / bucketSizePx)) : 1;
  const kept = [];
  const usedBuckets = /* @__PURE__ */ new Set();
  const keptXByKind = /* @__PURE__ */ new Map();
  const kindOf = (span) => {
    if (input.laneId === void 0 || input.laneIdOf === void 0) return "any";
    return resolveMessageDirection(span, input.laneId, input.laneIdOf).direction;
  };
  const linearX = (time) => (time - input.windowStart) / msPerPx;
  const timeToX = input.timeToX;
  const xOf = (span) => {
    const time = num(span.time, input.windowStart);
    return timeToX === void 0 ? linearX(time) : timeToX(time);
  };
  const bucketOf = (x) => spanPx > 0 ? clamp(Math.floor(x / bucketSizePx), 0, bucketCount - 1) : 0;
  const rankOf = (span) => messageKindRank(span.kind);
  const bestByBucket = /* @__PURE__ */ new Map();
  const beats = (candidate, incumbent) => {
    const a = list[candidate];
    const b = list[incumbent];
    if (a === void 0) return false;
    if (b === void 0) return true;
    const ra = rankOf(a);
    const rb = rankOf(b);
    if (ra !== rb) return ra < rb;
    const ta = num(a.time, 0);
    const tb = num(b.time, 0);
    if (ta !== tb) return ta < tb;
    return candidate < incumbent;
  };
  for (const index of ordered) {
    const span = list[index];
    if (span === void 0) continue;
    const bucketKey = `${kindOf(span)}#${bucketOf(xOf(span))}`;
    const incumbent = bestByBucket.get(bucketKey);
    if (incumbent === void 0 || beats(index, incumbent)) bestByBucket.set(bucketKey, index);
  }
  const winners = [...bestByBucket.values()].sort((a, b) => {
    const ra = list[a] === void 0 ? 99 : rankOf(list[a]);
    const rb = list[b] === void 0 ? 99 : rankOf(list[b]);
    if (ra !== rb) return ra - rb;
    const xa = list[a] === void 0 ? 0 : xOf(list[a]);
    const xb = list[b] === void 0 ? 0 : xOf(list[b]);
    return xa === xb ? a - b : xa - xb;
  });
  for (const index of winners) {
    if (kept.length >= maxPerLane) break;
    const span = list[index];
    if (span === void 0) continue;
    const x = xOf(span);
    const kind = kindOf(span);
    const bucketKey = `${kind}#${bucketOf(x)}`;
    if (usedBuckets.has(bucketKey)) continue;
    const keptXs = keptXByKind.get(kind);
    if (keptXs !== void 0 && keptXs.some((keptX) => Math.abs(keptX - x) < gapPx)) continue;
    usedBuckets.add(bucketKey);
    kept.push(index);
    if (keptXs === void 0) keptXByKind.set(kind, [x]);
    else keptXs.push(x);
  }
  const directionsWithData = new Set(ordered.map((index) => {
    const span = list[index];
    return span === void 0 ? "any" : kindOf(span);
  }));
  const directionsKept = new Set(kept.map((index) => {
    const span = list[index];
    return span === void 0 ? "any" : kindOf(span);
  }));
  for (const kind of directionsWithData) {
    if (directionsKept.has(kind) || kept.length >= maxPerLane) continue;
    const fallback = ordered.find((index) => {
      const span = list[index];
      return span !== void 0 && kindOf(span) === kind;
    });
    if (fallback !== void 0) {
      kept.push(fallback);
      directionsKept.add(kind);
    }
  }
  return { indices: kept.sort((a, b) => a - b), droppedTotal: candidates.length - kept.length, candidates: candidates.length };
}
function formatDuration(ms) {
  if (!Number.isFinite(ms) || ms < 0) return "";
  const total = Math.floor(ms / 1e3);
  const seconds = total % 60;
  const minutes = Math.floor(total / 60) % 60;
  const hours = Math.floor(total / 3600);
  if (hours > 0) return `${hours}h ${minutes}m ${seconds}s`;
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}
function taskDurationLine(task, formatTime, texts) {
  const history = task.history ?? [];
  const created = history[0]?.time;
  const last = history[history.length - 1]?.time;
  if (created === void 0 || last === void 0 || history.length === 0) {
    return { from: "", to: "", duration: "", label: texts.unknown, text: texts.unknown, known: false };
  }
  const elapsed = Math.max(0, last - created);
  const from = formatTime(created);
  const to = formatTime(last);
  const duration = formatDuration(elapsed);
  const label = task.status === "completed" ? texts.finished : texts.lastTransition;
  return {
    from,
    to,
    duration,
    label,
    text: texts.line.replace("{from}", from).replace("{to}", `${label} ${to}`).replace("{duration}", duration),
    known: true
  };
}
function resolveMessageDirection(message, laneId, laneIdOf) {
  const fromId = message.from?.id ?? "";
  const toId = message.to?.id ?? "";
  const fromLane = fromId === "" ? null : laneIdOf(fromId);
  const toLane = toId === "" ? null : laneIdOf(toId);
  const selfIsSender = fromLane !== null && fromLane === laneId;
  const selfIsReceiver = toLane !== null && toLane === laneId;
  const outgoing = selfIsSender && !selfIsReceiver;
  const noAddressee = message.to === void 0 || message.to === null;
  let peer;
  if (noAddressee) {
    peer = selfIsSender ? void 0 : message.from;
  } else {
    peer = outgoing ? message.to : message.from;
  }
  const peerKind = peer?.kind ?? (outgoing ? "teammate" : "system");
  const peerName = peer?.name !== void 0 && peer.name !== "" ? peer.name : peer?.id ?? "";
  const peerLaneId = peer === void 0 || peer.id === "" ? null : laneIdOf(peer.id);
  return {
    direction: outgoing ? "outgoing" : "incoming",
    peerLaneId,
    peerKind,
    peerName,
    peerMatched: peer !== void 0 && (peerKind === "user" || peerLaneId !== null)
  };
}
function messageMarkerPaint(message, laneId, laneColors, laneIdOf, userPaint, systemPaint) {
  const resolved = resolveMessageDirection(message, laneId, laneIdOf);
  const isUser = resolved.peerKind === "user";
  const isSystem = resolved.peerKind === "system";
  const peerPaint = resolved.peerLaneId === null ? void 0 : laneColors.get(resolved.peerLaneId);
  const ownPaint = laneColors.get(laneId);
  const noAddressee = message.to === void 0 || message.to === null;
  const own = isUser && resolved.peerMatched ? userPaint : resolved.peerMatched && peerPaint !== void 0 ? peerPaint : noAddressee && !isSystem && ownPaint !== void 0 ? ownPaint : systemPaint;
  return {
    paint: own,
    direction: resolved.direction,
    peerName: resolved.peerName,
    peerLaneId: resolved.peerLaneId,
    peerMatched: resolved.peerMatched,
    isUser
  };
}
var ON_DARK_FILL = "--dsw-static-neutral-bluish-00";
var ON_LIGHT_FILL = "--dsw-alias-label-primary";
var LANE_COLOR_FALLBACKS = [
  // 0 — blue: the Lead. Never handed to a teammate.
  { bar: "--dsw-static-blue-600", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 1 — crimson deep
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-red-600) 70%, var(--dsw-static-blue-600) 30%) 92%, var(--dsw-static-neutral-bluish-1000) 8%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 2 — green light
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-green-500) 60%, var(--dsw-static-amber-500) 40%) 68%, var(--dsw-static-neutral-bluish-1000) 32%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 3 — violet light
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-red-500) 35%, var(--dsw-static-blue-450) 65%) 88%, var(--dsw-static-neutral-bluish-1000) 12%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 4 — olive deep
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-green-400) 15%, var(--dsw-static-amber-500) 85%) 50%, var(--dsw-static-neutral-bluish-1000) 50%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 5 — magenta light
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-blue-600) 40%, var(--dsw-static-red-400) 60%) 98%, var(--dsw-static-neutral-bluish-1000) 2%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 6 — teal light
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-blue-500) 30%, var(--dsw-static-green-400) 70%) 68%, var(--dsw-static-neutral-bluish-1000) 32%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 7 — magenta deep
  { bar: "color-mix(in srgb, var(--dsw-static-red-500) 50%, var(--dsw-static-blue-800) 50%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 8 — green deep
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-green-500) 60%, var(--dsw-static-amber-500) 40%) 54%, var(--dsw-static-neutral-bluish-1000) 46%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 9 — rose light
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-red-500) 75%, var(--dsw-static-blue-600) 25%) 98%, var(--dsw-static-neutral-bluish-1000) 2%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 10 — teal deep
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-green-500) 50%, var(--dsw-static-blue-900) 50%) 88%, var(--dsw-static-neutral-bluish-1000) 12%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 11 — orange deep
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-red-600) 45%, var(--dsw-static-amber-500) 55%) 60%, var(--dsw-static-neutral-bluish-1000) 40%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 12 — azure deep
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-green-400) 35%, var(--dsw-static-blue-500) 65%) 60%, var(--dsw-static-neutral-bluish-1000) 40%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 13 — orange light
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-red-600) 40%, var(--dsw-static-amber-500) 60%) 76%, var(--dsw-static-neutral-bluish-1000) 24%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 14 — violet deep
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-blue-450) 70%, var(--dsw-static-red-600) 30%) 74%, var(--dsw-static-neutral-bluish-1000) 26%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 15 — olive light
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-green-500) 15%, var(--dsw-static-amber-500) 85%) 66%, var(--dsw-static-neutral-bluish-1000) 34%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL },
  // 16 — azure light
  { bar: "color-mix(in srgb, color-mix(in srgb, var(--dsw-static-green-500) 20%, var(--dsw-static-blue-400) 80%) 70%, var(--dsw-static-neutral-bluish-1000) 30%)", on: ON_DARK_FILL, onLight: ON_LIGHT_FILL }
];
function messageDetail(input, texts, formatTime, previewMax = MESSAGE_PREVIEW_MAX) {
  const marker = input;
  const body = marker.body ?? marker.preview ?? "";
  const isUser = marker.from.kind === "user";
  const fromName = isUser ? texts.you : marker.from.name !== "" ? marker.from.name : marker.from.id;
  const toName = marker.to === void 0 || marker.to === null ? marker.laneName !== void 0 && marker.laneName !== "" ? marker.laneName : texts.recipientUnrecorded : marker.to.name !== "" && marker.to.name !== void 0 ? marker.to.name : marker.to.id;
  return {
    route: `${fromName} \u2192 ${toName}`,
    fromName,
    toName,
    direction: marker.direction,
    when: formatTime(marker.time),
    kind: marker.kind,
    body,
    hasBody: body !== "",
    maybeTruncated: body.length >= previewMax
    // The direction-specific arrow form (`B ← A`) is built by the renderer from
    // `route` + `direction`, so both languages can order the arrow correctly.
  };
}
function speakerLaneMapper(lanes) {
  const lanesById = new Set(lanes.map((lane) => lane.id));
  const bySessionId = /* @__PURE__ */ new Map();
  for (const lane of lanes) {
    const navigation = lane.navigation;
    const sessionId = navigation === void 0 ? void 0 : navigation.type === "session" ? navigation.value : navigation.value?.sessionId;
    if (typeof sessionId === "string" && sessionId !== "") bySessionId.set(sessionId, lane.id);
  }
  return (speakerId) => lanesById.has(speakerId) ? speakerId : bySessionId.get(speakerId) ?? null;
}
function buildTicks(input) {
  const { window: win, msPerPx, viewportWidth, scrollLeft, tzOffsetMinutes } = input;
  const gapScale = input.gapScale;
  const linearWidth = win.durationMs / Math.max(1e-9, msPerPx);
  const dataWidth = gapScale === void 0 ? linearWidth : gapScale.dataWidth;
  const axisExtentPx = num(input.axisExtentPx, dataWidth);
  const tickCount = Math.max(1, Math.floor(positive(input.tickCount, DEFAULT_TICK_COUNT)));
  const targetStep = msPerPx * Math.max(1, viewportWidth) / tickCount;
  const stepMs = pickTickStep(targetStep);
  const align = stepMs >= DAY_MS ? tzOffsetMinutes * MINUTE_MS2 : 0;
  const first = Math.ceil((win.start - align) / stepMs) * stepMs + align;
  const labelKind = stepMs < DAY_MS ? "time" : "date";
  const axisEndTime = axisExtentPx > dataWidth ? gapScale === void 0 ? win.start + axisExtentPx * msPerPx : win.end + (axisExtentPx - dataWidth) * msPerPx : win.end;
  const ticks = [];
  let truncated = false;
  let time = first;
  const nearFold = (x) => gapScale !== void 0 && gapScale.folds.some((fold) => x > fold.x - 14 && x < fold.x + fold.w + 14);
  while (time <= axisEndTime) {
    if (ticks.length >= MAX_TICKS) {
      truncated = true;
      break;
    }
    const x = gapScale === void 0 ? (time - win.start) / msPerPx : gapScale.xOf(time);
    const viewX = x - scrollLeft;
    if (!nearFold(x)) {
      ticks.push({
        time,
        x,
        viewX,
        stepMs,
        labelKind,
        label: formatTickLabel(time, labelKind, tzOffsetMinutes),
        major: labelKind === "date" ? true : (time - align) % HOUR_MS2 === 0,
        visible: viewX >= -1 && viewX <= viewportWidth + 1
      });
    }
    time += stepMs;
  }
  const gutterPx = axisExtentPx - dataWidth;
  const gutterHasTick = ticks.some((tick) => tick.x >= dataWidth - 0.5);
  if (gutterPx > 0.5 && !gutterHasTick) {
    const boundaryTime = gapScale === void 0 ? win.start + dataWidth * msPerPx : win.end;
    const boundaryX = dataWidth;
    const alreadyThere = ticks.some((tick) => Math.abs(tick.x - boundaryX) < 0.5);
    if (!alreadyThere && ticks.length < MAX_TICKS) {
      ticks.push({
        time: boundaryTime,
        x: boundaryX,
        viewX: boundaryX - scrollLeft,
        stepMs,
        labelKind,
        label: formatTickLabel(boundaryTime, labelKind, tzOffsetMinutes),
        major: false,
        visible: boundaryX - scrollLeft >= -1 && boundaryX - scrollLeft <= viewportWidth + 1
      });
    }
  }
  return { ticks, stepMs, truncated };
}
function layoutTimeline(data, viewport, options) {
  const now = num(options.now, 0);
  const laneHeight = positive(viewport?.laneHeight, DEFAULT_LANE_HEIGHT);
  const headerHeight = positive(viewport?.headerHeight, DEFAULT_HEADER_HEIGHT);
  const width = positive(viewport?.width, 1);
  const viewportHeight = num(viewport?.height, 0);
  const msPerPx = clampMsPerPx(num(options.msPerPx, DEFAULT_MS_PER_PX));
  const scrollLeft = Math.max(0, num(options.scrollLeft, 0));
  const scrollTop = Math.max(0, num(options.scrollTop, 0));
  const cull = options.cull === true;
  const tzOffsetMinutes = typeof options.tzOffsetMinutes === "number" && Number.isFinite(options.tzOffsetMinutes) ? options.tzOffsetMinutes : -new Date(now).getTimezoneOffset();
  const win = computeWindow(data, now, options.windowSpanMs, options.anchorStartMs);
  const gapPlan = options.gapFold === void 0 ? null : planGapFolds(options.gapFold.source ?? data, win, {
    rule: options.gapFold.rule,
    scheme: options.gapFold.scheme,
    expandedIds: options.gapFold.expandedIds,
    now,
    live: win.live
  });
  const gapTimeMap = gapPlan === null ? null : buildGapTimeMap(gapPlan, win, msPerPx);
  const dataWidth = gapTimeMap === null ? win.durationMs / msPerPx : gapTimeMap.dataWidth;
  const linearX = (time) => (clamp(time, win.start, win.end) - win.start) / msPerPx;
  const xAt = (time) => gapTimeMap === null ? linearX(time) : gapTimeMap.xOf(clamp(time, win.start, win.end));
  const xAtRaw = (time) => gapTimeMap === null ? (time - win.start) / msPerPx : gapTimeMap.xOf(time);
  const gutterPx = options.follow === true ? width * FOLLOW_GUTTER_RATIO : 0;
  const contentWidth = dataWidth + gutterPx;
  const lanesInput = data?.lanes ?? [];
  const laneIndexById = /* @__PURE__ */ new Map();
  const lanes = lanesInput.map((lane, index) => {
    const y = headerHeight + index * laneHeight;
    laneIndexById.set(lane.id, index);
    const visible = viewportHeight <= 0 ? true : y + laneHeight > scrollTop + headerHeight && y < scrollTop + headerHeight + viewportHeight;
    return {
      laneId: lane.id,
      index,
      name: lane.name,
      y,
      height: laneHeight,
      viewY: y - scrollTop,
      visible,
      lane
    };
  });
  const spans = [];
  for (let index = 0; index < lanesInput.length; index += 1) {
    const lane = lanesInput[index];
    if (lane === void 0) continue;
    const laneY = headerHeight + index * laneHeight;
    const list = lane.spans ?? [];
    for (let s = 0; s < list.length; s += 1) {
      const span = list[s];
      if (span === void 0) continue;
      const rect = spanRect(lane.id, index, laneY, span, win, xAt, now, scrollLeft, width);
      if (!cull || rect.visible) spans.push(rect);
    }
  }
  const tasks = [];
  const placed = /* @__PURE__ */ new Set();
  const pushTask = (task, laneIndex) => {
    placed.add(task.id);
    const laneY = headerHeight + laneIndex * laneHeight;
    const rect = taskCardRect(
      task,
      lanesInput[laneIndex]?.id ?? task.laneId,
      laneIndex,
      laneY,
      win,
      xAt,
      dataWidth,
      scrollLeft,
      width
    );
    if (!cull || rect.visible) tasks.push(rect);
  };
  for (let index = 0; index < lanesInput.length; index += 1) {
    const lane = lanesInput[index];
    if (lane === void 0) continue;
    for (const task of lane.tasks ?? []) pushTask(task, index);
  }
  const unplacedTaskIds = [];
  for (const task of data?.tasks ?? []) {
    if (placed.has(task.id)) continue;
    const laneIndex = laneIndexById.get(task.laneId);
    if (laneIndex === void 0) {
      unplacedTaskIds.push(task.id);
      continue;
    }
    pushTask(task, laneIndex);
  }
  const gapScale = gapTimeMap === null ? void 0 : {
    xOf: xAtRaw,
    dataWidth,
    folds: gapTimeMap.segments.filter((segment) => segment.folded).map((segment) => ({ x: segment.x, w: segment.width }))
  };
  const { ticks, truncated } = buildTicks({
    window: win,
    msPerPx,
    // The tick budget follows the AXIS, not just the visible strip: in follow mode the
    // canvas is a quarter wider than the viewport, and measuring the step against the
    // narrower viewport left the 62px gutter with no tick in it at all (measured: the
    // last tick sat at x=247 of a 310px canvas). With no gutter this is exactly `width`,
    // so the unfollowed board's ticks are unchanged.
    viewportWidth: Math.max(width, contentWidth),
    scrollLeft,
    axisExtentPx: contentWidth,
    tickCount: num(options.tickCount, DEFAULT_TICK_COUNT),
    tzOffsetMinutes,
    ...gapScale === void 0 ? {} : { gapScale }
  });
  const lanesById = new Set(lanesInput.map((lane) => lane.id));
  const laneBySessionId = /* @__PURE__ */ new Map();
  for (const lane of lanesInput) {
    const navigation = lane.navigation;
    const sessionId = navigation === void 0 ? void 0 : navigation.type === "session" ? navigation.value : navigation.value?.sessionId;
    if (typeof sessionId === "string" && sessionId !== "") laneBySessionId.set(sessionId, lane.id);
  }
  const speakerToLane = (speakerId) => lanesById.has(speakerId) ? speakerId : laneBySessionId.get(speakerId) ?? null;
  const messageMode = options.messageMode === "markers" ? "markers" : "both";
  const gapPx = num(options.messageMinGapPx, MESSAGE_MARKER_MIN_GAP_PX);
  const maxPerLane = num(options.messageMaxPerLane, MESSAGE_MARKER_MAX);
  const messages = [];
  let messageCount = 0;
  let droppedTotal = 0;
  for (let index = 0; index < lanesInput.length; index += 1) {
    const lane = lanesInput[index];
    if (lane === void 0) continue;
    const list = (lane.messages ?? []).filter(
      (entry) => entry !== null && typeof entry === "object"
    );
    if (list.length === 0) continue;
    const laneY = headerHeight + index * laneHeight;
    const inRange = list.filter((message) => {
      const time = num(message?.time, Number.NaN);
      return Number.isFinite(time) && inWindow(time, time, win);
    });
    const kept = decimateMarkers(inRange, {
      windowStart: win.start,
      msPerPx,
      widthPx: dataWidth,
      mode: messageMode,
      gapPx,
      maxPerLane,
      laneId: lane.id,
      laneIdOf: speakerToLane,
      timeToX: xAtRaw
    });
    let previousCandidate = -1;
    for (const keptIndex of kept.indices) {
      const message = inRange[keptIndex];
      if (message === void 0) continue;
      const droppedBefore = countCandidatesBetween(inRange, previousCandidate, keptIndex, messageMode);
      previousCandidate = keptIndex;
      const time = num(message.time, win.start);
      const x = xAt(time);
      const viewX = x - scrollLeft;
      const rect = {
        laneId: lane.id,
        laneIndex: index,
        kind: message.kind,
        direction: resolveMessageDirection(message, lane.id, speakerToLane).direction,
        time,
        end: typeof message.end === "number" && Number.isFinite(message.end) ? message.end : null,
        from: message.from,
        to: message.to,
        preview: message.preview,
        question: message.question,
        // LANE-QUALIFIED, always. One message is folded onto BOTH the sender's
        // and the recipient's lane and keeps its `messageId`, so a bare
        // `messageId` key occurred twice in this one array. React then logged
        // "Encountered two children with the same key" and reconciled the list
        // against a duplicate key, which left markers from an EARLIER layout
        // pass frozen on screen after a zoom (issue 2: "缩放后 icon 定在那里
        // 不动并叠加"). The lane is part of the identity here regardless, since
        // the same message paints and points differently per lane.
        key: `${lane.id}:${message.messageId ?? `${message.kind}:${time}:${keptIndex}`}`,
        messageIndex: keptIndex,
        droppedBefore,
        x,
        y: laneY + MESSAGE_MARKER_TOP,
        w: MESSAGE_MARKER_WIDTH,
        h: MESSAGE_MARKER_HEIGHT,
        viewX,
        visible: rectVisible(viewX, MESSAGE_MARKER_WIDTH, width)
      };
      if (!cull || rect.visible) messages.push(rect);
    }
    messageCount += kept.candidates;
    droppedTotal += kept.droppedTotal;
  }
  const endSource = win.live ? "now" : typeof data?.range?.end === "number" && Number.isFinite(data.range.end) ? "range" : "datum";
  const endTime = win.live ? now : win.end;
  const endMarkerTime = clamp(endTime, win.start, win.end);
  const endMarkerX = xAt(endMarkerTime);
  const endMarkerViewX = endMarkerX - scrollLeft;
  const endMarker = {
    time: endMarkerTime,
    kind: win.live ? "now" : "ended",
    x: endMarkerX,
    viewX: endMarkerViewX,
    visible: endMarkerViewX >= 0 && endMarkerViewX <= width
  };
  const gaps = gapPlan === null ? [] : gapPlan.records.map((gap) => {
    const x = xAt(gap.start);
    const w = gap.folded ? gapPlan.foldWidth : Math.max(0, xAt(gap.end) - x);
    const viewX = x - scrollLeft;
    return {
      id: gap.id,
      start: gap.start,
      end: gap.end,
      durationMs: gap.durationMs,
      trailing: gap.trailing,
      toNow: gap.toNow,
      folded: gap.folded,
      x,
      w,
      viewX,
      visible: rectVisible(viewX, w, width)
    };
  });
  return {
    window: win,
    msPerPx,
    scrollLeft,
    scrollTop,
    viewportWidth: width,
    viewportHeight,
    dataWidth,
    contentWidth,
    contentHeight: headerHeight + lanesInput.length * laneHeight,
    lanes,
    spans,
    tasks,
    messages,
    ticks,
    endSource,
    endMarker,
    messageCount,
    droppedMessageCount: droppedTotal,
    now,
    nowX: endMarkerX,
    nowViewX: endMarkerViewX,
    nowVisible: endMarker.visible,
    tzOffsetMinutes,
    truncatedTicks: truncated,
    unplacedTaskIds,
    gaps
  };
}
function countCandidatesBetween(list, fromExclusive, toExclusive, mode) {
  let count = 0;
  for (let index = fromExclusive + 1; index < toExclusive; index += 1) {
    const span = list[index];
    if (span === void 0) continue;
    if (mode === "both" && span.kind === "turn") continue;
    count += 1;
  }
  return count;
}
function spanRect(laneId, laneIndex, laneY, span, win, xAt, now, scrollLeft, viewportWidth) {
  const startRaw = num(span.start, win.start);
  const open = span.end === null || span.end === void 0;
  const endRaw = open ? Math.min(Math.max(now, startRaw), win.end) : Math.max(startRaw, num(span.end, startRaw));
  const x0 = clamp(startRaw, win.start, win.end);
  const x1 = clamp(endRaw, win.start, win.end);
  const x = xAt(x0);
  const w = Math.max(MIN_SPAN_PX, xAt(x1) - x);
  const viewX = x - scrollLeft;
  const isTurn = span.kind === "turn";
  const intersects = inWindow(startRaw, endRaw, win);
  return {
    laneId,
    laneIndex,
    kind: isTurn ? "turn" : "step",
    open,
    start: startRaw,
    end: endRaw,
    x,
    y: laneY + (isTurn ? ACTIVITY_TRACK_TOP : ACTIVITY_TRACK_TOP + (TURN_BAND_HEIGHT - STEP_BAR_HEIGHT) / 2),
    w,
    h: isTurn ? TURN_BAND_HEIGHT : STEP_BAR_HEIGHT,
    viewX,
    visible: intersects && viewX + w >= 0 && viewX <= viewportWidth,
    ...span.turn === void 0 ? {} : { turn: span.turn },
    ...span.step === void 0 ? {} : { step: span.step }
  };
}
function taskCardRect(task, laneId, laneIndex, laneY, win, xAt, dataWidth, scrollLeft, viewportWidth) {
  const history = task.history ?? [];
  const claimAt = claimInstant(history);
  let anchor = "live";
  let historyIndex = -1;
  let from = win.end;
  let to = win.end;
  let x = 0;
  const stillRunning = task.status === "pending" || task.status === "in_progress";
  let live = false;
  let w = TASK_BAR_MIN_WIDTH;
  if (history.length > 0) {
    anchor = "history";
    historyIndex = 0;
    from = num(history[0]?.time, win.start);
    to = from;
    for (const event of history) {
      const time = num(event.time, from);
      if (time > to) to = time;
    }
    if (stillRunning) {
      to = Math.max(to, win.end);
      live = true;
    }
    const x0 = clamp(from, win.start, win.end);
    const x1 = clamp(to, win.start, win.end);
    x = xAt(x0);
    w = Math.max(TASK_BAR_MIN_WIDTH, xAt(x1) - x);
  } else {
    x = Math.max(0, dataWidth - TASK_MARKER_WIDTH);
    w = TASK_MARKER_WIDTH;
  }
  const viewX = x - scrollLeft;
  const intersects = inWindow(from, to, win);
  const clippedLeft = intersects && from < win.start;
  const labelPlacement = taskLabelPlacement(anchor, w);
  const claimStart2 = claimAt === null ? null : clamp(claimAt, from, to);
  const claimOffset = claimStart2 === null ? Math.max(0, xAt(clamp(to, win.start, win.end)) - x) : xAt(clamp(claimStart2, win.start, win.end)) - x;
  const labelX = x;
  const labelW = labelPlacement === "none" ? 0 : w;
  return {
    laneId,
    laneIndex,
    task,
    anchor,
    at: from,
    durationMs: to - from,
    claimAt,
    claimOffset: Math.max(0, claimOffset),
    historyIndex,
    x,
    y: laneY + TASK_CARD_TOP,
    w,
    // `h` stays the CARD box; the bar carries its own height, so "the bar became
    // a 36px blob again" is a red test rather than a silent regression.
    h: TASK_CARD_HEIGHT,
    barY: laneY + TASK_CARD_TOP + TASK_BAR_TOP_OFFSET,
    barH: TASK_BAR_HEIGHT,
    viewX,
    visible: intersects && viewX + w >= 0 && viewX <= viewportWidth,
    clippedLeft,
    live: live || anchor === "live",
    labelPlacement,
    labelX: labelPlacement === "inside" ? x : labelX,
    labelY: laneY + TASK_CARD_TOP,
    labelW: labelPlacement === "inside" ? w : labelW,
    labelH: TASK_CARD_HEIGHT
  };
}

// src/client/ui/GanttChart.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var ZOOM_STEP = 1.5;
function lanePaint(token) {
  const name2 = token.trim();
  if (name2 === "") return "currentColor";
  if (name2.startsWith("var(") || name2.startsWith("color-mix(")) return name2;
  return `var(${name2})`;
}
var LANE_COLOR_FALLBACKS2 = LANE_COLOR_FALLBACKS;
var USER_COLOR = {
  bar: "--dsw-alias-bg-layer-1",
  on: "--dsw-alias-label-primary"
};
var SYSTEM_COLOR = {
  bar: "--dsw-alias-label-dimmed",
  on: "--dsw-alias-label-primary"
};
var UR_MARKER_RING_TOKENS = [
  "--dsw-alias-label-primary",
  "--dsw-alias-label-primary-inverted"
];
var UNASSIGNED_FALLBACK = {
  bar: "--dsw-static-blue-800",
  on: "--dsw-static-neutral-bluish-00",
  onLight: "--dsw-alias-label-primary"
};
function laneColor(lane, index) {
  const given = lane.color;
  if (given !== void 0 && typeof given.bar === "string" && given.bar !== "") {
    const on = lanePaint(given.on ?? "--dsw-alias-label-primary-inverted");
    return { bar: lanePaint(given.bar), on, onLight: given.onLight === void 0 ? on : lanePaint(given.onLight) };
  }
  const pick = (slot) => {
    const entry = LANE_COLOR_FALLBACKS2[slot % LANE_COLOR_FALLBACKS2.length];
    return {
      bar: lanePaint(entry.bar),
      on: lanePaint(entry.on),
      onLight: entry.onLight === void 0 ? lanePaint(entry.on) : lanePaint(entry.onLight)
    };
  };
  if (lane.role === "lead") return pick(0);
  if (lane.id === "unassigned" || lane.role === "unknown") {
    return {
      bar: lanePaint(UNASSIGNED_FALLBACK.bar),
      on: lanePaint(UNASSIGNED_FALLBACK.on),
      onLight: lanePaint(UNASSIGNED_FALLBACK.onLight ?? UNASSIGNED_FALLBACK.on)
    };
  }
  const position = Number.isFinite(index) && index > 0 ? Math.floor(index) : 1;
  return pick(1 + (position - 1) % (LANE_COLOR_FALLBACKS2.length - 1));
}
function GapBreakIcon() {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("svg", { width: "10", height: "10", viewBox: "0 0 12 12", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "path",
    {
      d: "M2 1v3.1l4 1.9-4 1.9V11M10 1v3.1L6 6l4 1.9V11",
      stroke: "currentColor",
      strokeWidth: "1.35",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }
  ) });
}
function gapSummaryText(gap) {
  const suffix = gap.trailing ? gap.toNow ? uiLabel("gapSuffixNow") : uiLabel("gapSuffixEnd") : "";
  if (gap.durationMs < 6e4) return uiLabel("gapCopyUnderMinute", { suffix });
  const duration = formatGapDuration(gap.durationMs, currentLocale());
  return uiLabel("gapCopy", { duration, suffix });
}
function gapRangeText(gap, tzOffsetMinutes) {
  const start = formatDateTime(gap.start, tzOffsetMinutes);
  if (!gap.trailing) return `${start} \u2192 ${formatDateTime(gap.end, tzOffsetMinutes)}`;
  const endWord = gap.toNow ? uiLabel("gapNow") : uiLabel("gapEnd");
  return `${start} \u2192 ${endWord} ${formatDateTime(gap.end, tzOffsetMinutes)}`;
}
function GapRecordRow({
  gap,
  onToggleGap,
  tzOffsetMinutes
}) {
  const folded = gap.folded;
  const summary = gapSummaryText(gap);
  const range = gapRangeText(gap, tzOffsetMinutes);
  const aria = uiLabel(folded ? "gapAriaFold" : "gapAriaOpen", { summary, range });
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: folded ? "dtg-gap-row" : "dtg-gap-row dtg-gap-row-open", "data-gap-id": gap.id, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-swatch", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dtg-gap-row-copy", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-row-title", children: summary }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-row-range", children: range })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "button",
      {
        type: "button",
        className: "dtg-gap-row-btn",
        "aria-expanded": !folded,
        "aria-label": aria,
        title: aria,
        onClick: () => onToggleGap(gap.id),
        children: folded ? uiLabel("gapExpand") : uiLabel("gapCollapse")
      }
    )
  ] });
}
function GapRecordStrip({
  gaps,
  onToggleGap,
  tzOffsetMinutes
}) {
  const totalMs = gaps.reduce((sum, gap) => sum + gap.durationMs, 0);
  const total = formatGapDuration(totalMs, currentLocale());
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-gap-strip", role: "region", "aria-label": uiLabel("gapMenuTitle"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-gap-strip-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(GapBreakIcon, {}),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-strip-title", children: uiLabel("gapMenuTitle") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-strip-total", children: uiLabel("gapTotal", { count: gaps.length, duration: total }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-gap-strip-list", children: gaps.map((gap) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(GapRecordRow, { gap, onToggleGap, tzOffsetMinutes }, gap.id)) })
  ] });
}
function GapHoverBody({
  gap,
  scheme,
  tzOffsetMinutes
}) {
  const expanded = !gap.folded;
  const summary = gapSummaryText(gap);
  const leftLabel = gap.trailing ? uiLabel("gapLastActivity") : uiLabel("gapLeave");
  const rightLabel = gap.trailing ? gap.toNow ? uiLabel("gapNow") : uiLabel("gapEnd") : uiLabel("gapResume");
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-gap-peek-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-popover-title", children: uiLabel("gapPeekTitle") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: expanded ? "dtg-gap-peek-state dtg-gap-peek-state-open" : "dtg-gap-peek-state", children: expanded ? uiLabel("gapPeekExpanded") : uiLabel("gapPeekFolded") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-gap-peek-summary", children: summary }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-gap-peek-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-peek-key", children: leftLabel }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-peek-val", children: formatDateTime(gap.start, tzOffsetMinutes) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-peek-key", children: rightLabel }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-peek-val", children: formatDateTime(gap.end, tzOffsetMinutes) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-peek-key", children: uiLabel("gapDurationLabel") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-peek-val", children: formatGapDuration(gap.durationMs, currentLocale()) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-peek-key", children: uiLabel("gapActionLabel") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-peek-val", children: expanded ? uiLabel("gapClickCollapse") : uiLabel("gapClickExpand") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-gap-peek-hint", children: expanded ? uiLabel("gapOpenHint") : scheme === "B" ? uiLabel("gapFoldHintB") : uiLabel("gapFoldHintA") })
  ] });
}
function GapMenu({
  anchor,
  plan,
  preferences,
  onChangePreferences,
  onToggleGap,
  onClose,
  tzOffsetMinutes
}) {
  const ref = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    const onPointer = (event) => {
      const target = event.target;
      if (target !== null && (ref.current?.contains(target) === true || anchor.contains(target))) return;
      onClose();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [anchor, onClose]);
  const rect = anchor.getBoundingClientRect();
  const MARGIN = 6;
  const MAX_W = 340;
  const MAX_H = 460;
  const space = overlaySpace(anchor);
  const boundsW = space.bounds.width;
  const boundsH = space.bounds.bottom - space.bounds.top;
  const relTop = rect.top - space.offsetY;
  const relLeft = rect.left - space.offsetX;
  const relBottom = relTop + rect.height;
  const width = Math.min(MAX_W, Math.max(160, boundsW - 2 * MARGIN));
  const roomBelow = boundsH - relBottom - 2 * MARGIN;
  const roomAbove = relTop - 2 * MARGIN;
  const flipAbove = roomBelow < Math.min(MAX_H, 260) && roomAbove > roomBelow;
  const room = Math.max(0, flipAbove ? roomAbove : roomBelow);
  const maxHeight = Math.max(120, Math.min(MAX_H, room));
  const maxLeft = Math.max(MARGIN, boundsW - width - MARGIN);
  const left = relLeft + width <= boundsW - MARGIN ? Math.max(MARGIN, relLeft) : maxLeft;
  const style = {
    left,
    top: flipAbove ? Math.max(MARGIN, relTop - MARGIN - Math.min(MAX_H, maxHeight)) : relBottom + MARGIN,
    width,
    maxHeight
  };
  const locale2 = currentLocale();
  const totalMs = plan.records.reduce((sum, gap) => sum + gap.durationMs, 0);
  const totalText = formatGapDuration(totalMs, locale2);
  const change = (next) => {
    onChangePreferences?.(normalizeGapPreferences({ ...preferences, ...next }));
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-gap-menu", role: "dialog", "aria-label": uiLabel("gapMenuTitle"), ref, style, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-gap-menu-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-menu-title", children: uiLabel("gapMenuTitle") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-menu-total", children: plan.records.length > 0 ? uiLabel("gapTotal", { count: plan.records.length, duration: totalText }) : uiLabel("gapEmpty") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-gap-settings", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "dtg-gap-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-field-label", children: uiLabel("gapRuleLabel") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "select",
          {
            className: "dtg-gap-select",
            "aria-label": uiLabel("gapRuleLabel"),
            value: String(preferences.rule),
            disabled: onChangePreferences === void 0,
            onChange: (event) => {
              const value = event.target.value;
              change({ rule: value === "all" ? "all" : Number(value) });
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "all", children: uiLabel("gapRuleAll") }),
              [2, 4, 8].map((hours) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: String(hours), children: uiLabel("gapRuleHours", { hours }) }, hours))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "dtg-gap-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-field-label", children: uiLabel("gapSchemeLabel") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "select",
          {
            className: "dtg-gap-select",
            "aria-label": uiLabel("gapSchemeLabel"),
            value: preferences.scheme,
            disabled: onChangePreferences === void 0,
            onChange: (event) => {
              const value = event.target.value === "B" ? "B" : "A";
              change({ scheme: value });
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "A", children: uiLabel("gapSchemeA") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "B", children: uiLabel("gapSchemeB") })
            ]
          }
        )
      ] })
    ] }),
    preferences.scheme === "A" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-gap-menu-list", children: plan.records.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-gap-empty", children: uiLabel("gapEmpty") }) : plan.records.map((gap) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(GapRecordRow, { gap, onToggleGap, tzOffsetMinutes }, gap.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-gap-menu-note", children: uiLabel("gapStripNote") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-gap-menu-hint", children: uiLabel("gapSettingsHint") })
  ] });
}
function GanttChart(props) {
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
    onFollowChange
  } = props;
  const scrollRef = (0, import_react.useRef)(null);
  const rootRef = (0, import_react.useRef)(null);
  const frameRef = (0, import_react.useRef)(0);
  const pendingScrollLeft = (0, import_react.useRef)(null);
  const [viewport, setViewport] = (0, import_react.useState)({ width: 0, height: 0 });
  const [scroll, setScroll] = (0, import_react.useState)({ left: 0, top: 0 });
  const [msPerPx, setMsPerPx] = (0, import_react.useState)(null);
  const [legendOpen, setLegendOpen] = (0, import_react.useState)(false);
  const gapPrefs = normalizeGapPreferences(gapPreferences ?? DEFAULT_GAP_PREFERENCES);
  const gapSource = gapSourceData ?? data;
  const [expandedGapIds, setExpandedGapIds] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
  const [expandedScale, setExpandedScale] = (0, import_react.useState)(null);
  const [hoveredGap, setHoveredGap] = (0, import_react.useState)(null);
  const pendingRevealGap = (0, import_react.useRef)(null);
  const pendingFocusGap = (0, import_react.useRef)(null);
  const suppressGapPeek = (0, import_react.useRef)(false);
  const suppressGapPeekTimer = (0, import_react.useRef)(null);
  const [fitLatch, setFitLatch] = (0, import_react.useState)(null);
  const [anchorStart, setAnchorStart] = (0, import_react.useState)(null);
  const anchorKey = `${Math.max(1, viewport.width)}|${windowSpanMs ?? "all"}|${follow === true ? "on" : "off"}`;
  const [hoveredPopover, setHoveredPopover] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
    const el = scrollRef.current;
    if (el === null) return;
    const onScroll2 = () => {
      setHoveredPopover((previous) => {
        if (previous === null) return null;
        const found = el.contains(previous.anchor) ? previous.anchor : null;
        return found === null ? null : previous;
      });
      setHoveredGap(null);
    };
    el.addEventListener("scroll", onScroll2, { passive: true });
    return () => el.removeEventListener("scroll", onScroll2);
  }, []);
  const win = (0, import_react.useMemo)(
    () => computeWindow(data, now, windowSpanMs, anchorStart),
    [data, now, windowSpanMs, anchorStart]
  );
  const live = data.live !== false;
  const followActive = follow === true;
  const gapPlan = (0, import_react.useMemo)(
    () => planGapFolds(gapSource, win, {
      rule: gapPrefs.rule,
      scheme: gapPrefs.scheme,
      expandedIds: expandedGapIds,
      now,
      live: win.live
    }),
    [gapSource, win, gapPrefs.rule, gapPrefs.scheme, expandedGapIds, now]
  );
  const fittedMsPerPx = fitMsPerPxWithGaps(win.durationMs, gapPlan, Math.max(1, viewport.width));
  const anchorKeyRef = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    const span = typeof windowSpanMs === "number" && windowSpanMs > 0 ? windowSpanMs : null;
    if (!followActive || span === null) {
      anchorKeyRef.current = anchorKey;
      setAnchorStart(null);
      return;
    }
    if (anchorKeyRef.current === anchorKey) return;
    anchorKeyRef.current = anchorKey;
    setAnchorStart(effectiveWindowStart(now, span, dataExtent(data, win.start).start));
  }, [anchorKey, followActive, windowSpanMs, now]);
  const foldKey = `${gapPrefs.rule}|${gapPrefs.scheme}`;
  const fitKey = { width: Math.max(1, viewport.width), span: windowSpanMs ?? null, foldKey };
  (0, import_react.useEffect)(() => {
    if (!followActive || msPerPx !== null) {
      setFitLatch(null);
      return;
    }
    setFitLatch(
      (previous) => previous !== null && previous.width === fitKey.width && previous.span === fitKey.span && previous.foldKey === fitKey.foldKey ? previous : { width: fitKey.width, span: fitKey.span, foldKey: fitKey.foldKey, msPerPx: fittedMsPerPx }
    );
  });
  const baseMsPerPx = msPerPx ?? (followActive && fitLatch !== null ? fitLatch.msPerPx : fittedMsPerPx);
  const effectiveMsPerPx = expandedScale ?? baseMsPerPx;
  const tzOffsetMinutes = -new Date(now).getTimezoneOffset();
  const laneColors = (0, import_react.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    data.lanes.forEach((lane, index) => map.set(lane.id, laneColor(lane, index)));
    return map;
  }, [data]);
  const laneIdOf = (0, import_react.useMemo)(() => speakerLaneMapper(data.lanes), [data]);
  const laneNameOf = (0, import_react.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const lane of data.lanes) map.set(lane.id, lane.name);
    return map;
  }, [data]);
  const markerCount = data.lanes.reduce((total, lane) => total + (lane.messages?.length ?? 0), 0);
  const waitBandCount = data.lanes.reduce((total, lane) => total + (lane.waits?.length ?? 0), 0);
  const userPaint = (0, import_react.useMemo)(() => ({ bar: lanePaint(USER_COLOR.bar), on: lanePaint(USER_COLOR.on) }), []);
  const systemPaint = (0, import_react.useMemo)(() => ({ bar: lanePaint(SYSTEM_COLOR.bar), on: lanePaint(SYSTEM_COLOR.on) }), []);
  const layout = (0, import_react.useMemo)(
    () => layoutTimeline(
      data,
      {
        width: Math.max(1, viewport.width),
        height: viewport.height,
        laneHeight: DEFAULT_LANE_HEIGHT,
        headerHeight: DEFAULT_HEADER_HEIGHT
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
          source: gapSource
        }
      }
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
      gapSource
    ]
  );
  const suppressGapPeekBriefly = (0, import_react.useCallback)(() => {
    suppressGapPeek.current = true;
    if (suppressGapPeekTimer.current !== null) clearTimeout(suppressGapPeekTimer.current);
    suppressGapPeekTimer.current = setTimeout(() => {
      suppressGapPeek.current = false;
      suppressGapPeekTimer.current = null;
    }, 180);
  }, []);
  (0, import_react.useEffect)(
    () => () => {
      if (suppressGapPeekTimer.current !== null) clearTimeout(suppressGapPeekTimer.current);
    },
    []
  );
  const openGapHover = (0, import_react.useCallback)((gapId, anchor) => {
    if (suppressGapPeek.current) return;
    setHoveredPopover(null);
    const isChip = anchor.hasAttribute("data-gap-chip");
    const chip = isChip ? anchor : rootRef.current?.querySelector(`[data-gap-chip="${gapId.replace(/"/g, "")}"]`) ?? anchor;
    setHoveredGap({ anchor: chip, gapId });
  }, []);
  const closeGapHover = (0, import_react.useCallback)(() => setHoveredGap(null), []);
  const toggleGap = (0, import_react.useCallback)(
    (gapId) => {
      setHoveredGap(null);
      setHoveredPopover(null);
      suppressGapPeekBriefly();
      const active = typeof document === "undefined" ? null : document.activeElement;
      const fromChartControl = active !== null && (active.hasAttribute("data-gap-band") || active.hasAttribute("data-gap-chip") || active.hasAttribute("data-gap-open"));
      pendingFocusGap.current = fromChartControl ? gapId : null;
      if (expandedGapIds.has(gapId)) {
        const next2 = new Set(expandedGapIds);
        next2.delete(gapId);
        setExpandedGapIds(next2);
        if (next2.size === 0) {
          setExpandedScale(null);
          if (msPerPx === null) setFitLatch(null);
        }
        return;
      }
      const next = new Set(expandedGapIds);
      next.add(gapId);
      setExpandedGapIds(next);
      if (expandedScale === null) setExpandedScale(baseMsPerPx);
      pendingRevealGap.current = gapId;
      if (followActive && live) onFollowChange?.(false);
    },
    [expandedGapIds, expandedScale, baseMsPerPx, msPerPx, followActive, live, onFollowChange, suppressGapPeekBriefly]
  );
  const gapResetKey = `${data.sessionId}|${gapPrefs.rule}|${windowSpanMs ?? "all"}`;
  const gapResetRef = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    if (gapResetRef.current === null) {
      gapResetRef.current = gapResetKey;
      return;
    }
    if (gapResetRef.current === gapResetKey) return;
    gapResetRef.current = gapResetKey;
    setExpandedGapIds(/* @__PURE__ */ new Set());
    setExpandedScale(null);
    pendingRevealGap.current = null;
    pendingFocusGap.current = null;
    setHoveredGap(null);
  }, [gapResetKey]);
  const syncScroll = (0, import_react.useCallback)(
    () => {
      const el = scrollRef.current;
      if (el === null) return;
      const top = el.scrollTop;
      const left = el.scrollLeft;
      setScroll((prev) => prev.left === left && prev.top === top ? prev : { left, top });
    },
    []
  );
  (0, import_react.useEffect)(() => {
    const el = scrollRef.current;
    if (el === null) return;
    const apply2 = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      setViewport(
        (prev) => prev.width === width && prev.height === height ? prev : { width, height }
      );
    };
    apply2();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", apply2);
      return () => window.removeEventListener("resize", apply2);
    }
    const observer = new ResizeObserver(apply2);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  (0, import_react.useEffect)(() => {
    if (follow !== true) return;
    const { scrollTo } = shouldFollowScroll({
      follow: true,
      live: isLiveBoard(data),
      nowX: layout.nowX,
      viewportWidth: viewport.width,
      contentWidth: layout.contentWidth,
      scrollLeft: scroll.left
    });
    if (scrollTo === null) return;
    setScroll((previous) => previous.left === scrollTo ? previous : { ...previous, left: scrollTo });
    const el = scrollRef.current;
    if (el !== null) {
      el.scrollLeft = scrollTo;
      syncScroll();
    }
  }, [follow, data, layout.nowX, layout.contentWidth, viewport.width, scroll.left, syncScroll, recenterKey]);
  const onScroll = (0, import_react.useCallback)(() => {
    if (frameRef.current !== 0) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      syncScroll();
    });
  }, [syncScroll]);
  (0, import_react.useEffect)(
    () => () => {
      if (frameRef.current !== 0) cancelAnimationFrame(frameRef.current);
    },
    []
  );
  (0, import_react.useLayoutEffect)(() => {
    const id = pendingRevealGap.current;
    if (id === null) return;
    const gap = layout.gaps.find((entry) => entry.id === id);
    if (gap === void 0 || gap.folded) return;
    pendingRevealGap.current = null;
    const el = scrollRef.current;
    if (el === null) return;
    const viewLeft = el.scrollLeft;
    const viewRight = viewLeft + viewport.width;
    if (gap.x < viewLeft + 2 || gap.x + gap.w > viewRight - 2) {
      const maxScroll = Math.max(0, layout.contentWidth - viewport.width);
      const target = clamp(gap.x - Math.min(24, viewport.width / 6), 0, maxScroll);
      if (Math.abs(target - el.scrollLeft) > 0.5) {
        el.scrollLeft = target;
        syncScroll();
      }
    }
  }, [layout, viewport.width, syncScroll]);
  (0, import_react.useLayoutEffect)(() => {
    const id = pendingFocusGap.current;
    if (id === null) return;
    const query = expandedGapIds.has(id) ? `[data-gap-open="${id}"]` : `[data-gap-band="${id}"], [data-gap-chip="${id}"]`;
    const target = rootRef.current?.querySelector(query) ?? null;
    if (target === null) return;
    pendingFocusGap.current = null;
    suppressGapPeekBriefly();
    target.focus({ preventScroll: true });
  }, [layout, expandedGapIds, suppressGapPeekBriefly]);
  const applyZoom = (0, import_react.useCallback)(
    (requested, cursorX) => {
      const el = scrollRef.current;
      const next = clampZoomMsPerPx(requested, effectiveMsPerPx);
      if (next === effectiveMsPerPx) return;
      if (el !== null) {
        const before = buildGapTimeMap(gapPlan, win, effectiveMsPerPx);
        const after = buildGapTimeMap(gapPlan, win, next);
        const timeAtCursor = before.timeAtX(el.scrollLeft + cursorX);
        pendingScrollLeft.current = Math.max(0, after.xOf(timeAtCursor) - cursorX);
      }
      setMsPerPx(next);
      setExpandedScale(null);
    },
    [effectiveMsPerPx, gapPlan, win]
  );
  (0, import_react.useLayoutEffect)(() => {
    const el = scrollRef.current;
    const pending = pendingScrollLeft.current;
    if (el === null || pending === null) return;
    pendingScrollLeft.current = null;
    el.scrollLeft = pending;
    syncScroll();
  }, [effectiveMsPerPx, syncScroll]);
  (0, import_react.useEffect)(() => {
    const el = scrollRef.current;
    if (el === null) return;
    const handler = (event) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      const factor = event.deltaY > 0 ? ZOOM_STEP : 1 / ZOOM_STEP;
      applyZoom(effectiveMsPerPx * factor, event.clientX - rect.left);
    };
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, [applyZoom, effectiveMsPerPx]);
  const zoomByButton = (0, import_react.useCallback)(
    (factor) => {
      const el = scrollRef.current;
      applyZoom(effectiveMsPerPx * factor, el === null ? 0 : el.clientWidth / 2);
    },
    [applyZoom, effectiveMsPerPx]
  );
  const waitBands = (0, import_react.useMemo)(() => {
    const out = [];
    const laneWindow = { start: layout.window.start, end: layout.window.end };
    const timeToX = buildGapTimeMap(gapPlan, layout.window, layout.msPerPx).xOf;
    data.lanes.forEach((lane, index) => {
      const waits = lane.waits;
      if (waits === void 0 || waits.length === 0) return;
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
          timeToX
        })
      );
    });
    return out;
  }, [data, gapPlan, layout.window, layout.msPerPx, viewport.width, scroll.left]);
  const isPopoverAnchor = (0, import_react.useCallback)(
    (element) => element !== null && element === hoveredPopover?.anchor,
    [hoveredPopover]
  );
  const endMarker = layout.endMarker;
  const chartAria = `${uiLabel("chartAria", {
    lanes: layout.lanes.length,
    tasks: layout.tasks.length,
    from: formatDateTime(win.start, tzOffsetMinutes),
    to: formatDateTime(win.end, tzOffsetMinutes)
  })}${live ? "" : `, ${uiLabel("frozenHint")}`}`;
  const drawnPerLane = (box) => box.lane.tasks.length;
  const visibleFoldedGaps = layout.gaps.filter((gap) => gap.folded && gap.visible);
  const expandedGaps = layout.gaps.filter((gap) => !gap.folded);
  const hoveredGapRecord = hoveredGap === null ? void 0 : gapPlan.records.find((gap) => gap.id === hoveredGap.gapId);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "div",
    {
      ref: rootRef,
      className: ["dtg-chart", visible ? "" : "dtg-paused", live ? "" : "dtg-frozen"].filter(Boolean).join(" "),
      role: "group",
      "aria-label": chartAria,
      "data-dsh-task-gantt": "",
      "data-dtg-live": live ? "true" : "false",
      "data-gap-scheme": gapPrefs.scheme,
      children: [
        gapPrefs.scheme === "B" && gapPlan.records.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          GapRecordStrip,
          {
            gaps: gapPlan.records,
            onToggleGap: toggleGap,
            tzOffsetMinutes
          }
        ) : null,
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-heads", style: { width: LANE_HEAD_WIDTH }, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "div",
            {
              className: "dtg-heads-inner",
              style: { transform: `translateY(${-layout.scrollTop}px)` },
              role: "list",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-head-corner", style: { height: DEFAULT_HEADER_HEIGHT }, role: "presentation", children: uiLabel("activityLabel") }),
                layout.lanes.map((lane) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  LaneHead,
                  {
                    box: lane,
                    tzOffsetMinutes,
                    drawnTasks: drawnPerLane(lane),
                    color: laneColors.get(lane.laneId),
                    navigate
                  },
                  lane.laneId
                ))
              ]
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "div",
            {
              className: "dtg-scroll",
              ref: scrollRef,
              onScroll,
              tabIndex: 0,
              "aria-label": uiLabel("zoomHint"),
              children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                "div",
                {
                  className: "dtg-canvas",
                  style: { width: layout.contentWidth, height: layout.contentHeight },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      Axis,
                      {
                        layout,
                        tzOffsetMinutes,
                        live,
                        onJumpToNow,
                        gaps: layout.gaps,
                        gapScheme: gapPrefs.scheme,
                        onGapToggle: toggleGap,
                        onGapHover: openGapHover,
                        onGapLeave: closeGapHover
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-layer", "aria-hidden": "true", children: [
                      layout.lanes.map((lane) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "span",
                        {
                          className: lane.index % 2 === 1 ? "dtg-lane-bg dtg-lane-bg-alt" : "dtg-lane-bg",
                          style: { top: lane.y, width: layout.dataWidth, height: lane.height }
                        },
                        lane.laneId
                      )),
                      expandedGaps.filter((gap) => gap.visible).map((gap) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "span",
                        {
                          className: "dtg-gap-open-bg",
                          style: {
                            left: gap.x,
                            width: gap.w,
                            top: DEFAULT_HEADER_HEIGHT,
                            height: Math.max(0, layout.contentHeight - DEFAULT_HEADER_HEIGHT)
                          }
                        },
                        `gap-open-bg:${gap.id}`
                      )),
                      layout.ticks.filter((tick) => tick.x <= layout.dataWidth + 1e-6).map((tick) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "span",
                        {
                          className: tick.major ? "dtg-gridline dtg-gridline-major" : "dtg-gridline",
                          style: { left: tick.x, height: layout.contentHeight }
                        },
                        `grid:${tick.time}`
                      )),
                      waitBands.map((band) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(WaitBand, { band }, `wait:${band.laneId}:${band.start}:${band.end ?? "open"}`)),
                      layout.spans.map(
                        (span, index) => span.kind === "turn" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SpanBar, { span, color: laneColors.get(span.laneId) }, `turn:${index}:${spanKey(span)}`) : null
                      ),
                      layout.spans.map(
                        (span, index) => span.kind === "step" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SpanBar, { span, color: laneColors.get(span.laneId) }, `step:${index}:${spanKey(span)}`) : null
                      ),
                      layout.messages.map((marker) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        MessageMarker,
                        {
                          marker,
                          laneName: laneNameOf.get(marker.laneId) ?? marker.laneId,
                          paint: markerPaint(marker, laneColors, laneIdOf, userPaint, systemPaint),
                          selected: marker.key === selectedMessageKey,
                          onSelect: onSelectMessage,
                          tzOffsetMinutes,
                          onHoverChange: (element) => {
                            if (element === null) {
                              setHoveredPopover(null);
                              return;
                            }
                            setHoveredGap(null);
                            const resolved = markerPaint(marker, laneColors, laneIdOf, userPaint, systemPaint);
                            const questionDetail = marker.question;
                            setHoveredPopover({
                              anchor: element,
                              kind: "message",
                              message: marker.kind === "question" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                                QuestionPopoverBody,
                                {
                                  laneName: laneNameOf.get(marker.laneId) ?? marker.laneId,
                                  when: formatDateTime(marker.time, tzOffsetMinutes),
                                  question: questionDetail
                                }
                              ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                                MessagePopoverBody,
                                {
                                  kind: marker.kind,
                                  route: `${uiLabel(messageRouteKey(marker.kind, resolved.direction === "outgoing"))} ${resolved.peerName}`,
                                  when: formatDateTime(marker.time, tzOffsetMinutes),
                                  preview: marker.preview ?? ""
                                }
                              )
                            });
                          },
                          isPopoverAnchor
                        },
                        `msg:${marker.key}`
                      )),
                      endMarker !== null && endMarker.visible ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "span",
                        {
                          className: live ? "dtg-now" : "dtg-now dtg-now-ended",
                          style: { left: endMarker.x }
                        }
                      ) : null
                    ] }),
                    layout.tasks.map((rect) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                      TaskCard,
                      {
                        rect,
                        selected: rect.task.id === selectedTaskId,
                        onSelectTask,
                        tzOffsetMinutes,
                        msPerPx: layout.msPerPx,
                        color: laneColors.get(rect.laneId),
                        onHoverChange: (element) => {
                          if (element !== null) setHoveredGap(null);
                          setHoveredPopover(element === null ? null : { anchor: element, kind: "task", taskId: rect.task.id });
                        },
                        isPopoverAnchor
                      },
                      `${rect.task.id}@${rect.laneIndex}`
                    )),
                    layout.lanes.map(
                      (lane) => lane.lane.spans.length === 0 && lane.lane.tasks.length === 0 && (lane.lane.messages?.length ?? 0) === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "span",
                        {
                          className: "dtg-empty-lane",
                          style: { left: 6, top: lane.y + 20 },
                          children: t("noTask")
                        },
                        `empty:${lane.laneId}`
                      ) : null
                    ),
                    visibleFoldedGaps.map((gap) => {
                      const summary = gapSummaryText(gap);
                      const range = gapRangeText(gap, tzOffsetMinutes);
                      const aria = uiLabel(gap.folded ? "gapAriaFold" : "gapAriaOpen", { summary, range });
                      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                        "button",
                        {
                          type: "button",
                          className: gapPrefs.scheme === "A" ? "dtg-gap-band dtg-gap-band-a" : "dtg-gap-band dtg-gap-band-b",
                          "data-gap-band": gap.id,
                          "aria-expanded": false,
                          "aria-label": aria,
                          style: {
                            left: gap.x,
                            width: gap.w,
                            top: DEFAULT_HEADER_HEIGHT,
                            height: Math.max(0, layout.contentHeight - DEFAULT_HEADER_HEIGHT)
                          },
                          onClick: () => toggleGap(gap.id),
                          onMouseEnter: (event) => openGapHover(gap.id, event.currentTarget),
                          onMouseLeave: closeGapHover,
                          onFocus: (event) => openGapHover(gap.id, event.currentTarget),
                          onBlur: closeGapHover,
                          children: gapPrefs.scheme === "A" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-label", children: summary }) : null
                        },
                        `gap-band:${gap.id}`
                      );
                    }),
                    expandedGaps.filter((gap) => gap.x + gap.w >= scroll.left - 80 && gap.x <= scroll.left + viewport.width + 80).map((gap) => {
                      const summary = gapSummaryText(gap);
                      const range = gapRangeText(gap, tzOffsetMinutes);
                      const aria = uiLabel(gap.folded ? "gapAriaFold" : "gapAriaOpen", { summary, range });
                      const width = Math.min(300, Math.max(58, gap.w - 12));
                      const left = Math.max(0, Math.min(gap.x + 6, Math.max(0, layout.contentWidth - width - 4)));
                      return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                        "button",
                        {
                          type: "button",
                          className: "dtg-gap-open-pill",
                          "data-gap-open": gap.id,
                          "aria-expanded": true,
                          "aria-label": aria,
                          style: {
                            left,
                            width,
                            top: DEFAULT_HEADER_HEIGHT + 6
                          },
                          onClick: () => toggleGap(gap.id),
                          onMouseEnter: (event) => openGapHover(gap.id, event.currentTarget),
                          onMouseLeave: closeGapHover,
                          onFocus: (event) => openGapHover(gap.id, event.currentTarget),
                          onBlur: closeGapHover,
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-open-text", children: summary }),
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-gap-open-action", children: uiLabel("gapCollapse") })
                          ]
                        },
                        `gap-open:${gap.id}`
                      );
                    })
                  ]
                }
              )
            }
          )
        ] }),
        hoveredGap !== null && hoveredGapRecord !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(HoverPopover, { anchor: hoveredGap.anchor, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          GapHoverBody,
          {
            gap: hoveredGapRecord,
            scheme: gapPrefs.scheme,
            tzOffsetMinutes
          }
        ) }) : null,
        hoveredPopover === null ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(HoverPopover, { anchor: hoveredPopover.anchor, children: hoveredPopover.kind === "message" ? hoveredPopover.message : (() => {
          const live2 = layout.tasks.find((rect) => rect.task.id === hoveredPopover.taskId)?.task;
          const task = live2 ?? data.tasks.find((candidate) => candidate.id === hoveredPopover.taskId);
          return task === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TaskPopoverBody, { task, tzOffsetMinutes, now });
        })() }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "dtg-foot-btn",
              onClick: () => zoomByButton(1 / ZOOM_STEP),
              title: uiLabel("zoomOut"),
              "aria-label": uiLabel("zoomOut"),
              children: "\u2212"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "dtg-foot-btn",
              onClick: () => {
                setMsPerPx(null);
                setExpandedScale(null);
                setFitLatch(null);
              },
              title: uiLabel("zoomReset"),
              "aria-label": uiLabel("zoomReset"),
              children: "\u2922"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "dtg-foot-btn",
              onClick: () => zoomByButton(ZOOM_STEP),
              title: uiLabel("zoomIn"),
              "aria-label": uiLabel("zoomIn"),
              children: "+"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-zoom-readout", title: uiLabel("zoomHint"), children: uiLabel("zoomLevel", {
            seconds: (effectiveMsPerPx / 1e3).toFixed(effectiveMsPerPx < 1e3 ? 2 : 0)
          }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-spacer" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "dtg-foot-btn dtg-foot-legend",
              onClick: () => setLegendOpen((open) => !open),
              "aria-expanded": legendOpen,
              "aria-haspopup": "dialog",
              title: uiLabel("legendHint"),
              children: uiLabel("legendButton")
            }
          )
        ] }),
        legendOpen ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          LegendPopover,
          {
            markerCount,
            waitBandCount,
            gapCount: gapPlan.records.length,
            unplaced: layout.unplacedTaskIds.length,
            live,
            onClose: () => setLegendOpen(false)
          }
        ) : null,
        gapMenuOpen === true && gapMenuAnchor?.current != null ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          GapMenu,
          {
            anchor: gapMenuAnchor.current,
            plan: gapPlan,
            preferences: gapPrefs,
            onChangePreferences: onChangeGapPreferences,
            onToggleGap: toggleGap,
            onClose: onCloseGapMenu ?? (() => void 0),
            tzOffsetMinutes
          }
        ) : null
      ]
    }
  );
}
function spanKey(span) {
  return `${span.laneId}:${span.kind}:${span.start}:${span.end}:${span.turn ?? ""}:${span.step ?? ""}`;
}
function statusText(status) {
  if (status === void 0) return "\u2014";
  return status === "pending" || status === "in_progress" || status === "completed" || status === "deleted" ? taskStatusText(status) : memberStatusText(status);
}
function LaneHead({
  box,
  tzOffsetMinutes,
  drawnTasks,
  color,
  navigate
}) {
  const lane = box.lane;
  const status = lane.status ?? "idle";
  const activity = laneActivity(lane);
  const working = activity.working;
  const activityTip = activityTooltip(activity);
  const statusTitle = activityTip === null ? void 0 : activityTip.detail === null ? uiLabel(activityTip.fullKey) : `${uiLabel(activityTip.fullKey)}\uFF1A${activityTip.detail}`;
  const ink = `dtg-ink dtg-ink-${status}`;
  const spans = lane.spans.length;
  const messages = lane.messages?.length ?? 0;
  const navigation = lane.navigation;
  const navigable = navigation !== void 0 && navigate !== void 0;
  const aria = navigable ? `${uiLabel("laneAria", { name: lane.name, status: statusText(status), tasks: drawnTasks, spans })}, ${t("openSession")}` : uiLabel("laneAria", { name: lane.name, status: statusText(status), tasks: drawnTasks, spans });
  const detail = [
    lane.name,
    roleText(lane.role),
    statusText(status),
    lane.model ?? "",
    lane.createdAt === void 0 ? "" : formatDateTime(lane.createdAt, tzOffsetMinutes),
    lane.error ?? "",
    /** FULL phrasing here on purpose: the head row is compact, the tooltip is not. */
    messages > 0 && drawnTasks > 0 ? uiLabel("countsFullLabel", { tasks: drawnTasks, messages }) : messages > 0 ? uiLabel("messageCountLabel", { count: messages }) : drawnTasks > 0 ? `${drawnTasks} ${uiLabel("tasksLabel")}` : "",
    navigable ? t("openSession") : t("noSession")
  ].filter((part) => part !== "").join(" \xB7 ");
  const rowStyle = {
    height: box.height,
    ...color === void 0 ? {} : { borderLeftColor: color.bar }
  };
  const body = /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-head-top", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "span",
        {
          className: "dtg-head-name",
          title: lane.name,
          style: color === void 0 ? void 0 : { background: color.bar, color: lanePaint(color.on) },
          children: lane.name
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: ink, "aria-hidden": "true", children: working ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-glyph", children: STATUS_GLYPH[status] ?? "\xB7" }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-head-meta", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "span",
      {
        className: "dtg-head-meta-text",
        title: messages > 0 ? uiLabel("messageCountLabel", { count: messages }) : void 0,
        children: [
          drawnTasks > 0 ? `${drawnTasks} ${uiLabel("tasksLabel")}` : null,
          messages > 0 ? `\u2709 ${messages}` : null
        ].filter((part) => part !== null).join(" \xB7 ")
      }
    ) }),
    activity.statusKey === null ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-head-activity", title: statusTitle, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-head-status", "aria-hidden": "true", children: uiLabel(activity.statusKey) }) })
  ] });
  const rowClass = status === "idle" ? "dtg-head-row dtg-head-row-idle" : "dtg-head-row";
  if (!navigable || navigation === void 0) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: rowClass, style: rowStyle, role: "listitem", "aria-label": aria, title: detail, children: body });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: rowClass, style: rowStyle, role: "listitem", "aria-label": aria, title: detail, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "button",
    {
      type: "button",
      className: "dsh-task-gantt-lane-head-navigable dtg-head-btn",
      style: { height: box.height - 2 },
      title: detail,
      "aria-label": `${lane.name}: ${t("openSession")}`,
      onClick: () => {
        try {
          navigate(navigation);
        } catch {
        }
      },
      children: body
    }
  ) });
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
  onGapLeave
}) {
  const marker = layout.endMarker;
  const flipLabel = marker !== null && marker.x > layout.contentWidth - 60;
  const nowHeadHidden = gaps.some((gap) => gap.trailing && gap.folded);
  const locale2 = currentLocale();
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-axis", style: { height: DEFAULT_HEADER_HEIGHT, width: layout.contentWidth }, children: [
    gaps.filter((gap) => gap.folded && gap.visible).map((gap) => {
      const chipWidth = gapScheme === "A" ? Math.min(44, Math.max(18, gap.w - 4)) : 18;
      const left = gap.x + Math.max(0, (gap.w - chipWidth) / 2);
      const summary = gapSummaryText(gap);
      const range = gapRangeText(gap, tzOffsetMinutes);
      const aria = uiLabel("gapAriaFold", { summary, range });
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          type: "button",
          className: gapScheme === "A" ? "dtg-gap-chip dtg-gap-chip-a" : "dtg-gap-chip dtg-gap-chip-b",
          "data-gap-chip": gap.id,
          "aria-expanded": false,
          "aria-label": aria,
          style: { left, width: chipWidth },
          onClick: () => onGapToggle(gap.id),
          onMouseEnter: (event) => onGapHover(gap.id, event.currentTarget),
          onMouseLeave: onGapLeave,
          onFocus: (event) => onGapHover(gap.id, event.currentTarget),
          onBlur: onGapLeave,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(GapBreakIcon, {}),
            gapScheme === "A" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: formatGapCompact(gap.durationMs, locale2) }) : null
          ]
        },
        `gap-chip:${gap.id}`
      );
    }),
    layout.ticks.map((tick) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "span",
      {
        className: tick.major ? "dtg-tick dtg-tick-major" : "dtg-tick",
        style: { left: tick.x },
        children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "span",
          {
            className: tick.x > layout.contentWidth - 60 ? "dtg-tick-label dtg-tick-label-flip" : "dtg-tick-label",
            children: tick.label
          }
        )
      },
      `tick:${tick.time}`
    )),
    marker === null || !marker.visible || nowHeadHidden ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "button",
      {
        type: "button",
        className: live ? "dtg-now-head" : "dtg-now-head dtg-now-head-ended",
        style: { left: marker.x, ...flipLabel ? { transform: "translateX(-100%)" } : {} },
        onClick: () => onJumpToNow?.(),
        title: live ? `${uiLabel("jumpToNow")} \xB7 ${formatDateTime(marker.time, tzOffsetMinutes)}` : `${uiLabel("endedLabel")} ${formatDateTime(marker.time, tzOffsetMinutes)}`,
        "aria-label": live ? `${uiLabel("jumpToNow")} \xB7 ${formatDateTime(marker.time, tzOffsetMinutes)}` : `${uiLabel("endedLabel")} ${formatDateTime(marker.time, tzOffsetMinutes)}`,
        children: live ? `${uiLabel("nowLabel")} \xB7 ${formatClock(marker.time, tzOffsetMinutes, { seconds: false })}` : `${uiLabel("endedLabel")} \xB7 ${formatClock(marker.time, tzOffsetMinutes, { seconds: false })}`
      }
    )
  ] });
}
function SpanBar({ span, color }) {
  const classes = ["dtg-step"];
  if (span.kind === "turn") classes[0] = "dtg-turn";
  else if (span.open) classes.push("dtg-step-open", "dtg-span-open");
  const style = {
    left: span.x,
    top: span.y,
    width: span.w,
    height: span.h,
    ...color === void 0 ? {} : { background: color.bar }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: classes.join(" "), style, title: spanTitle(span) });
}
function WaitBand({ band }) {
  const classes = ["dtg-wait"];
  if (band.open) classes.push("dtg-wait-open");
  else if (band.timedOut === true) classes.push("dtg-wait-timeout");
  else if (band.timedOut === false) classes.push("dtg-wait-woken");
  else classes.push("dtg-wait-unknown");
  const seconds = band.end === null ? null : Math.round((band.end - band.start) / 1e3);
  const outcome = band.open ? uiLabel("waitOutcomeOpen") : band.timedOut === true ? uiLabel("waitOutcomeTimedOut") : band.timedOut === false ? uiLabel("waitOutcomeWoken") : uiLabel("waitOutcomeUnknown");
  const from = formatDateTime(band.start, -new Date(band.start).getTimezoneOffset());
  const label = seconds === null ? uiLabel("waitAriaOpen", { from, outcome }) : uiLabel("waitAria", { from, duration: uiLabel("waitSeconds", { count: seconds }), outcome });
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "span",
    {
      className: classes.join(" "),
      style: { left: band.x, top: band.y, width: band.w, height: band.h },
      title: label,
      "aria-label": label,
      "data-lane-wait": band.laneId,
      "data-wait-open": band.open ? "true" : "false",
      "data-wait-outcome": band.open ? "open" : band.timedOut === true ? "timeout" : band.timedOut === false ? "woken" : "unknown",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-wait-cap dtg-wait-cap-start", "aria-hidden": "true" }),
        band.open ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-wait-cap dtg-wait-cap-end", "aria-hidden": "true" })
      ]
    }
  );
}
function spanTitle(span) {
  const head = span.open ? `${span.kind} \xB7 ${uiLabel("spanOpen")}` : span.kind;
  const parts = [head];
  if (span.turn !== void 0) parts.push(`turn ${span.turn}`);
  if (span.step !== void 0) parts.push(`step ${span.step}`);
  return parts.join(" \xB7 ");
}
function finiteOr(value, fallback) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
function waitBandRects(waits, input) {
  const msPerPx = input.msPerPx > 0 ? input.msPerPx : 1;
  const width = input.viewportWidth ?? Number.POSITIVE_INFINITY;
  const scrollLeft = input.scrollLeft ?? 0;
  const piecewise = input.timeToX;
  const toX = (time) => {
    const clamped = clamp(time, input.windowStart, input.windowEnd);
    return piecewise === void 0 ? (clamped - input.windowStart) / msPerPx : piecewise(clamped);
  };
  const out = [];
  for (const wait of waits) {
    if (wait === null || typeof wait !== "object") continue;
    const start = finiteOr(wait.start, Number.NaN);
    if (!Number.isFinite(start)) continue;
    const resolvedEnd = finiteOr(wait.end ?? Number.NaN, Number.NaN);
    const open = wait.end === null || wait.end === void 0 || !Number.isFinite(resolvedEnd);
    const end = open ? null : resolvedEnd;
    const effectiveEnd = end === null ? input.windowEnd : end;
    if (!inWindow(start, effectiveEnd, { start: input.windowStart, end: input.windowEnd })) continue;
    const clippedLeft = start < input.windowStart;
    const startX = toX(start);
    const endX = end === null ? toX(input.windowEnd) : toX(end);
    const x = Math.min(startX, endX);
    const w = Math.max(1, Math.abs(endX - startX));
    const viewX = x - scrollLeft;
    const visible = viewX + w >= 0 && viewX <= width;
    if (input.cull === true && !visible) continue;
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
      visible
    });
  }
  return out;
}
function shouldFollowScroll(input) {
  if (!input.follow || !input.live) return { scrollTo: null };
  const maxScroll = Math.max(0, input.contentWidth - input.viewportWidth);
  if (maxScroll <= 0) return { scrollTo: null };
  const nowViewX = input.nowX - input.scrollLeft;
  if (nowViewX < input.viewportWidth - 0.5) return { scrollTo: null };
  const gutter = input.margin ?? input.viewportWidth * FOLLOW_GUTTER_RATIO;
  const target = clamp(input.nowX - (input.viewportWidth - gutter), 0, maxScroll);
  if (Math.abs(target - input.scrollLeft) < 0.5) return { scrollTo: null };
  return { scrollTo: target };
}
function markerPaint(marker, laneColors, laneIdOf, userPaint, systemPaint) {
  const resolved = messageMarkerPaint(
    {
      kind: marker.kind,
      time: marker.time,
      end: marker.end,
      from: marker.from,
      to: marker.to,
      preview: marker.preview,
      sessionId: marker.from.id
    },
    marker.laneId,
    laneColors,
    laneIdOf,
    userPaint,
    systemPaint
  );
  return {
    paint: resolved.paint,
    direction: resolved.direction,
    peerName: resolved.peerName,
    peerMatched: resolved.peerMatched,
    isUser: resolved.isUser
  };
}
function MessageMarker({
  marker,
  laneName,
  paint,
  tzOffsetMinutes,
  selected,
  onSelect,
  onHoverChange,
  isPopoverAnchor
}) {
  const color = paint.paint;
  const outgoing = paint.direction === "outgoing";
  const isUser = paint.isUser;
  const arrowMarker = marker.kind !== "turn" && marker.kind !== "question" && !isUser;
  const anchorInset = marker.kind === "question" ? marker.w / 2 : arrowMarker ? ARROW_TIP_INSET_PX : 0;
  const isQuestion = marker.kind === "question";
  const classes = ["dtg-msg"];
  if (isQuestion) classes.push("dtg-msg-question");
  else classes.push(isUser ? "dtg-msg-user" : "dtg-msg-agent");
  classes.push(outgoing ? "dtg-msg-out" : "dtg-msg-in");
  if (marker.kind === "turn") classes.push("dtg-msg-turn");
  if (marker.kind === "dispatch") classes.push("dtg-msg-dispatch");
  const question = marker.question;
  const questionStatus = question?.status ?? "answered";
  if (isQuestion) {
    classes.push(`dtg-msg-q-${questionStatus}`);
    if (question?.unparsed === true) classes.push("dtg-msg-q-unparsed");
  }
  if (selected) classes.push("dtg-msg-active");
  const when = formatDateTime(marker.time, tzOffsetMinutes);
  const route = `${uiLabel(messageRouteKey(marker.kind, outgoing))} ${paint.peerName}`;
  const peerNote = paint.peerMatched ? "" : ` \xB7 ${uiLabel("messagePeerUnknown")}`;
  const dropped = marker.droppedBefore > 0 ? ` \xB7 ${uiLabel("messageOmitted", { count: marker.droppedBefore })}` : "";
  const label = marker.kind === "question" ? uiLabel("questionAria", {
    time: when,
    lane: laneName,
    status: uiLabel(
      questionStatus === "waiting" ? "questionStatusWaiting" : questionStatus === "failed" ? "questionStatusFailed" : "questionStatusAnswered"
    )
  }) : uiLabel("messageAria", { time: when, route, preview: marker.preview ?? "" });
  const counterpart = color === void 0 ? void 0 : color.bar;
  const arrowInk = counterpart ?? "var(--dsw-alias-label-secondary)";
  const shape = outgoing ? "solid" : "hollow";
  const style = {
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
    background: "transparent",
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
    color: marker.kind === "question" ? "var(--dsw-static-red-600)" : isUser ? "var(--dsw-alias-label-primary)" : arrowInk
  };
  style.boxShadow = "0 0 0 1.5px var(--dsw-alias-bg-layer-1)";
  const interactive = typeof onSelect === "function";
  const Tag = interactive ? "button" : "span";
  const markerRef = (0, import_react.useRef)(null);
  const popoverOpen = interactive && (isPopoverAnchor?.(markerRef.current) ?? false);
  useSuspendedTitle(markerRef.current, popoverOpen);
  const reportHover = () => onHoverChange?.(markerRef.current);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    Tag,
    {
      ...interactive ? { ref: markerRef } : {},
      ...interactive ? { type: "button", onClick: () => onSelect(selected ? null : marker.key), "aria-pressed": selected } : {},
      className: classes.join(" "),
      style,
      title: `${when} \xB7 ${route}${peerNote}${dropped}`,
      "aria-label": label,
      ...interactive ? {
        onMouseEnter: reportHover,
        onMouseLeave: () => onHoverChange?.(null),
        onFocus: reportHover,
        onBlur: () => onHoverChange?.(null)
      } : {},
      "data-msg-kind": marker.kind,
      "data-msg-shape": shape,
      "data-msg-direction": paint.direction,
      "data-msg-peer": paint.peerName,
      "data-msg-key": marker.key,
      "data-msg-from": marker.from.id,
      ...marker.to === void 0 ? {} : { "data-msg-to": marker.to.id },
      children: [
        marker.kind === "turn" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-msg-glyph", "aria-hidden": "true", children: "\u25B8" }) : marker.kind === "question" ? (
          // The user asked for exactly this: "一个 ? 的 icon". A question mark is already the
          // universal "someone is being asked something", so it needs no invented glyph — and
          // at 11px a drawn icon would be less legible than the character.
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-msg-glyph dtg-msg-question-glyph", "aria-hidden": "true", children: "?" })
        ) : isUser ? (
          // The human's own prompt is not a lane transfer, so it does not get an arrow.
          // It used to draw the same arrow in the punched-out disc, which the user read as
          // "变成一个白色框黑心的东西" — a dark glyph inside a white ring says nothing about
          // WHO spoke. A speech bubble is the shape everyone already reads as "a person
          // typed this", and it is unmistakable next to the arrows.
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BubbleIcon, { className: "dtg-msg-bubble", ink: `var(${UR_MARKER_RING_TOKENS[0]})` })
        ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ArrowIcon, { className: "dtg-msg-arrow", direction: outgoing ? "out" : "in", ink: arrowInk }),
        marker.droppedBefore > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-msg-count", "aria-hidden": "true", children: `+${marker.droppedBefore}` }) : null
      ]
    }
  );
}
function useSuspendedTitle(element, open) {
  const saved = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    const el = element;
    if (el === null) return;
    if (open) {
      if (saved.current === null) {
        saved.current = el.getAttribute("title");
        el.removeAttribute("title");
      }
      return;
    }
    if (saved.current !== null) {
      const restore = saved.current;
      saved.current = null;
      el.setAttribute("title", restore);
    }
  }, [element, open]);
  (0, import_react.useEffect)(
    () => () => {
      if (saved.current === null) return;
      element?.setAttribute("title", saved.current);
      saved.current = null;
    },
    [element]
  );
}
function HoverPopover({
  anchor,
  children
}) {
  const ref = (0, import_react.useRef)(null);
  const [metrics, setMetrics] = (0, import_react.useState)(null);
  (0, import_react.useLayoutEffect)(() => {
    const element = ref.current;
    if (element === null) return;
    const previous = element.style.maxHeight;
    element.style.maxHeight = "none";
    const height = Math.ceil(element.getBoundingClientRect().height);
    const top2 = element.getBoundingClientRect().top;
    const childBottoms = Array.from(element.children).map(
      (child) => Math.ceil(child.getBoundingClientRect().bottom - top2)
    );
    element.style.maxHeight = previous;
    setMetrics(
      (current) => current !== null && current.natural === height && current.childBottoms.join() === childBottoms.join() ? current : { natural: height, childBottoms }
    );
  }, [children]);
  const rect = anchor.getBoundingClientRect();
  const GAP = 6;
  const MARGIN = 8;
  const MAX_W = 280;
  const space = overlaySpace(anchor);
  const viewport = {
    left: -space.offsetX,
    right: (typeof window === "undefined" ? 1024 : window.innerWidth) - space.offsetX,
    top: -space.offsetY,
    bottom: (typeof window === "undefined" ? 768 : window.innerHeight) - space.offsetY,
    width: 0
  };
  viewport.width = viewport.right - viewport.left;
  const container = {
    left: space.bounds.left - space.offsetX,
    right: space.bounds.right - space.offsetX,
    top: space.bounds.top - space.offsetY,
    bottom: space.bounds.bottom - space.offsetY,
    width: 0
  };
  container.width = container.right - container.left;
  const bounds = {
    left: Math.max(viewport.left, container.left),
    right: Math.min(viewport.right, container.right),
    top: Math.max(viewport.top, container.top),
    bottom: Math.min(viewport.bottom, container.bottom),
    width: 0
  };
  bounds.width = bounds.right - bounds.left;
  const anchorTop = rect.top - space.offsetY;
  const anchorBottom = rect.bottom - space.offsetY;
  const anchorLeft = rect.left - space.offsetX;
  const width = Math.min(MAX_W, Math.max(120, bounds.width - 2 * MARGIN));
  const natural = metrics?.natural ?? null;
  const wanted = Math.min(POPOVER_MAX_PX, natural ?? POPOVER_MAX_PX);
  const roomBelow = bounds.bottom - MARGIN - (anchorBottom + GAP);
  const roomAbove = anchorTop - GAP - MARGIN - bounds.top;
  const flipAbove = roomBelow < wanted && roomAbove > roomBelow;
  const room = Math.max(0, flipAbove ? roomAbove : roomBelow);
  const capped = Math.min(POPOVER_MAX_PX, room);
  const budget = Math.max(0, capped - POPOVER_CHROME_PX);
  const limit = POPOVER_INSET_TOP_PX + budget;
  const fitting = (metrics?.childBottoms ?? []).filter((bottom) => bottom <= limit + 0.5);
  const snapped = fitting.length > 0 ? Math.max(...fitting) : null;
  const content = snapped === null ? Math.max(1, Math.floor(budget / POPOVER_LINE_PX)) * POPOVER_LINE_PX : Math.max(1, snapped - POPOVER_INSET_TOP_PX);
  const onGrid = content + POPOVER_CHROME_PX;
  const maxHeight = Math.max(0, Math.min(natural ?? onGrid, onGrid, room));
  const maxLeft = Math.max(bounds.left + MARGIN, bounds.right - width - MARGIN);
  const left = Math.min(Math.max(bounds.left + MARGIN, anchorLeft), maxLeft);
  const top = flipAbove ? Math.max(bounds.top + MARGIN, anchorTop - GAP - maxHeight) : Math.min(bounds.bottom - MARGIN - maxHeight, anchorBottom + GAP);
  const style = { left, top, width, maxHeight };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover", style, ref, role: "tooltip", children });
}
function TaskPopoverBody({
  task,
  tzOffsetMinutes,
  now
}) {
  const times = taskRunTimes(task, now);
  const format2 = (time) => formatDateTime(time, tzOffsetMinutes);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover-title", children: task.subject === "" ? "\u2014" : task.subject }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-popover-meta", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: `${uiLabel("taskCreatedAt")} ${format2(times.created)}` }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: `${uiLabel("taskStartedAt")} ${format2(times.started)}` }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: times.ended === null ? `${uiLabel("taskEndedAt")} \u2014 ${uiLabel("taskNotEnded")}` : `${uiLabel("taskEndedAt")} ${format2(times.ended)}` }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: `${uiLabel("taskDuration")} ${formatDuration(times.durationMs)}` }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: `${statusText(task.status)}${times.startedIsFallback ? ` \xB7 ${uiLabel("taskStartedFromCreated")}` : ""}` })
    ] })
  ] });
}
function MessagePopoverBody({
  kind,
  route,
  when,
  preview
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover-title", children: route }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover-meta", children: when }),
    preview === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover-desc", children: uiLabel(kind === "dispatch" ? "messageDispatchedPreview" : "messagePopoverPreview") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover-body", children: preview })
    ] }),
    kind === "turn" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover-meta", children: uiLabel("waitLegend") }) : null,
    kind === "dispatch" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover-meta", children: uiLabel("messageDispatchedHint") }) : null
  ] });
}
function QuestionPopoverBody({
  laneName,
  when,
  question
}) {
  const status = question?.status ?? "answered";
  const statusKey = status === "waiting" ? "questionStatusWaiting" : status === "failed" ? "questionStatusFailed" : "questionStatusAnswered";
  const items = question?.questions ?? [];
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover-title", children: laneName }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-popover-meta", children: [
      uiLabel("questionRoute"),
      " \xB7 ",
      when
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: `dtg-q-status dtg-q-status-${status}`, children: uiLabel(statusKey) }),
    status === "waiting" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_jsx_runtime2.Fragment, { children: items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-q-item", children: [
      item.header === void 0 || item.header === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-q-header", children: item.header }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-q-prompt", children: item.prompt })
    ] }, item.id === "" ? `q${index}` : item.id)) }) : null,
    status === "failed" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover-meta", children: uiLabel("questionFailedHint") }),
      question?.errorCode === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover-body", children: question.errorCode }),
      question?.errorText === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover-body", children: question.errorText })
    ] }) : null,
    status !== "waiting" && status !== "failed" && question?.unparsed === true ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover-desc", children: uiLabel("questionUnparsed") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-popover-body", children: question.raw ?? "" })
    ] }) : null,
    status !== "waiting" && status !== "failed" && question?.unparsed !== true ? items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-q-item", children: [
      item.header === void 0 || item.header === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-q-header", children: item.header }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-q-prompt", children: item.prompt }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-q-answer", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-q-answer-label", children: uiLabel("questionAnswerLabel") }),
        item.selected.length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-q-choices", children: item.selected.map((label) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-q-choice", children: label }, label)) }),
        item.custom === void 0 || item.custom === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-q-custom", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-q-custom-label", children: uiLabel("questionCustomLabel") }),
          item.custom
        ] }),
        item.selected.length === 0 && (item.custom === void 0 || item.custom === "") ? (
          // An empty `selected` is a REAL outcome, so the wording describes the
          // RESULT and never asserts what the person did.
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-q-none", children: uiLabel("questionNoSelectionRecorded") })
        ) : null
      ] })
    ] }, item.id === "" ? `q${index}` : item.id)) : null
  ] });
}
function ArrowIcon({
  className,
  direction,
  ink,
  size = 12
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "svg",
    {
      className,
      viewBox: "0 0 12 12",
      width: size,
      height: size,
      "aria-hidden": "true",
      focusable: "false",
      fill: "none",
      stroke: ink,
      strokeWidth: ARROW_STROKE,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      transform: direction === "out" ? void 0 : RECEIVED_ARROW_TRANSFORM,
      children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: ARROW_PATH })
    }
  );
}
function BubbleIcon({ className, ink }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "svg",
    {
      className,
      viewBox: "0 0 12 12",
      width: 11,
      height: 11,
      "aria-hidden": "true",
      focusable: "false",
      style: { fill: "none", stroke: ink, strokeWidth: 1.4, strokeLinejoin: "round" },
      children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("path", { d: "M2.4 1.8 H9.6 A1.6 1.6 0 0 1 11.2 3.4 V7 A1.6 1.6 0 0 1 9.6 8.6 H6.1 L3.4 10.9 V8.6 H2.4 A1.6 1.6 0 0 1 0.8 7 V3.4 A1.6 1.6 0 0 1 2.4 1.8 Z" })
    }
  );
}
var ARROW_PATH = "M3.3 9.7 L6.6 6.4 M3.7 3 H9.8 V9.1";
var ARROW_STROKE = 2;
var POPOVER_LINE_PX = 18;
var POPOVER_CHROME_PX = 14;
var POPOVER_INSET_TOP_PX = 7;
var POPOVER_MAX_PX = 560;
var RECEIVED_ARROW_TRANSFORM = "scale(1,-1)";
var ARROW_TIP_INSET_PX = 9.3;
var TASK_STATE_GLYPH = {
  pending: "\u25CB",
  in_progress: "\u25CF",
  completed: "\u2713",
  deleted: "\u2715"
};
var TASK_BAR_STATE_MIN_WIDTH = 58;
function ClaimRail({ rect, msPerPx }) {
  const width = Math.max(0, rect.w);
  const claimAt = rect.claimAt;
  const offset = rect.claimOffset ?? claimOffsetPx(rect, msPerPx);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "span",
    {
      className: "dtg-claim",
      style: { left: rect.x, top: rect.barY + rect.barH + 2, width },
      "aria-hidden": "true",
      "data-claim": claimAt === null ? "none" : "claimed",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-claim-idle", style: { width: offset } }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-claim-run", style: { left: offset, width: Math.max(0, width - offset) } }),
        claimAt === null ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-claim-tick", style: { left: offset } })
      ]
    }
  );
}
function LegendPopover({
  markerCount,
  waitBandCount,
  gapCount,
  unplaced,
  live,
  onClose
}) {
  const ref = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    const onPointer = (event) => {
      const target = event.target;
      if (target !== null && ref.current?.contains(target) === true) return;
      onClose();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [onClose]);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-legend-pop", role: "dialog", "aria-label": uiLabel("legendButton"), ref, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dtg-legend-pop-title", children: uiLabel("legendButton") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dtg-legend-pop-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dtg-legend-item", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-legend-turn" }),
        uiLabel("turnLegend")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dtg-legend-item", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-legend-step" }),
        uiLabel("stepLegend")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dtg-legend-item", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-legend-card" }),
        uiLabel("taskLegend")
      ] }),
      gapCount === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dtg-legend-item", title: uiLabel("gapLegendHint"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-legend-gap", "aria-hidden": "true" }),
        uiLabel("gapLegend")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dtg-legend-item", title: uiLabel("claimLegend"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-legend-claim" }),
        uiLabel("claimLegend")
      ] }),
      markerCount === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dtg-legend-item", title: uiLabel("messageLegendHint"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-legend-arrow", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ArrowIcon, { className: "dtg-msg-arrow", direction: "out", ink: "currentColor" }) }),
          uiLabel("messageLegendSent")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dtg-legend-item", title: uiLabel("messageLegendHint"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-legend-arrow", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ArrowIcon, { className: "dtg-msg-arrow", direction: "in", ink: "currentColor" }) }),
          uiLabel("messageLegendReceived")
        ] }),
        waitBandCount === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dtg-legend-item", title: uiLabel("waitLegendHint"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-legend-wait", "aria-hidden": "true" }),
          uiLabel("waitLegend")
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dtg-legend-item", title: taskStatusText("completed"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-legend-state", "aria-hidden": "true", children: "\u2713" }),
        taskStatusText("completed")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dtg-legend-item", title: taskStatusText("in_progress"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-legend-state", "aria-hidden": "true", children: "\u25CF" }),
        taskStatusText("in_progress")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dtg-legend-item", title: taskStatusText("pending"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-legend-state", "aria-hidden": "true", children: "\u25CB" }),
        taskStatusText("pending")
      ] }),
      live ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-legend-item", title: uiLabel("frozenHint"), children: uiLabel("endedLabel") }),
      unplaced === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-legend-item dtg-ink-failed", children: uiLabel("notPlaced", { count: unplaced }) })
    ] })
  ] });
}
function TaskCard({
  rect,
  selected,
  onSelectTask,
  tzOffsetMinutes,
  msPerPx,
  color,
  onHoverChange,
  isPopoverAnchor
}) {
  const cardRef = (0, import_react.useRef)(null);
  const task = rect.task;
  const selection = rect.live ? uiLabel("taskAriaLive") : uiLabel("taskAriaHistory", { from: formatDateTime(rect.at, tzOffsetMinutes) });
  const aria = uiLabel("taskAria", {
    subject: task.subject,
    status: statusText(task.status),
    anchor: selection
  });
  const elapsed = taskDurationLine(task, (time) => formatDateTime(time, tzOffsetMinutes), {
    created: uiLabel("taskCreatedAt"),
    finished: uiLabel("taskFinishedAt"),
    lastTransition: uiLabel("taskLastTransitionAt"),
    duration: uiLabel("taskDuration"),
    unknown: uiLabel("taskDurationUnknown"),
    line: uiLabel("taskDurationLine")
  });
  const full = `${task.subject}
${task.description}${elapsed.known ? `
${elapsed.from} \u2192 ${elapsed.label} ${elapsed.to} (${elapsed.duration})` : `
${elapsed.text}`}`;
  const onKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelectTask(selected ? null : task.id);
    } else if (event.key === "Escape") {
      event.preventDefault();
      onSelectTask(null);
    }
  };
  const boxStyle = {
    left: rect.x,
    top: rect.barY,
    width: rect.w,
    height: rect.barH,
    // The agent colour is ONLY the 3px left edge (restored from 00e58a6^). The fill
    // stays the neutral surface token so the box reads as a label card, not as a
    // solid identity swatch: a solid agent-coloured box was what the user asked to
    // undo, while the geometry (one box, length = duration) stays as it is.
    ...color === void 0 ? {} : { borderLeftColor: color.bar }
  };
  const inside = rect.labelPlacement === "inside";
  const showEllipsis = rect.labelPlacement === "ellipsis";
  const subject = task.subject === "" ? "\u2014" : task.subject;
  const popoverOpen = isPopoverAnchor?.(cardRef.current) ?? false;
  useSuspendedTitle(cardRef.current, popoverOpen);
  const reportHover = () => {
    if (onHoverChange === void 0) return;
    onHoverChange(cardRef.current);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dtg-task-wrap", "data-task-id": task.id, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "button",
      {
        ref: cardRef,
        type: "button",
        className: `dtg-task dtg-ink-${task.status}${rect.live ? " dtg-task-live" : ""}`,
        style: boxStyle,
        title: full,
        "aria-label": aria,
        "aria-pressed": selected,
        onClick: () => onSelectTask(selected ? null : task.id),
        onKeyDown,
        onMouseEnter: reportHover,
        onMouseLeave: () => onHoverChange?.(null),
        onFocus: reportHover,
        onBlur: () => onHoverChange?.(null),
        "data-task-anchor": rect.anchor,
        "data-label-placement": rect.labelPlacement,
        children: [
          inside ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-task-subject", children: subject }) : null,
          showEllipsis ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dtg-task-ellipsis", "aria-hidden": "true", children: "\u2026" }) : null,
          rect.w >= TASK_BAR_STATE_MIN_WIDTH ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: `dtg-task-state dtg-task-state-${task.status}`, "aria-hidden": "true", children: TASK_STATE_GLYPH[task.status] ?? "\xB7" }) : null
        ]
      }
    ),
    rect.anchor === "history" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ClaimRail, { rect, msPerPx }) : null
  ] });
}

// src/client/ui/styles.ts
var STYLE_ELEMENT_ID = "dsh-task-gantt-ui-style";
var BOARD_CSS = `
.dtg-root {
  display: flex;
  flex-direction: column;
  position: relative;
  height: 100%;
  min-height: 0;
  min-width: 0;
  width: 100%;
  box-sizing: border-box;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxs-12);
  -webkit-app-region: no-drag;
}
.dtg-root *, .dtg-root *::before, .dtg-root *::after { box-sizing: border-box; }

/* --- control bar ------------------------------------------------------- */
.dtg-bar {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 0 0 auto;
  min-width: 0;
  padding: 4px 6px;
  /* The toolbar is its own horizontal scroller. Narrowing the panel used to wrap the
     labels ("\u65F6\u95F4\u6BB5" measured 2 lines at 480px and 3 at 420px and below), which made the
     row look broken. Nothing inside may wrap, and the row scrolls sideways instead of
     squeezing its controls. That range belongs to THIS element, deliberately NOT to
     the scroll container - a different element that has produced a phantom horizontal
     scroll twice in this project. */
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  -webkit-app-region: no-drag;
}
.dtg-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  max-width: 100%;
  padding: 1px 6px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 9px;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dtg-chip-live {
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-brand-primary);
}
.dtg-chip-warn { color: var(--dsw-alias-state-warn-primary); border-color: var(--dsw-alias-state-warn-primary); }
.dtg-chip-error { color: var(--dsw-alias-state-error-primary); border-color: var(--dsw-alias-state-error-primary); }
.dtg-spacer { flex: 1 1 auto; min-width: 0; }
/* Every direct child of the bar sizes to its content; a shrinking child is what let a
   label break onto a second line. The spacer above is the exception and absorbs slack. */
.dtg-bar > * { flex: 0 0 auto; }
.dtg-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  /* A control label never breaks across lines, at any panel width. */
  white-space: nowrap;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
.dtg-btn:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dtg-btn:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.dtg-btn[aria-pressed='true'] { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-brand-primary); }
.dtg-zoom-readout { color: var(--dsw-alias-label-tertiary); font: var(--dsw-font-xxxs-11); white-space: nowrap; }

/* --- chart frame ------------------------------------------------------- */
.dtg-body {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  position: relative;
}
.dtg-heads {
  flex: 0 0 auto;
  overflow: hidden;
  border-right: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  z-index: 4;
}
.dtg-heads-inner { will-change: transform; }
.dtg-head-corner {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 6px;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.dtg-head-row {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  padding: 3px 6px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  overflow: hidden;
}
.dtg-head-row-idle { opacity: 0.72; }
.dtg-head-top { display: flex; align-items: center; gap: 4px; min-width: 0; }
/* The single status indicator is pinned to the RIGHT edge of the head row: the name
   pill may shrink (and ellipsise) but the status mark never drifts next to it. */
.dtg-head-top > .dtg-ink { margin-left: auto; }
/* The agent's identity is a PILL around the name, not a hairline stripe: a 2px
   left border was too easy to miss (the user's words: "a very narrow stripe, not
   obvious"). The background is supplied INLINE by the renderer from the lane's
   own colour token, so this rule only owns the SHAPE and the ink \u2014 never a
   colour value, which would break the theme contract. */
/* The cap is what guarantees the status word a seat. Growing freely, the pill ate every
   free pixel of the row (it had no max width), so a long name would have pushed the
   status word and the spinner out instead of truncating itself. A name that does not fit
   ellipsises inside the pill \u2014 which is the intended degradation. */
/* Lane identity: a NAME PILL (user requirement: colour background, white text).
  20px tall / radius 4 / 11px medium, per the approved redesign. The fill and the ink
  are both set inline from the lane's own tokens (see LaneHead): a saturated fill
  needs the static light ink in both skins, which no theme alias can guarantee. */
.dtg-head-name {
  min-width: 0;
  flex: 0 1 auto;
  display: inline-block;
  max-width: 100%;
  padding: 1px 7px;
  border-radius: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font: var(--dsw-font-xxxs-strong-11);
  line-height: 18px;
  color: var(--dsw-static-neutral-bluish-00);
}
/* One fact per line. As a single flex row, role + status + task count + message
   count were squeezed into one line and then cut with an ellipsis, so the user
   could not read their own agent's state. Stacking them is the fix; the lane's
   height budget is accounted for in the geometry notes. */
/* ONE row. It used to stack status / task count / message count vertically; they are
   one line now ("\u662F\u4E0D\u662F\u53EF\u4EE5\u53D8\u6210\u4E00\u884C"), because the lane's height is set by the TRACK stack
   and those extra line boxes were padding the lane out for nothing. */
.dtg-head-meta {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0;
  min-width: 0;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
}
/* Deliberately NOT ellipsised: wrapping a short state word onto a second line
   keeps it readable, whereas an ellipsis hides information the user asked for.
   overflow-wrap keeps a long unbroken token (a model name) inside the lane. */
/* Never wraps: the whole point is one row. A long label truncates with an ellipsis
   inside the head column instead of pushing the row to two lines. */
.dtg-head-meta-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  /* The font is declared HERE, not inherited. When this line became a single row it
     picked up the root 16px instead of the meta's 11px (measured: font 16px, and the
     line then needed 141px in a 108px column, so the message count was ellipsised
     away). 11px measures 97px, which fits. */
  font: var(--dsw-font-xxxs-11);
  line-height: 1.2;
}
/* NOTE: there is deliberately no .dtg-head-role rule. The role badge was removed \u2014
   for the Lead it printed the same word as the name pill directly beneath it (the
   user's "\u4E0B\u9762\u591A\u4E86\u4E00\u4E2A\u767D\u8272\u6846+ agent\u540D\u79F0\uFF0C\u8FD9\u4E2A\u5DF2\u7ECF\u662F\u591A\u4F59\u7684\u4E86"), and removing it also
   returned 16px to a head column that had zero margin. The role still reaches the
   user through the row's tooltip and accessible name. */

/* Status ink: the dot and the glyph take currentColor, so the colour rule
 * below is the single source of the status colour (never colour alone \u2014 the
 * row always carries the status WORD next to the dot too). */
.dtg-ink { color: var(--dsw-alias-label-tertiary); }
.dtg-ink-running { color: var(--dsw-alias-state-success-primary); }
.dtg-ink-idle { color: var(--dsw-alias-label-tertiary); }
.dtg-ink-provisioning { color: var(--dsw-alias-state-warn-primary); }
.dtg-ink-failed { color: var(--dsw-alias-state-error-primary); }
.dtg-ink-pending { color: var(--dsw-alias-label-tertiary); }
.dtg-ink-in_progress { color: var(--dsw-alias-brand-primary); }
.dtg-ink-completed { color: var(--dsw-alias-state-success-primary); }
.dtg-ink-deleted { color: var(--dsw-alias-label-dimmed); }
.dtg-dot {
  flex: 0 0 auto;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
}
.dtg-dot-ring { box-shadow: 0 0 0 2px var(--dsw-alias-bg-layer-1); }
.dtg-glyph { flex: 0 0 auto; font: var(--dsw-font-xxxs-strong-11); }

/* --- timeline scroller ------------------------------------------------- */
.dtg-scroll {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  position: relative;
  overflow: auto;
  overscroll-behavior: contain;
}
.dtg-canvas { position: relative; }
.dtg-axis {
  position: sticky;
  top: 0;
  z-index: 3;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  overflow: hidden;
}
.dtg-tick { position: absolute; top: 0; bottom: 0; display: flex; align-items: center; }
.dtg-tick-label {
  padding: 0 3px;
  transform: translateX(1px);
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  font-family: var(--ds-font-family-code);
  white-space: nowrap;
}
.dtg-tick-major .dtg-tick-label { color: var(--dsw-alias-label-secondary); font: var(--dsw-font-xxxs-strong-11); }
.dtg-chart {
  display: flex;
  flex-direction: column;
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
}
.dtg-layer { position: absolute; left: 0; top: 0; right: 0; bottom: 0; pointer-events: none; }
.dtg-lane-bg { position: absolute; left: 0; border-top: 1px solid var(--dsw-alias-border-l1); }
.dtg-lane-bg-alt { background: var(--dsw-alias-bg-layer-2); opacity: 0.5; }
.dtg-gridline { position: absolute; top: 0; bottom: 0; width: 1px; background: var(--dsw-alias-border-l1); opacity: 0.6; }
.dtg-gridline-major { background: var(--dsw-alias-border-l2); opacity: 0.9; }

/* --- activity bars ----------------------------------------------------- */
.dtg-turn {
  position: absolute;
  border-radius: 3px;
  /* The renderer paints the lane colour inline (a token reference); this is the
     neutral default for a payload that carries no lane colour. */
  background: var(--dsw-alias-bg-layer-3);
  opacity: 0.2;
}
.dtg-step {
  position: absolute;
  border-radius: 2px;
  background: var(--dsw-alias-label-tertiary);
}
.dtg-step-open {
  background: var(--dsw-alias-brand-primary);
  background-image: repeating-linear-gradient(
    135deg,
    var(--dsw-alias-label-primary-inverted) 0 2px,
    transparent 2px 5px
  );
  animation: dtg-pulse 1.4s ease-in-out infinite;
}
.dtg-step-open.dtg-no-anim { animation: none; }
.dtg-span-open { outline: 1px dashed var(--dsw-alias-brand-primary); outline-offset: 1px; }
@keyframes dtg-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* --- task cards -------------------------------------------------------- */

/* One absolutely-positioned wrapper per task, so the BAR and its LABEL chip are
   laid out independently: bar length = duration, chip = readable text. The
   wrapper has no size of its own; both children carry their own geometry. */
/* The task WRAP is a zero-sized positioning context for one task: its box and the
   transition rail. */
.dtg-task-wrap { position: absolute; left: 0; top: 0; width: 0; height: 0; }

/* THE box. Its width is set inline from the real elapsed time and it has NO padding
   floor and NO minimum, so nothing about a label can stretch it.

   There used to be two objects here: a thin duration bar whose length was the elapsed
   time, and a label card at a FIXED 148px. The user read the fixed one as the task:
   "\u4EFB\u52A1\u6846\u7684\u957F\u5EA6\u5E94\u8BE5\u662F\u6309\u5B9E\u9645\u65F6\u95F4\u7EBF\u6765\uFF0C\u800C\u4E0D\u662F\u6709\u4E2A\u6700\u5C0F\u56FA\u5B9A\u957F\u5EA6\u5927\u5C0F".
   A fixed width carries no information and contradicted the bar beside it, so there is
   now ONE box whose LENGTH is the duration.

   Its PAINT went back to the pre-00e58a6 card at the user's request ("\u4EFB\u52A1\u6761\u80CC\u666F\u989C\u8272
   \u4E0D\u8981\u7528\u8DDF agent \u7684\u989C\u8272\uFF0C\u7528\u56DE\u4E4B\u524D\u90A3\u79CD"): a neutral surface whose only agent-coloured
   element is the 3px left edge. In between it was filled solid with the lane identity
   colour, which read as an identity swatch rather than as a task. */
/* THE task box: its width IS the duration; nothing is ever padded to fit a label.
  Neutral surface + a 3px lane-colour left edge (user requirement: the agent colour
  identifies, it does not paint the whole task). 22px tall per the approved design. */
.dtg-task {
  position: absolute;
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: flex-start;
  gap: 4px;
  padding: 0 6px 0 9px;
  margin: 0;
  text-align: left;
  border: 1px solid var(--dsw-alias-border-l2);
  border-left-width: 3px;
  border-left-color: currentColor;
  border-radius: 5px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  overflow: hidden;
  font: var(--dsw-font-xxxs-11);
  -webkit-app-region: no-drag;
}
/* The hover tint is painted as an INSET SHADOW, never by replacing the background.
   --dsw-alias-interactive-bg-hover is SEMI-TRANSPARENT (measured in a real browser at a
   black tint of six percent alpha), so replacing the background punched a hole through
   the box and let whatever sat behind show through \u2014 the "hovering a task puts a colour
   bar across its middle" defect. An inset shadow paints above the element's own
   background and below its content, so a translucent token tints and an opaque one
   covers, with no hole in either case. */
.dtg-task:hover { box-shadow: inset 0 0 0 999px var(--dsw-alias-interactive-bg-hover); }
.dtg-task:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.dtg-task[aria-pressed='true'] { outline: 1.5px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }

/* An OPEN task: its right edge is not a fact yet, so the box is squared off there and
   the edge is dashed. The fill stays the lane colour \u2014 a live task is still that lane's
   task \u2014 and the dash is what says "this end is still moving". */
.dtg-task-live {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-right: 2px dashed currentColor;
}
/* A task with no dated history has no duration at all: a small solid marker, fixed
   width, so it is visible and clickable without pretending to be a span of time. */
.dtg-task[data-task-anchor='live'] {
  border-radius: 3px;
  justify-content: center;
  padding: 0;
}

/* The only label: drawn inside the box, truncated with a real ellipsis when the box
   is too narrow (the user: show less text rather than render it outside). The flex
   parent needs a zero min-width on the child to be allowed to shrink at all, and the
   container must not wrap, or the text would push the box's own layout around. */
.dtg-task-subject {
  min-width: 0;
  flex: 0 1 auto;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font: var(--dsw-font-xxxs-strong-11);
}

/* The middle label tier: wide enough to admit text, too narrow to show any. A literal
   ellipsis, so the box never reads as empty/broken. */
.dtg-task-ellipsis {
  flex: 0 0 auto;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-strong-11);
  line-height: 1;
}

.dtg-task-state {
  flex: 0 0 auto;
  margin-left: auto;
  font: var(--dsw-font-xxxs-strong-11);
  line-height: 1;
  color: var(--dsw-alias-label-tertiary);
}
.dtg-task-state-in_progress { color: var(--dsw-alias-state-business-primary); }
.dtg-task-state-completed { color: var(--dsw-alias-label-tertiary); }
.dtg-task-state-pending { color: var(--dsw-alias-label-tertiary); }
.dtg-task-state-deleted { color: var(--dsw-alias-state-error-primary); }

/* THE CLAIM RAIL \u2014 the one instant the bar's ends cannot show.
   2px under the bar: an idle (queued) segment, a running segment, and a tick at the
   claim instant itself. It is deliberately OUTSIDE the bar, whose 22px height is taken
   by the label; a vertical line inside would cut the text. */
.dtg-claim {
  position: absolute;
  height: 3px;
  border-radius: 2px;
  background: transparent;
  pointer-events: none;
}
.dtg-claim-idle {
  position: absolute;
  left: 0;
  top: 0;
  height: 3px;
  border-radius: 2px 0 0 2px;
  background: var(--dsw-alias-label-tertiary);
  opacity: 0.3;
}
.dtg-claim-run {
  position: absolute;
  top: 0;
  height: 3px;
  border-radius: 0 2px 2px 0;
  background: var(--dsw-alias-state-business-primary);
  opacity: 0.55;
}
.dtg-claim-tick {
  position: absolute;
  top: -2px;
  width: 2px;
  height: 7px;
  margin-left: -1px;
  border-radius: 1px;
  background: var(--dsw-alias-state-business-primary);
}

/* The hover/focus popover.
   Fixed positioning, and rendered OUTSIDE the scroll container: an absolutely-positioned
   descendant contributes to its ancestor's scrollable overflow, which is how a 148px
   caption once inflated the scroll container from 248 to 399 and broke the follow toggle.
   A none pointer-events value keeps it from stealing the hover that opened it, and the
   stacking order puts it above the chart without touching the layout. */
.dtg-popover {
  position: fixed;
  z-index: 40;
  pointer-events: none;
  padding: 6px 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-shadow-lv2);
  font: var(--dsw-font-xxxs-11);
}
.dtg-popover {
  /* NO ceiling here: the height is computed in HoverPopover from the space between the
     anchor and the VIEWPORT edge, rounded down to a whole number of line boxes. A CSS
     constant could not do that \u2014 the old fixed 200px is what cut a question's second
     prompt in half, because four answered questions need 400-550px. The body still scrolls
     when the viewport genuinely cannot hold it. */
  overflow: auto;
}
/* The title WRAPS. The single-line ellipsis added in 0.2.15 was withdrawn by the user
   ("\u5C31\u8981\u5B8C\u6574\u663E\u793A\u6807\u9898\uFF0C\u4E0D\u80FD\u7F29\u7565\u4E86\uFF0C\u663E\u793A\u5B8C\u6574\u6807\u9898"), so there is deliberately no nowrap and
   no text-overflow here: a long subject must be readable in full rather than clipped. */
.dtg-popover-title {
  overflow-wrap: anywhere;
  font: var(--dsw-font-xxs-strong-12);
}
/* The four run facts. They WRAP as separate chips rather than ellipsising: a status
   like "\u5DF2\u5B8C\u6210" was being cut to "\u5DF2\u5B8C\u2026" when this was one nowrap line. */
.dtg-popover-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 8px;
  overflow-wrap: anywhere;
}
.dtg-popover-desc {
  margin-top: 2px;
  overflow-wrap: anywhere;
  color: var(--dsw-alias-label-secondary);
}
.dtg-popover-meta {
  margin-top: 4px;
  color: var(--dsw-alias-label-tertiary);
}
/* A message preview can be long, so the popover caps its height instead of growing
   past the panel; the overflow scrolls (a tooltip that cannot be read is worse than
   one that scrolls). */
.dtg-popover-body {
  margin-top: 2px;
  max-height: 160px;
  overflow: auto;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  color: var(--dsw-alias-label-secondary);
}

/* --- lane head navigation (requirement: click a teammate -> their chat) - */

/* The host class carries hover/focus/cursor; this only lays the button out so
   the row looks identical to the non-clickable variant. */
.dtg-head-btn {
  display: block;
  width: 100%;
  margin: 0;
  padding: 3px 6px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  -webkit-app-region: no-drag;
}
.dtg-head-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-border-l4);
  outline-offset: -2px;
}
/* The identity colour now rides on the name pill (inline) and on the dot; the
   row itself draws no stripe. */
.dtg-lane-mark .dtg-dot { background: var(--dsw-alias-label-dimmed); }

/* The marker is a BUTTON now (its body opens in the detail view), so it has to
   stay visually a dot: strip every button affordance the platform would add. */
.dtg-msg[type='button'] {
  padding: 0;
  border: 0;
  font: inherit;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
/* Selected state gets a non-colour cue: a second ring, so it reads on any lane
   colour and under any theme. */
.dtg-msg-active {
  box-shadow:
    0 0 0 1px var(--dsw-alias-bg-layer-1),
    0 0 0 3px var(--dsw-alias-label-secondary);
}
.dtg-msg[type='button']:focus-visible {
  outline: 2px solid var(--dsw-alias-border-l4);
  outline-offset: 1px;
}

/* --- teammate filter menu ----------------------------------------------- */

/* The "working only" MODE row. Deliberately not a checkbox row: a switch track with a
   sliding knob plus a separator, so it reads as a mode that changes the whole view
   rather than one more teammate to tick. Theme tokens only, legible in both skins. */
.dtg-menu-mode {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 5px 4px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxxs-strong-11);
  text-align: left;
  cursor: pointer;
}
.dtg-menu-mode:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dtg-menu-mode-track {
  flex: 0 0 auto;
  width: 22px;
  height: 12px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  position: relative;
}
.dtg-menu-mode-knob {
  position: absolute;
  top: 1px;
  left: 1px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--dsw-alias-label-tertiary);
}
.dtg-menu-mode-on .dtg-menu-mode-track {
  border-color: var(--dsw-alias-brand-primary);
}
.dtg-menu-mode-on .dtg-menu-mode-knob {
  left: 11px;
  background: var(--dsw-alias-brand-primary);
}
.dtg-menu-mode-on { color: var(--dsw-alias-brand-primary); }
.dtg-menu-mode-label {
  min-width: 0;
  flex: 1 1 auto;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dtg-menu-sep {
  height: 1px;
  margin: 3px 2px;
  background: var(--dsw-alias-border-l1);
}



/* Fixed-positioned and OUTSIDE the toolbar: an absolutely positioned descendant adds
   to its ancestor's scrollable overflow, and this panel would clip a child menu. The
   measured invariant is that the scroll container's scrollWidth/clientWidth are identical
   with the menu open and closed. */
.dtg-menu {
  position: fixed;
  z-index: 50;
  max-height: 240px;
  overflow: auto;
  padding: 4px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2);
  box-shadow: var(--dsw-shadow-lv2);
  font: var(--dsw-font-xxxs-11);
}
.dtg-menu-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 4px;
  border-radius: 4px;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
}
.dtg-menu-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dtg-menu-row-pinned { cursor: default; color: var(--dsw-alias-label-secondary); }
.dtg-menu-row-pinned:hover { background: transparent; }
.dtg-menu-name {
  min-width: 0;
  flex: 1 1 auto;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dtg-menu-note {
  flex: 0 0 auto;
  color: var(--dsw-alias-label-tertiary);
}
.dtg-menu input { margin: 0; flex: 0 0 auto; }

/* THE ACTIVITY LINE \u2014 its own row under the counts, per the user's "\u8FD9\u4E2A\u6587\u672C\u5E94\u8BE5\u51FA\u73B0\u5728\u7EDF\u8BA1
   \u6570\u636E\u7684\u4E0B\u65B9\uFF08\u4EFB\u52A1\u6570\u548C\u6D88\u606F\u6570\uFF09". It is a block row (not a flex row) so it owns the full head
   column width and can ellipsise on its own terms. Row height is one 11px line box, which
   the head has room for: measured inner content goes from ~43px to ~56px against the 65px
   available inside the 72px lane. */
.dtg-head-activity {
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  line-height: 1.2;
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* The status word beside the spinner ("\u8FD0\u884C\u4E2D"). A fixed flex basis so it is never
   squeezed, and it is small text on the head background, so the ordinary label token
   gives it contrast in both skins. */
.dtg-head-status {
  flex: 0 0 auto;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  white-space: nowrap;
}

/* --- working spinner (lane head) ---------------------------------------- */

/* A lane whose agent is working shows this instead of the static status glyph. Same
   IDEA as the dsh-turn-outline plugin's in-progress spinner, with our own markup,
   tokens and keyframes \u2014 nothing copied from it.

   Drawn with a BORDER RING, not a background image: a ring is one element, needs no
   asset, and takes its colours from currentColor + a theme token, so it is legible in
   both skins for free. 11px keeps it inside the head's existing 24px top row, and
   a fixed flex basis stops it being squeezed by a long name. */
.dtg-spin {
  display: block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1.5px solid var(--dsw-alias-border-l2);
  border-top-color: currentColor;
  animation: dtg-spin 0.8s linear infinite;
}
@keyframes dtg-spin {
  to {
    transform: rotate(360deg);
  }
}
/* Respect the OS setting: no animation at all, and the ring still reads as a
   "something is happening here" dot rather than disappearing. */
@media (prefers-reduced-motion: reduce) {
  .dtg-spin {
    animation: none;
  }
}

/* --- wait blocks (wait_agent) ------------------------------------------- */

/* A wait is a PERIOD: it means "blocked, waiting for a teammate", which is the
   opposite of the turn/step bars it is now drawn ON ("working"). Distinguished from
   a message marker by TEXTURE, not by a new hue: the band is a faint wash with
   diagonal stripes cut out of it by a mask, so the stripe gradient carries no colour
   of its own.

   It shares the ACTIVITY track with the turn band and the step bar, at the user's
   request ("\u7B49\u5F85\u7684\u7070\u8272\u6761\u53EF\u4EE5\u91CD\u5408\u5728 span\uFF0C\u8FD9\u6837\u8868\u8FBE\u66F4\u6E05\u6670"), so WHICH ONE IS ON TOP
   matters. It has to be the band: the span's fill is opaque, and while the band
   painted under it the user could not see where the wait STARTED and ENDED at all.
   It used to paint under simply because the WaitBand element is rendered BEFORE the
   span bars inside dtg-layer and neither carried a z-index. Fixed with a stacking
   order rather than by moving the JSX, so that reordering the layer's children for
   some other reason cannot silently bury the band again. Kept below the axis (3) and
   the lane heads (4), which are the two things it may never cover. */
.dtg-wait {
  position: absolute;
  z-index: 2;
  border-radius: 2px;
  background: var(--dsw-alias-label-tertiary);
  opacity: 0.45;
}
.dtg-wait::after {
  content: '';
  position: absolute;
  inset: 0;
  /* The mask is what makes the stripes: repeating diagonal bands of transparent
     and opaque. No colour value is involved, so it survives every skin. */
  -webkit-mask-image: repeating-linear-gradient(
    135deg,
    transparent 0 2px,
    var(--dsw-alias-bg-layer-1) 2px 4px
  );
  mask-image: repeating-linear-gradient(
    135deg,
    transparent 0 2px,
    var(--dsw-alias-bg-layer-1) 2px 4px
  );
}
/* Outcome is carried by the END cap plus the band's texture, never by hue:
   - still blocking: no end cap, and the band fades out because that end has not
     happened yet;
   - timed out: the end cap is a tall bar ("the clock ran out");
   - a peer arrived: the end cap is a compact tick. */
.dtg-wait-open::after {
  -webkit-mask-image: repeating-linear-gradient(
    135deg,
    transparent 0 2px,
    var(--dsw-alias-bg-layer-1) 2px 4px
  );
  mask-image: repeating-linear-gradient(
    135deg,
    transparent 0 2px,
    var(--dsw-alias-bg-layer-1) 2px 4px
  );
}
.dtg-wait-open {
  -webkit-mask-image: linear-gradient(to right, var(--dsw-alias-bg-layer-1) 55%, transparent 100%);
  mask-image: linear-gradient(to right, var(--dsw-alias-bg-layer-1) 55%, transparent 100%);
}
.dtg-wait-timeout { opacity: 0.6; }
.dtg-wait-unknown { opacity: 0.3; }
/* The two ends the user asked to see. */
.dtg-wait-cap {
  position: absolute;
  top: -1px;
  bottom: -1px;
  width: 2px;
  background: var(--dsw-alias-label-primary);
  border-radius: 1px;
}
.dtg-wait-cap-start { left: 0; }
.dtg-wait-cap-end { right: 0; }
/* A timed-out wait gets a taller end bar, so "nobody came" is visible at a
   glance and not only in the tooltip. */
.dtg-wait-timeout .dtg-wait-cap-end { top: -3px; bottom: -3px; width: 3px; }
.dtg-wait-woken .dtg-wait-cap-end { width: 2px; }

/* Legend swatch for a wait block: the same striped band the chart draws, with
   its start cap visible so the legend explains both ends. */
.dtg-legend-wait {
  display: inline-block;
  width: 16px;
  height: 8px;
  border-radius: 2px;
  background: var(--dsw-alias-label-tertiary);
  opacity: 0.55;
  position: relative;
}
.dtg-legend-wait::before {
  content: '';
  position: absolute;
  left: 0;
  top: -2px;
  bottom: -2px;
  width: 2px;
  background: var(--dsw-alias-label-primary);
}
/* Controls in the toolbar: the range picker and the follow toggle. */
.dtg-control { display: inline-flex; align-items: center; gap: 3px; min-width: 0; }
.dtg-control-label { color: var(--dsw-alias-label-tertiary); font: var(--dsw-font-xxxs-11); white-space: nowrap; }
.dtg-select {
  max-width: 72px;
  /* A native select renders its value on one line; pin it so a narrow bar cannot
     turn the option text into two rows. */
  white-space: nowrap;
  padding: 1px 2px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 3px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  -webkit-app-region: no-drag;
}
/* Follow ON reads as active by SHAPE weight, not only by hue. */
.dtg-btn-on {
  font: var(--dsw-font-xxs-strong-12);
  color: var(--dsw-alias-label-primary);
}

/* --- message detail view ------------------------------------------------ */

.dtg-message-details { max-height: 60%; }
.dtg-message-route {
  font: var(--dsw-font-xxs-strong-12);
  word-break: break-all;
}
.dtg-details-kind {
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
}
/* The FULL body lives here (never in a tooltip): wraps, and scrolls once it
   outgrows the panel. Real bodies run to several thousand characters. */
.dtg-message-body {
  margin: 4px 8px 6px;
  max-height: 40vh;
  overflow: auto;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font: var(--dsw-font-xxxs-11);
  color: var(--dsw-alias-label-secondary);
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 4px;
  padding: 6px 8px;
}
.dtg-muted { color: var(--dsw-alias-label-tertiary); }

/* The key for the transition rail. It is a legend ITEM that holds sub-items, so it
   wraps; the glyphs are printed in ordinary ink, not a lane colour, because the key
   explains the SHAPE (the colour is per-lane and means nothing in a key). */
.dtg-legend-events {
  flex-wrap: wrap;
  gap: 6px;
  color: var(--dsw-alias-label-secondary);
}
.dtg-legend-event {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  white-space: nowrap;
}
.dtg-legend-event > span:first-child {
  font: var(--dsw-font-xxxs-strong-11);
  color: var(--dsw-alias-label-primary);
}

/* --- task transition marks --------------------------------------------- */

/* One small glyph per dated transition, on a rail just under the bar.
   It is positioned from the event's OWN time (scaled by the same msPerPx as the bar),
   so it can be read against the bar's length. The rail is under the bar rather than on
   it because TASK_BAR_HEIGHT is the one measurement on this chart that must stay
   exactly proportional \u2014 overlaying glyphs on a 10px bar would cover it or force it
   taller, and either would undo the "bar length IS duration" rule. */


/* --- message markers --------------------------------------------------- */

/* The human's own prompt is a speech BUBBLE, not an arrow.
   It used to draw the lane arrow inside the punched-out disc, which the user read as
   "\u53D8\u6210\u4E00\u4E2A\u767D\u8272\u6846\u9ED1\u5FC3\u7684\u4E1C\u897F": a dark glyph in a white ring says nothing about who spoke.
   A filled bubble is the shape everyone already reads as "a person typed this", and it
   cannot be confused with the arrows that mean "this lane sent / received". */
.dtg-msg-bubble {
  display: block;
  flex: 0 0 auto;
  color: inherit;
}

/* The marker is an ARROW, and ONLY an arrow.
   Every earlier revision wrapped the glyph in something \u2014 first a 11px disc, then
   a solid/hollow plate \u2014 and the user's complaint was always the same: "\u5916\u9762\u8FD8\u6709\u4E2A
   \u6B63\u65B9\u5F62\u7684\u6846\u4F1A\u8BA9\u91CC\u9762\u7684\u5C16\u5934\u663E\u793A\u4E0D\u6E05\u6670". A frame competes with the tip of the arrow
   for the same few pixels. So the button keeps NO background, NO border and NO
   outline; the SVG path is the entire icon, which is what lets its 2px stroke and
   round caps stay crisp in the 11px track the layout reserves.
   Direction is carried by the arrow itself: it points \u2197 or \u2199, it is filled when
   this lane SENT the message and outlined when it received it, and it is painted
   in the counterpart's lane colour. */
.dtg-msg {
  position: absolute;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: 0;
  border-radius: 0;
  padding: 0;
  /* The decorative layer above is pointer-events: none so the lane background,
     gridlines, bands and spans never swallow a click. The marker is the one
     INTERACTIVE child, so it re-enables hit-testing here. Without this line the
     computed style inherits none, elementFromPoint never returns the marker,
     and clicking a "button" silently does nothing. */
  pointer-events: auto;
}
/* The arrow is INK-ONLY: no plate, no disc, no ring. currentColor is set per
   marker from the counterpart's lane FILL, so the icon carries the other lane's
   identity colour. A hairline of the panel surface behind it (set inline) keeps the
   arrow's edge readable even for a fill that is low-contrast on the panel. */
.dtg-msg-arrow {
  display: block;
  flex: 0 0 auto;
  color: inherit;
}
/* A comfortable hit target that does NOT move the arrow: the layout positions
   this box from the message's real time, so an offset would lie about when the
   message happened. An absolutely-positioned, transparent pseudo-element grows
   the clickable area outward without taking part in layout or paint. */
.dtg-msg[type='button']::before {
  content: '';
  position: absolute;
  top: -5px;
  right: -5px;
  bottom: -5px;
  left: -5px;
}
/* The human's own prompt keeps NO disc and NO ring: the bubble IS the marker.
   It used to be a punched-out white disc with a two-tone ring and an arrow inside, which
   the user described as "\u53D8\u6210\u4E00\u4E2A\u767D\u8272\u6846\u9ED1\u5FC3\u7684\u4E1C\u897F" \u2014 three shapes competing at 11px, and
   the dark glyph in the white ring said nothing about who spoke. The bubble's own outline
   supplies the contrast, and the shared surface halo (set inline, like every other
   marker) keeps it readable over any lane colour. */
.dtg-msg-user {
  background: none;
  border-radius: 0;
  box-shadow: none;
}
/* A turn marker is a context tick, not a message: it keeps the small flat glyph
   so it is never mistaken for a person's arrow. */
.dtg-msg-turn { background: none; }

/* A QUESTION marker: the question-mark glyph, at the instant the model asked the human.
   It carries no direction and no counterpart lane, so the marker's inline colour is its
   STATUS tone rather than a lane colour (set in the component). */
/* Three classes deep ON PURPOSE. The generic glyph rules are the two-class msg+glyph rule
   and the one-class glyph rule (defined LATER in this file), and between
   them they painted this glyph in the INVERTED ink \u2014 measured as pure white, i.e. an
   invisible question mark on the light panel. Matching their specificity would leave the
   outcome to source order, so this rule outranks both instead.
   The ink is the marker's OWN colour, which for a question is its status tone, and the
   marker's 1.5px surface halo is what keeps it readable on any lane tint. */
.dtg-msg.dtg-msg-question .dtg-msg-question-glyph {
  color: inherit;
  font-size: 11px;
  line-height: 1;
}

/* waiting: not yet answered. A slow pulse is the still-pending cue. */
.dtg-msg-q-waiting .dtg-msg-question-glyph {
  animation: dtg-q-pulse 1.6s ease-in-out infinite;
}
@keyframes dtg-q-pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}
/* The OS says no motion: the pulse goes away entirely and the brand ink is left to carry
   the "pending" state on its own. */
@media (prefers-reduced-motion: reduce) {
  .dtg-msg-q-waiting .dtg-msg-question-glyph {
    animation: none;
  }
}

/* The three states are told apart WITHOUT colour: all three are the same vivid red.
     waiting  -> the pulse above
     failed   -> this dashed outline
     answered -> neither, i.e. a plain red mark
   An outline rather than a box-shadow, because the halo is an inline style. currentColor
   keeps it in the marker's own ink, so it stays a shape cue rather than a second colour. */
.dtg-msg-q-failed {
  outline: 1px dashed currentColor;
}

/* --- question detail (popover) ------------------------------------------ */

.dtg-q-status {
  display: inline-block;
  margin-top: 4px;
  padding: 1px 6px;
  border: 1px solid currentColor;
  border-radius: 4px;
  font: var(--dsw-font-xxxs-strong-11);
}
.dtg-q-status-waiting {
  color: var(--dsw-alias-brand-primary);
}
.dtg-q-status-answered {
  color: var(--dsw-alias-label-secondary);
}
.dtg-q-status-failed {
  color: var(--dsw-alias-state-error-primary);
}
/* One block per question: a single call can ask up to four, so they need separating. */
.dtg-q-item {
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}
.dtg-q-header {
  font: var(--dsw-font-xxxs-strong-11);
  color: var(--dsw-alias-label-primary);
  overflow-wrap: anywhere;
}
/* Long prompts WRAP rather than truncate: the body is the one place with room. */
.dtg-q-prompt {
  font: var(--dsw-font-xxs-12);
  color: var(--dsw-alias-label-primary);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
/* THE ANSWER: only what was chosen. A previous version listed every option with its full
   description, which the user rejected as "\u4E0D\u5408\u9002" \u2014 the long explanatory text is not the
   answer. Chosen labels get the emphasis instead. */
.dtg-q-answer {
  margin-top: 3px;
}
.dtg-q-answer-label {
  margin-right: 4px;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
}
.dtg-q-choices {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.dtg-q-choice {
  padding: 1px 6px;
  border: 1px solid var(--dsw-alias-state-success-primary);
  border-radius: 4px;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxxs-strong-11);
  overflow-wrap: anywhere;
}
.dtg-q-custom {
  margin-top: 2px;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxs-12);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.dtg-q-custom-label {
  margin-right: 4px;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
}
.dtg-q-none {
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
}
/* A DISPATCH keeps the ordinary arrow SHAPE \u2014 the parent -> child direction must read
   exactly like every other transfer \u2014 but takes a DASHED stroke. A dispatch is not a
   journalled message: the contract calls it "a directed hand-off inferred from the
   parent/child relationship, NOT a journal message", and a dashed line is the universal
   "derived / provisional" convention. At 11px it is the cheapest treatment that stays
   unmistakable beside the solid teammate arrows, where a second glyph at this size would
   just be noise. */
.dtg-msg-dispatch .dtg-msg-arrow path {
  /* The gap MUST exceed the stroke width, and the cap must be square.
     Measured: with the arrow's own round caps and a 1.4-unit gap at stroke-width 2 the
     two 1-unit round caps bled across the gap and the arrow rendered SOLID \u2014 a dashed
     pattern that is invisible is worse than none, because it reads as "we tried and it
     did not work". Square caps plus an equal dash/gap keep real holes at 12px. */
  stroke-dasharray: 1.6 1.2;
  stroke-linecap: butt;
}
.dtg-msg .dtg-msg-glyph { font-size: 10px; line-height: 1; }
/* The legend arrows use the SAME SVG geometry as the markers, so the key cannot
   drift from the thing it explains. */
.dtg-legend-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
}
.dtg-legend-arrow .dtg-msg-arrow { color: var(--dsw-alias-label-secondary); }

.dtg-msg-glyph {
  font: var(--dsw-font-xxxs-strong-11);
  line-height: 1;
  /* The glyph is the non-colour signal: \u270E = the human's own prompt,
     \u2709 = a delivery, \u25B8 = a turn marker. It sits on the lane's saturated fill,
     so the inverted ink is the readable one there. */
  color: var(--dsw-alias-label-primary-inverted);
}
/* ...except inside the human's punched-out dot, whose fill is the PANEL colour:
   the inverted ink would be white-on-white in a light theme, so this one glyph
   takes the primary ink instead (and the two-tone ring carries the outline). */
.dtg-msg-user .dtg-msg-glyph {
  color: var(--dsw-alias-label-primary);
}
.dtg-msg-count {
  position: absolute;
  left: 12px;
  top: 0;
  font: var(--dsw-font-xxxs-strong-11);
  line-height: 1;
  color: var(--dsw-alias-label-tertiary);
  pointer-events: none;
}
.dtg-legend-msg {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-label-tertiary);
}
.dtg-legend-msg-user {
  background: var(--dsw-alias-bg-layer-1);
  box-shadow:
    0 0 0 2px var(--dsw-alias-label-primary),
    0 0 0 3.5px var(--dsw-alias-label-primary-inverted);
}

/* Frozen board: no pulse, so nothing on screen implies ongoing work. */
.dtg-paused .dtg-step-open { animation: none; }
.dtg-frozen .dtg-step-open { animation: none; }

/* --- now marker -------------------------------------------------------- */
/* A tick label near the right edge sits to the LEFT of its own line, so the headroom's
   clock label is readable instead of clipped by the canvas. */
.dtg-tick-label-flip { transform: translateX(-100%); }

.dtg-now { position: absolute; top: 0; bottom: 0; width: 1.5px; background: var(--dsw-alias-state-business-primary); }
/* Frozen board: the same line, but unmistakably not a live clock. */
.dtg-now-ended {
  background: var(--dsw-alias-label-dimmed);
  border-left: 1px dashed var(--dsw-alias-label-dimmed);
  width: 0;
}
/* The NOW capsule is a BUTTON: clicking it returns to the live edge and switches
  follow back on (the shell owns that state). Accent fill + the panel surface as ink,
  which reads on both skins (the accent is light in the dark skin, dark in the light
  one, and bg-layer-1 is its opposite in both). */
.dtg-now-head {
  position: absolute;
  top: 3px;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 0 6px;
  height: 17px;
  transform: translateX(-50%);
  border: 0;
  border-radius: 4px;
  background: var(--dsw-alias-state-business-primary);
  color: var(--dsw-alias-bg-layer-1);
  font: var(--dsw-font-xxxs-strong-11);
  font-family: var(--ds-font-family-code);
  white-space: nowrap;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
.dtg-now-head:hover { background: var(--dsw-alias-state-business-primary); box-shadow: var(--dsw-shadow-lv1); }
.dtg-now-head:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
.dtg-now-head-ended {
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-secondary);
  cursor: default;
}

/* --- details / notices ------------------------------------------------- */
.dtg-details {
  flex: 0 0 auto;
  max-height: 45%;
  overflow: auto;
  padding: 6px 8px 8px;
  border-top: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
}
.dtg-details-head { display: flex; align-items: flex-start; gap: 6px; }
.dtg-details-title { flex: 1 1 auto; min-width: 0; font: var(--dsw-font-s-strong-14); overflow-wrap: anywhere; }
.dtg-details-body { margin-top: 4px; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; white-space: pre-wrap; }
.dtg-kv { display: flex; gap: 6px; margin-top: 3px; }
.dtg-kv-key { flex: 0 0 auto; color: var(--dsw-alias-label-tertiary); }
.dtg-kv-val { flex: 1 1 auto; min-width: 0; color: var(--dsw-alias-label-secondary); overflow-wrap: anywhere; }
.dtg-code {
  display: block;
  margin: 2px 0 0;
  padding: 2px 4px;
  border-radius: 3px;
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-secondary);
  font-family: var(--ds-font-family-code);
  font-size: 11px;
  overflow-wrap: anywhere;
}
.dtg-hist { margin: 4px 0 0; padding: 0; list-style: none; }
.dtg-hist li { display: flex; gap: 6px; color: var(--dsw-alias-label-secondary); }
.dtg-hist-time { flex: 0 0 auto; color: var(--dsw-alias-label-tertiary); font-family: var(--ds-font-family-code); }
.dtg-notice {
  flex: 0 0 auto;
  padding: 4px 8px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
}
.dtg-notice-error { color: var(--dsw-alias-state-error-primary); }
.dtg-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 100%;
  padding: 16px 12px;
  text-align: center;
  color: var(--dsw-alias-label-tertiary);
}
.dtg-center-title { color: var(--dsw-alias-label-primary); font: var(--dsw-font-s-14); }
.dtg-empty-lane { position: absolute; color: var(--dsw-alias-label-dimmed); font: var(--dsw-font-xxxs-11); white-space: nowrap; }
.dtg-foot {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 0 0 auto;
  height: 32px;
  padding: 0 8px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
}
.dtg-foot-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 5px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  white-space: nowrap;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
.dtg-foot-btn:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dtg-foot-btn:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.dtg-foot-legend { color: var(--dsw-alias-label-tertiary); }
.dtg-foot-legend[aria-expanded='true'] { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-interactive-bg-hover); }
/* The legend popover: anchored above the footer, inside the chart, so it never moves
   the canvas or changes scrollWidth (the trap the old footer legend had). */
.dtg-legend-pop {
  position: absolute;
  right: 8px;
  bottom: 36px;
  z-index: 30;
  width: 248px;
  max-height: 260px;
  overflow: auto;
  padding: 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2);
  box-shadow: var(--dsw-shadow-lv2);
  -webkit-app-region: no-drag;
}
.dtg-legend-pop-title { color: var(--dsw-alias-label-primary); font: var(--dsw-font-xxxs-strong-11); margin-bottom: 6px; }
.dtg-legend-pop-grid { display: flex; flex-wrap: wrap; gap: 6px 12px; color: var(--dsw-alias-label-tertiary); font: var(--dsw-font-xxxs-11); }
.dtg-legend-item { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
.dtg-legend-turn { width: 14px; height: 8px; border-radius: 2px; background: var(--dsw-alias-bg-layer-3); opacity: 0.75; }
.dtg-legend-step { width: 14px; height: 6px; border-radius: 2px; background: var(--dsw-alias-label-tertiary); }
.dtg-legend-card { width: 14px; height: 9px; border: 1px solid var(--dsw-alias-border-l2); border-left: 3px solid var(--dsw-alias-label-secondary); border-radius: 3px; background: var(--dsw-alias-bg-layer-2); }
.dtg-legend-claim { position: relative; width: 18px; height: 6px; border-radius: 2px; background: var(--dsw-alias-label-tertiary); opacity: 0.3; }
.dtg-legend-claim::before { content: ''; position: absolute; left: 35%; top: -2px; width: 2px; height: 10px; border-radius: 1px; background: var(--dsw-alias-state-business-primary); }
.dtg-legend-claim::after { content: ''; position: absolute; left: 35%; right: 0; top: 0; bottom: 0; border-radius: 0 2px 2px 0; background: var(--dsw-alias-state-business-primary); opacity: 0.55; }
.dtg-legend-state { color: var(--dsw-alias-label-secondary); font: var(--dsw-font-xxxs-strong-11); }
/* Build identity: quiet, monospaced, never a call to action. */
.dtg-build {
  padding: 1px 8px 3px;
  font: var(--dsw-font-xxxs-11);
  color: var(--dsw-alias-label-tertiary);
  opacity: 0.7;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dtg-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
@media (prefers-reduced-motion: reduce) {
  .dtg-step-open { animation: none; }
}
/* A hidden tab keeps the last frame but stops animating. */
.dtg-paused .dtg-step-open { animation: none; }

/* --- blank-gap folding ------------------------------------------------- */

/* The folded band is a BUTTON over the lane content: a blank is now an explicit,
   clickable record instead of dead space. Its hatch is token-only and its dashed
   side borders mark the real start/resume edges. */
.dtg-gap-band {
  position: absolute;
  z-index: 5;
  margin: 0;
  padding: 0;
  border: 0;
  border-left: 1px dashed var(--dsw-alias-border-l2);
  border-right: 1px dashed var(--dsw-alias-border-l2);
  background-color: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, transparent);
  background-image: repeating-linear-gradient(
    135deg,
    transparent 0 6px,
    var(--dsw-alias-border-l2) 6px 7px
  );
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  cursor: pointer;
  appearance: none;
  -webkit-app-region: no-drag;
}
.dtg-gap-band-b {
  background-color: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 35%, transparent);
}
.dtg-gap-band:hover,
.dtg-gap-band:focus-visible {
  background-color: var(--dsw-alias-interactive-bg-hover);
  border-color: var(--dsw-alias-brand-primary);
  outline: none;
}
.dtg-gap-band:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: -2px;
}
.dtg-gap-label {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  writing-mode: vertical-rl;
  text-orientation: mixed;
  max-height: calc(100% - 22px);
  overflow: hidden;
  white-space: nowrap;
  pointer-events: none;
  padding: 6px 3px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 9px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  line-height: 1.3;
  letter-spacing: 0.02em;
  box-shadow: var(--dsw-shadow-lv1);
}
.dtg-gap-band:hover .dtg-gap-label,
.dtg-gap-band:focus-visible .dtg-gap-label {
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-brand-primary);
}

/* Axis chip: A = break glyph + compact length, B = glyph only. */
.dtg-gap-chip {
  position: absolute;
  top: 2px;
  z-index: 4;
  height: 20px;
  margin: 0;
  padding: 0 3px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 5px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  font-size: 9px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  appearance: none;
  box-shadow: var(--dsw-shadow-lv1);
  -webkit-app-region: no-drag;
}
.dtg-gap-chip svg { display: block; flex: 0 0 auto; }
.dtg-gap-chip:hover,
.dtg-gap-chip:focus-visible {
  border-color: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-interactive-bg-hover);
  outline: none;
}
.dtg-gap-chip:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 1px;
}
.dtg-gap-chip-b { padding: 0; }

/* Expanded gap: real width, still recorded; the pill is the collapse control. */
.dtg-gap-open-bg {
  position: absolute;
  pointer-events: none;
  background-color: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 42%, transparent);
  background-image: repeating-linear-gradient(
    135deg,
    transparent 0 9px,
    var(--dsw-alias-border-l1) 9px 10px
  );
  border-left: 1px dashed var(--dsw-alias-border-l2);
  border-right: 1px dashed var(--dsw-alias-border-l2);
}
.dtg-gap-open-pill {
  position: absolute;
  z-index: 6;
  display: flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  margin: 0;
  padding: 0 4px 0 7px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 5px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  line-height: 1;
  box-shadow: var(--dsw-shadow-lv1);
  cursor: pointer;
  overflow: hidden;
  appearance: none;
  -webkit-app-region: no-drag;
}
.dtg-gap-open-pill:hover,
.dtg-gap-open-pill:focus-visible {
  border-color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-interactive-bg-hover);
  outline: none;
}
.dtg-gap-open-pill:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 1px;
}
.dtg-gap-open-text {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dtg-gap-open-action {
  flex: 0 0 auto;
  padding: 2px 4px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 3px;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxxs-11);
  line-height: 1;
}
.dtg-gap-open-pill:hover .dtg-gap-open-action { border-color: var(--dsw-alias-brand-primary); }

/* The NOW line must remain visible on top of a folded trailing band. */
.dtg-now { z-index: 7; }

/* Legend swatch for a folded gap. */
.dtg-legend-gap {
  display: inline-block;
  width: 12px;
  height: 9px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 2px;
  background-color: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, transparent);
  background-image: repeating-linear-gradient(
    135deg,
    transparent 0 2px,
    var(--dsw-alias-border-l2) 2px 2.6px
  );
}

/* --- gap detail popover (inside the shared .dtg-popover) ----------------- */
.dtg-gap-peek-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 3px;
}
.dtg-gap-peek-head .dtg-popover-title { flex: 1 1 auto; min-width: 0; }
.dtg-gap-peek-state {
  flex: 0 0 auto;
  padding: 1px 5px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 4px;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  line-height: 1.3;
}
.dtg-gap-peek-state-open { border-style: dashed; color: var(--dsw-alias-label-secondary); }
.dtg-gap-peek-summary {
  margin-bottom: 5px;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxs-strong-12);
  line-height: 1.4;
}
.dtg-gap-peek-grid {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 2px 8px;
  margin-bottom: 5px;
}
.dtg-gap-peek-key { color: var(--dsw-alias-label-tertiary); font: var(--dsw-font-xxxs-11); white-space: nowrap; }
.dtg-gap-peek-val {
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  font-family: var(--ds-font-family-code);
  overflow-wrap: anywhere;
}
.dtg-gap-peek-hint {
  padding-top: 5px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  line-height: 1.45;
}

/* --- shared record row --------------------------------------------------- */
.dtg-gap-row {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  padding: 4px 5px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 7px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
}
.dtg-gap-row-open { border-style: dashed; }
.dtg-gap-swatch {
  flex: 0 0 auto;
  width: 10px;
  height: 24px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 3px;
  background-color: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, transparent);
  background-image: repeating-linear-gradient(
    135deg,
    transparent 0 3px,
    var(--dsw-alias-border-l2) 3px 3.8px
  );
}
.dtg-gap-row-copy { display: flex; flex-direction: column; gap: 2px; flex: 1 1 auto; min-width: 0; }
.dtg-gap-row-title {
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxxs-strong-11);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dtg-gap-row-range {
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  font-family: var(--ds-font-family-code);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dtg-gap-row-btn {
  flex: 0 0 auto;
  height: 22px;
  padding: 0 6px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 4px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
.dtg-gap-row-btn:hover { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-label-primary); }
.dtg-gap-row-btn:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.dtg-gap-row-open .dtg-gap-row-btn { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-label-primary); }

/* --- scheme B fixed records strip --------------------------------------- */
.dtg-gap-strip {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
  min-width: 0;
  min-height: 44px;
  padding: 6px 8px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-app-region: no-drag;
}
.dtg-gap-strip::-webkit-scrollbar { display: none; }
.dtg-gap-strip-head {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: 0 0 auto;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}
.dtg-gap-strip-head > svg { color: var(--dsw-alias-label-tertiary); }
.dtg-gap-strip-title { color: var(--dsw-alias-label-secondary); font: var(--dsw-font-xxxs-strong-11); }
.dtg-gap-strip-total { color: var(--dsw-alias-label-tertiary); font: var(--dsw-font-xxxs-11); }
.dtg-gap-strip-list {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1 1 auto;
  min-width: 0;
}
.dtg-gap-strip-list .dtg-gap-row { flex: 0 0 auto; max-width: 300px; }

/* --- scheme A records + settings popover -------------------------------- */
.dtg-gap-menu {
  position: fixed;
  z-index: 55;
  display: flex;
  flex-direction: column;
  gap: 7px;
  overflow: auto;
  padding: 9px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-shadow-lv2);
  font: var(--dsw-font-xxxs-11);
  -webkit-app-region: no-drag;
}
.dtg-gap-menu-head { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 8px; }
.dtg-gap-menu-title { color: var(--dsw-alias-label-primary); font: var(--dsw-font-xxxs-strong-11); }
.dtg-gap-menu-total { color: var(--dsw-alias-label-tertiary); font: var(--dsw-font-xxxs-11); }
.dtg-gap-settings {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 6px 8px;
}
.dtg-gap-field { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.dtg-gap-field-label { color: var(--dsw-alias-label-tertiary); font: var(--dsw-font-xxxs-11); white-space: nowrap; }
.dtg-gap-select {
  width: 100%;
  height: 24px;
  padding: 0 4px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 5px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxxs-11);
  white-space: nowrap;
  -webkit-app-region: no-drag;
}
.dtg-gap-select:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.dtg-gap-menu-list { display: flex; flex-direction: column; gap: 4px; }
.dtg-gap-menu-list .dtg-gap-row { width: 100%; }
.dtg-gap-menu-note {
  padding: 7px 8px;
  border: 1px dashed var(--dsw-alias-border-l2);
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  line-height: 1.5;
}
.dtg-gap-menu-hint {
  padding-top: 6px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  line-height: 1.5;
}
.dtg-gap-empty {
  padding: 5px 4px;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  line-height: 1.5;
}
`;
assertNoBackticksInCss(BOARD_CSS, "styles.ts BOARD_CSS");
function assertNoBackticksInCss(css, label) {
  const TICK = String.fromCharCode(96);
  const index = css.indexOf(TICK);
  if (index !== -1) {
    const line = css.slice(0, index).split("\n").length;
    throw new Error(
      `${label}: stray ${TICK} in a CSS template literal at line ${line}. Such a character inside a CSS comment terminates the template early and breaks the module transform.`
    );
  }
}

// src/client/ui/styles-shell.ts
var SHELL_CSS = `
/* --- toolbar (480px panel: the row must fit inside 448px) --------------- */
.dtg-topbar {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
  height: 40px;
  min-width: 0;
  padding: 0 8px;
  /* Its own horizontal scroller: at 400px and below the fixed controls must
     scroll sideways instead of wrapping or clipping. The overflow lives HERE,
     never on the chart's scroll container. */
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  -webkit-app-region: no-drag;
}
.dtg-topbar::-webkit-scrollbar { display: none; }
.dtg-topbar > * { flex: 0 0 auto; }
/* The one child that absorbs slack: everything else sizes to its content, so no
   control can be squeezed into a second line. */
.dtg-topbar-spacer { flex: 1 1 auto; min-width: 0; }

/* Blank-gap records trigger. Text + break glyph (not icon-only) because the record
   popover is the approved scheme-A entry point; it sits before the spacer so the
   range/follow/filter/refresh controls keep their edge. */
.dtg-gapbtn {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex: 0 0 auto;
  height: 26px;
  padding: 0 6px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
.dtg-gapbtn:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dtg-gapbtn:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.dtg-gapbtn[aria-expanded='true'] { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-brand-primary); }
.dtg-gapbtn svg { display: block; flex: 0 0 auto; }

.dtg-topbar-source {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxs-12);
  white-space: nowrap;
}
/* The honesty dot: colour is a secondary cue only, the word always carries the
   meaning, so a monochrome skin loses nothing. */
.dtg-topbar-dot {
  flex: 0 0 auto;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.dtg-topbar-source[data-source='partial'] { color: var(--dsw-alias-state-warn-primary); }
.dtg-topbar-source[data-source='live'] { color: var(--dsw-alias-state-warn-primary); }
.dtg-topbar-source[data-source='log'] { color: var(--dsw-alias-label-secondary); }
.dtg-topbar-word {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* The clickable NOW pill. When the board is frozen it degrades to a static
   ended-time readout (same geometry, no pointer affordance). */
.dtg-topbar-now {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 9px;
  border: 1px solid var(--dsw-alias-brand-primary);
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxxs-11);
  white-space: nowrap;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
.dtg-topbar-now:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dtg-topbar-now:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.dtg-topbar-now-label { color: var(--dsw-alias-label-secondary); }
.dtg-topbar-now-time { color: var(--dsw-alias-brand-primary); font: var(--dsw-font-xxxs-strong-11); }
.dtg-topbar-now[data-live='false'] { border-color: var(--dsw-alias-border-l2); cursor: default; }
.dtg-topbar-now[data-live='false']:hover { background: transparent; }
.dtg-topbar-now[data-live='false'] .dtg-topbar-now-time { color: var(--dsw-alias-label-secondary); }

/* The range picker. A native select is kept on purpose: it is the one control
   in this row that must remain keyboard- and screen-reader-native. */
.dtg-topbar-select {
  max-width: 112px;
  height: 26px;
  padding: 0 4px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  white-space: nowrap;
  -webkit-app-region: no-drag;
}
.dtg-topbar-select:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }

/* --- follow switch ------------------------------------------------------ */
.dtg-switch {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 2px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  white-space: nowrap;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
.dtg-switch:hover { color: var(--dsw-alias-label-primary); }
.dtg-switch:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.dtg-switch-track {
  position: relative;
  display: inline-block;
  flex: 0 0 auto;
  width: 26px;
  height: 14px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 7px;
  background: var(--dsw-alias-bg-layer-2);
  transition: background var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}
.dtg-switch-knob {
  position: absolute;
  top: 1px;
  left: 1px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--dsw-alias-label-tertiary);
  transition: left var(--ds-transition-duration-fast) var(--ds-ease-in-out);
}
.dtg-switch[aria-checked='true'] { color: var(--dsw-alias-label-primary); }
.dtg-switch[aria-checked='true'] .dtg-switch-track {
  border-color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-brand-primary);
}
.dtg-switch[aria-checked='true'] .dtg-switch-knob {
  left: 13px;
  background: var(--dsw-alias-bg-layer-1);
}
.dtg-switch-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
@media (prefers-reduced-motion: reduce) {
  .dtg-switch-track, .dtg-switch-knob { transition: none; }
}

/* --- 26x26 icon button + badge ------------------------------------------ */
.dtg-iconbtn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  -webkit-app-region: no-drag;
}
.dtg-iconbtn:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dtg-iconbtn:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.dtg-iconbtn[aria-pressed='true'], .dtg-iconbtn-on {
  border-color: var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-primary);
}
.dtg-iconbtn svg { display: block; }

.dtg-badge {
  position: absolute;
  top: -3px;
  right: -3px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 14px;
  height: 14px;
  padding: 0 3px;
  border-radius: 7px;
  background: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-primary-inverted);
  font: var(--dsw-font-xxxs-strong-11);
  line-height: 1;
  white-space: nowrap;
  pointer-events: none;
}

/* --- reachable loading / empty / error states --------------------------- */
.dtg-state {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 0;
  padding: 24px 20px;
  text-align: center;
  color: var(--dsw-alias-label-tertiary);
}
.dtg-state-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 50%;
  color: var(--dsw-alias-label-tertiary);
}
.dtg-state-title { color: var(--dsw-alias-label-primary); font: var(--dsw-font-s-14); }
.dtg-state-body {
  max-width: 340px;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxs-12);
  overflow-wrap: anywhere;
}
/* The loading skeleton: three rows, so the panel is visibly "not empty yet"
   instead of the old blank frame (the loading branch used to be unreachable). */
.dtg-state-skeleton {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: min(320px, 80%);
}
.dtg-state-skeleton-row {
  height: 10px;
  border-radius: 5px;
  background: var(--dsw-alias-bg-layer-3);
  opacity: 0.6;
  animation: dtg-shell-pulse 1.6s ease-in-out infinite;
}
.dtg-state-skeleton-row:nth-child(2) { width: 82%; }
.dtg-state-skeleton-row:nth-child(3) { width: 64%; }
@keyframes dtg-shell-pulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 0.85; }
}
@media (prefers-reduced-motion: reduce) {
  .dtg-state-skeleton-row { animation: none; }
}
.dtg-state-retry {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 26px;
  padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxs-12);
  cursor: pointer;
  -webkit-app-region: no-drag;
}
.dtg-state-retry:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dtg-state-retry:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }

/* The inline error bar directly under the toolbar. The chart itself is NOT
   unmounted when data already exists: the reader keeps the last frame and the
   bar says why it stopped updating. */
.dtg-state-errorbar {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  flex: 0 0 auto;
  margin: 6px 8px 0;
  padding: 6px 8px;
  border: 1px solid var(--dsw-alias-state-error-primary);
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2);
  -webkit-app-region: no-drag;
}
.dtg-state-errorbar-icon {
  flex: 0 0 auto;
  color: var(--dsw-alias-state-error-primary);
  font: var(--dsw-font-xxxs-strong-11);
  line-height: 1.3;
}
.dtg-state-errorbar-body { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
.dtg-state-errorbar-title {
  color: var(--dsw-alias-state-error-primary);
  font: var(--dsw-font-xxxs-strong-11);
}
.dtg-state-errorbar-detail {
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
}
.dtg-state-errorbar .dtg-state-retry { flex: 0 0 auto; }

/* --- the ONE bottom drawer (task / message / question) ------------------ */
/* The positioning context of the drawer. It wraps ONLY the chart, so the
   drawer overlays the drawing area and never covers the toolbar or the build
   line; the chart is not squeezed because the drawer is absolutely placed. */
.dtg-drawer-host {
  position: relative;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
}
.dtg-drawer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  /* Above the chart's own overlays (axis 3, heads 4, legend popover 30) and below
     the fixed hover popover (40): a hovered task may still explain itself above
     the drawer, but the drawer owns everything that lives inside the chart. */
  z-index: 35;
  display: flex;
  flex-direction: column;
  max-height: 62%;
  border-top: 1px solid var(--dsw-alias-border-l2);
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  background: var(--dsw-alias-bg-layer-2);
  box-shadow: var(--dsw-shadow-lv3);
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxs-12);
  -webkit-app-region: no-drag;
}
.dtg-drawer-grip {
  flex: 0 0 auto;
  width: 32px;
  height: 3px;
  margin: 6px auto 0;
  border-radius: 2px;
  background: var(--dsw-alias-border-l3);
}
.dtg-drawer-head {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
  padding: 6px 8px 6px 12px;
}
.dtg-drawer-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 auto;
  min-width: 0;
}
.dtg-drawer-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font: var(--dsw-font-s-strong-14);
}
.dtg-drawer-status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: 0 0 auto;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  white-space: nowrap;
}
.dtg-drawer-close { margin-left: auto; }
.dtg-drawer-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
  padding: 2px 12px 12px;
  overflow: auto;
  overscroll-behavior: contain;
}
.dtg-drawer-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 3px 10px;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  overflow-wrap: anywhere;
}
.dtg-drawer-meta-key { color: var(--dsw-alias-label-tertiary); }
.dtg-drawer-meta-val { color: var(--dsw-alias-label-secondary); }

/* Status is a 6px dot + a WORD: never colour alone, and never a bordered chip. */
.dtg-state-dot {
  flex: 0 0 auto;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-label-tertiary);
}
.dtg-state-dot-brand { background: var(--dsw-alias-brand-primary); }
.dtg-state-dot-business { background: var(--dsw-alias-state-business-primary); }
.dtg-state-dot-success { background: var(--dsw-alias-state-success-primary); }
.dtg-state-dot-warn { background: var(--dsw-alias-state-warn-primary); }
.dtg-state-dot-error { background: var(--dsw-alias-state-error-primary); }

/* Three-instant timeline: created / claimed / ended, one real clock each. */
.dtg-drawer-times {
  position: relative;
  display: flex;
  gap: 10px;
  padding-bottom: 14px;
}
.dtg-drawer-times::after {
  content: '';
  position: absolute;
  left: 3px;
  right: 3px;
  bottom: 7px;
  height: 1px;
  background: var(--dsw-alias-border-l2);
}
.dtg-drawer-time {
  position: relative;
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding-bottom: 10px;
}
.dtg-drawer-time-label {
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dtg-drawer-time-value {
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxxs-strong-11);
  font-family: var(--ds-font-family-code);
  white-space: nowrap;
}
.dtg-drawer-time-value-muted { color: var(--dsw-alias-label-tertiary); }
.dtg-drawer-time-dot {
  position: absolute;
  left: 0;
  bottom: 3px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-label-tertiary);
  box-shadow: 0 0 0 2px var(--dsw-alias-bg-layer-2);
}
.dtg-drawer-time-dot-brand { background: var(--dsw-alias-state-business-primary); }
.dtg-drawer-time-dot-success { background: var(--dsw-alias-state-success-primary); }

/* Two-column KV block (owner / blockedBy / lane / scopes / revision / run). */
.dtg-drawer-kv {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px 12px;
  margin: 0;
}
.dtg-drawer-kv-item { display: flex; gap: 8px; min-width: 0; }
.dtg-drawer-kv dt, .dtg-drawer-kv dd { margin: 0; }
.dtg-drawer-kv-key {
  flex: 0 0 auto;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
}
.dtg-drawer-kv-val {
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  overflow-wrap: anywhere;
}
.dtg-drawer-section { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.dtg-drawer-section-title {
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
}
.dtg-drawer-desc {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxs-12);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.dtg-drawer-note {
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  overflow-wrap: anywhere;
}
.dtg-drawer-pre {
  margin: 0;
  max-height: 34vh;
  padding: 6px 8px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxs-12);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  overflow: auto;
}
.dtg-drawer-code {
  display: block;
  padding: 4px 6px;
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-state-error-primary);
  font-family: var(--ds-font-family-code);
  font-size: 11px;
  overflow-wrap: anywhere;
}
.dtg-drawer-hist {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.dtg-drawer-hist li {
  display: flex;
  gap: 8px;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  overflow-wrap: anywhere;
}
.dtg-drawer-hist-time {
  flex: 0 0 auto;
  color: var(--dsw-alias-label-tertiary);
  font-family: var(--ds-font-family-code);
}

/* Question blocks: one per question, 1-4 per call, rendered in order. */
.dtg-drawer-question {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 8px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}
.dtg-drawer-question-first { padding-top: 0; border-top: 0; }
.dtg-drawer-question-head {
  display: flex;
  align-items: baseline;
  gap: 6px;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxxs-strong-11);
  overflow-wrap: anywhere;
}
.dtg-drawer-question-index {
  flex: 0 0 auto;
  color: var(--dsw-alias-label-tertiary);
  font-family: var(--ds-font-family-code);
}
.dtg-drawer-question-prompt {
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxs-12);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.dtg-drawer-answer { display: flex; flex-direction: column; gap: 3px; }
.dtg-drawer-answer-label {
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
}
.dtg-drawer-choice {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxxs-strong-11);
  overflow-wrap: anywhere;
}
.dtg-drawer-choice-mark {
  flex: 0 0 auto;
  color: var(--dsw-alias-state-success-primary);
}
.dtg-drawer-custom {
  display: flex;
  gap: 6px;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxs-12);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

/* --- raw / rendered toggle --------------------------------------------- */
/* A text button, not an icon: "\u539F\u6587 / \u6E32\u67D3" says exactly what changes, and the two
   states are a word apart (an icon would need a tooltip to be understood). */
.dtg-raw-toggle {
  flex: 0 0 auto;
  height: 22px;
  padding: 0 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  white-space: nowrap;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
.dtg-raw-toggle:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dtg-raw-toggle:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.dtg-raw-toggle[aria-pressed='true'] {
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-label-secondary);
}

/* --- rendered markdown -------------------------------------------------- */
/* The transcript is authored as Markdown; the drawer renders it by default and the
   raw toggle reveals the source. Kept deliberately compact: chat bodies are dense and
   the panel is 480px wide. */
.dtg-md {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxs-12);
  overflow-wrap: anywhere;
}
.dtg-md-p { margin: 0; }
.dtg-md-heading {
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxxs-strong-11);
  line-height: 1.4;
}
.dtg-md-h1, .dtg-md-h2 { font: var(--dsw-font-xxs-strong-12); }
.dtg-md-h3, .dtg-md-h4, .dtg-md-h5, .dtg-md-h6 { font: var(--dsw-font-xxxs-strong-11); }
.dtg-md-code {
  padding: 0 3px;
  border-radius: 3px;
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-primary);
  font-family: var(--ds-font-family-code);
  font-size: 11px;
}
.dtg-md-pre {
  margin: 0;
  padding: 6px 8px;
  max-height: 30vh;
  overflow: auto;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-family: var(--ds-font-family-code);
  font-size: 11px;
  line-height: 1.5;
  white-space: pre;
}
.dtg-md-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.dtg-md-quote {
  margin: 0;
  padding: 2px 0 2px 9px;
  border-left: 2px solid var(--dsw-alias-border-l3);
  color: var(--dsw-alias-label-tertiary);
}
.dtg-md-hr {
  width: 100%;
  height: 1px;
  margin: 2px 0;
  border: 0;
  background: var(--dsw-alias-border-l1);
}
.dtg-md-link {
  color: var(--dsw-alias-state-business-primary);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.dtg-drawer-message { min-width: 0; }

/* --- expanded detail (modal) ------------------------------------------- */
/* The drawer's expand step: the SAME body node, in a dialog that covers the whole APP.
   It is portaled to <body>, so position:fixed is relative to the VIEWPORT and the
   dialog is centered on the application rather than inside the sidebar column. */
.dtg-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: var(--dsw-alias-bg-mask-1);
  -webkit-app-region: no-drag;
}
.dtg-modal-card {
  display: flex;
  flex-direction: column;
  width: min(760px, 92vw);
  max-height: min(88vh, 760px);
  min-height: 0;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: var(--dsw-shadow-lv3);
}
.dtg-modal-head {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  flex: 0 0 auto;
  padding: 10px 12px 8px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.dtg-modal-head .dtg-drawer-heading { flex: 1 1 auto; min-width: 0; }
.dtg-modal-close { margin-left: auto; }
.dtg-modal-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding: 10px 12px 12px;
  overscroll-behavior: contain;
}
/* In the dialog the text is the point: let it use the whole height and scroll the
   BODY, not a nested 34vh box. */
.dtg-modal-body .dtg-drawer-pre { max-height: none; }
`;
assertNoBackticksInCss(SHELL_CSS, "styles-shell.ts SHELL_CSS");

// src/client/ui/BoardView.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var WINDOW_SPAN_PRESETS = [
  { ms: 5 * 6e4, label: "5m" },
  { ms: 15 * 6e4, label: "15m" },
  { ms: 30 * 6e4, label: "30m" },
  { ms: 60 * 6e4, label: "1h" },
  { ms: 3 * 60 * 6e4, label: "3h" }
];
var POLL_MS = 5e3;
var NOW_MS = 1e3;
function nextTaskSelection(previous, taskId) {
  if (taskId === null) return previous !== null && previous.kind === "task" ? null : previous;
  return { kind: "task", id: taskId };
}
function nextMessageSelection(previous, key) {
  if (key === null) return previous !== null && previous.kind === "message" ? null : previous;
  return { kind: "message", key };
}
function messageDrawerKind(message) {
  return message.kind === "question" && message.question !== void 0 ? "question" : "message";
}
var styleMounts = 0;
function LaneFilterMenu({
  anchor,
  lanes,
  hidden,
  workingOnly,
  onToggle,
  onToggleWorking,
  onClose
}) {
  const ref = (0, import_react2.useRef)(null);
  (0, import_react2.useEffect)(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    const onPointer = (event) => {
      const target = event.target;
      if (target !== null && (ref.current?.contains(target) === true || anchor.contains(target))) return;
      onClose();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [anchor, onClose]);
  const rect = anchor.getBoundingClientRect();
  const MARGIN = 6;
  const MIN_USABLE_H = 90;
  const MAX_H = 240;
  const space = overlaySpace(anchor);
  const boundsW = space.bounds.width;
  const boundsH = space.bounds.bottom - space.bounds.top;
  const relTop = rect.top - space.offsetY;
  const relLeft = rect.left - space.offsetX;
  const relBottom = relTop + rect.height;
  const width = Math.min(240, Math.max(120, boundsW - 2 * MARGIN));
  const roomBelow = boundsH - relBottom - 2 * MARGIN;
  const roomAbove = relTop - 2 * MARGIN;
  const flipAbove = roomBelow < MAX_H && roomAbove > roomBelow;
  const room = Math.max(0, flipAbove ? roomAbove : roomBelow);
  const maxHeight = Math.max(MIN_USABLE_H, Math.min(MAX_H, room));
  const maxLeft = Math.max(MARGIN, boundsW - width - MARGIN);
  const left = relLeft + width <= boundsW - MARGIN ? Math.max(MARGIN, relLeft) : maxLeft;
  const style = {
    left,
    top: flipAbove ? relTop - MARGIN - maxHeight : relBottom + MARGIN,
    maxHeight,
    width
  };
  const pinned = lanes.filter((lane) => isPinnedLane(lane));
  const filterable = lanes.filter((lane) => !isPinnedLane(lane));
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-menu", style, ref, role: "group", "aria-label": uiLabel("laneFilterLabel"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "button",
      {
        type: "button",
        className: workingOnly ? "dtg-menu-mode dtg-menu-mode-on" : "dtg-menu-mode",
        onClick: onToggleWorking,
        role: "switch",
        "aria-checked": workingOnly,
        "aria-label": uiLabel("laneFilterWorking"),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-menu-mode-track", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-menu-mode-knob", "aria-hidden": "true" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-menu-mode-label", children: uiLabel("laneFilterWorking") })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-menu-sep", "aria-hidden": "true" }),
    pinned.map((lane) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-menu-row dtg-menu-row-pinned", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "checkbox", checked: true, disabled: true, "aria-label": `${lane.name} \xB7 ${uiLabel("laneFilterPinned")}`, readOnly: true }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-menu-name", children: lane.name }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-menu-note", children: uiLabel("laneFilterPinned") })
    ] }, lane.id)),
    filterable.map((lane) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "dtg-menu-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "input",
        {
          type: "checkbox",
          checked: !hidden.has(lane.id),
          onChange: () => onToggle(lane.id),
          "aria-label": lane.name
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-menu-name", children: lane.name })
    ] }, lane.id))
  ] });
}
function useBoardStyles() {
  (0, import_react2.useEffect)(() => {
    if (typeof document === "undefined") return;
    let element = document.getElementById(STYLE_ELEMENT_ID);
    if (element === null) {
      element = document.createElement("style");
      element.id = STYLE_ELEMENT_ID;
      element.setAttribute("data-dsh-task-gantt", "");
      document.head.appendChild(element);
    }
    element.textContent = `${BOARD_CSS}
${SHELL_CSS}`;
    styleMounts += 1;
    return () => {
      styleMounts -= 1;
      if (styleMounts <= 0) document.getElementById(STYLE_ELEMENT_ID)?.remove();
    };
  }, []);
}
function FilterIcon() {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 16 16", width: 14, height: 14, "aria-hidden": "true", focusable: "false", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M2.5 3.5h11l-4.2 5v4.1l-2.6-1.5V8.5z" }) });
}
function RefreshIcon() {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("svg", { viewBox: "0 0 16 16", width: 14, height: 14, "aria-hidden": "true", focusable: "false", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M13 8a5 5 0 1 1-1.6-3.7" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M13 2.6v3.2H9.8" })
  ] });
}
function CloseIcon() {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 16 16", width: 14, height: 14, "aria-hidden": "true", focusable: "false", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M3.8 3.8l8.4 8.4M12.2 3.8l-8.4 8.4" }) });
}
function ExpandIcon() {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 16 16", width: 14, height: 14, "aria-hidden": "true", focusable: "false", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M6 2.5H2.5V6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10" }) });
}
function EmptyIcon() {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 20 20", width: 18, height: 18, "aria-hidden": "true", focusable: "false", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M3 6.2h14M3 10h9M3 13.8h6" }) });
}
function TopBar({
  timeline,
  now,
  tzOffsetMinutes,
  windowSpanMs,
  follow,
  hiddenCount,
  workingOnly,
  filterOpen,
  filterButtonRef,
  gapMenuOpen,
  gapMenuButtonRef,
  onToggleFollow,
  onChangeSpan,
  onToggleFilter,
  onRefresh,
  onJumpToNow,
  onToggleGapMenu
}) {
  const live = timeline !== null && timeline.live !== false;
  const source = timeline?.source ?? "log";
  const sourceHint = timeline === null ? t("sourceLog") : [t("sourceLog"), t("sourcePartial"), t("sourceLive")].join(" / ");
  const nowText = formatClock(now, tzOffsetMinutes, { seconds: false });
  const endedAt = timeline === null ? now : timeline.range.end ?? timeline.generatedAt;
  const filterState = [
    hiddenCount === 0 ? null : `\u2212${hiddenCount}`,
    workingOnly ? uiLabel("laneFilterWorkingActive") : null
  ].filter((part) => part !== null).join(" \xB7 ");
  const filterAria = filterState === "" ? uiLabel("laneFilterLabel") : `${uiLabel("laneFilterLabel")} \xB7 ${filterState}`;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-topbar", role: "toolbar", "aria-label": t("tabTitle"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "dtg-topbar-source", "data-source": source, title: sourceHint, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-topbar-dot", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-topbar-word", children: uiLabel("sessionLog") })
    ] }),
    timeline === null ? null : live ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "button",
      {
        type: "button",
        className: "dtg-topbar-now",
        "data-live": "true",
        onClick: onJumpToNow,
        title: uiLabel("jumpToNow"),
        "aria-label": `${uiLabel("jumpToNow")} ${uiLabel("nowLabel")} ${nowText}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-topbar-now-label", children: uiLabel("nowLabel") }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-topbar-now-time", children: nowText })
        ]
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "dtg-topbar-now", "data-live": "false", title: uiLabel("frozenHint"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-topbar-now-label", children: uiLabel("endedLabel") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-topbar-now-time", children: formatClock(endedAt, tzOffsetMinutes, { seconds: false }) })
    ] }),
    timeline === null ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "button",
      {
        type: "button",
        ref: gapMenuButtonRef,
        className: "dtg-gapbtn",
        "aria-haspopup": "dialog",
        "aria-expanded": gapMenuOpen,
        "aria-label": uiLabel("gapRecordsHint"),
        title: uiLabel("gapRecordsHint"),
        onClick: onToggleGapMenu,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { width: "11", height: "11", viewBox: "0 0 12 12", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "path",
            {
              d: "M2 1v3.1l4 1.9-4 1.9V11M10 1v3.1L6 6l4 1.9V11",
              stroke: "currentColor",
              strokeWidth: "1.35",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: uiLabel("gapMenuTitle") })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-topbar-spacer" }),
    timeline === null ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "select",
        {
          className: "dtg-topbar-select",
          "aria-label": uiLabel("rangeLabel"),
          title: uiLabel("rangeHint"),
          value: windowSpanMs === null ? "all" : String(windowSpanMs),
          onChange: (event) => onChangeSpan(event.target.value),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "all", children: uiLabel("rangeAllTimes") }),
            WINDOW_SPAN_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: String(preset.ms), children: preset.label }, preset.ms))
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "button",
        {
          type: "button",
          className: "dtg-switch",
          role: "switch",
          "aria-checked": follow,
          "aria-label": uiLabel("followShort"),
          onClick: onToggleFollow,
          title: uiLabel("followHint"),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-switch-track", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-switch-knob", "aria-hidden": "true" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-switch-label", children: uiLabel("followShort") })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "button",
        {
          type: "button",
          ref: filterButtonRef,
          className: "dtg-iconbtn",
          onClick: onToggleFilter,
          title: uiLabel("laneFilterHint"),
          "aria-label": filterAria,
          "aria-expanded": filterOpen,
          "aria-haspopup": "true",
          "aria-pressed": hiddenCount > 0 || workingOnly,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(FilterIcon, {}),
            hiddenCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-badge", "aria-hidden": "true", children: `\u2212${hiddenCount}` }) : null
          ]
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "button",
      {
        type: "button",
        className: "dtg-iconbtn",
        onClick: onRefresh,
        title: uiLabel("refresh"),
        "aria-label": uiLabel("refresh"),
        children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(RefreshIcon, {})
      }
    )
  ] });
}
function ErrorBar({
  title,
  detail,
  onRetry
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-state-errorbar", role: "alert", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-state-errorbar-icon", "aria-hidden": "true", children: "!" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-state-errorbar-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-state-errorbar-title", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-state-errorbar-detail", children: detail })
    ] }),
    onRetry === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "dtg-state-retry", onClick: onRetry, children: t("retry") })
  ] });
}
function DetailModal({
  label,
  title,
  word,
  tone,
  raw,
  onToggleRaw,
  onClose,
  children
}) {
  const ref = (0, import_react2.useRef)(null);
  const [viewportFix, setViewportFix] = (0, import_react2.useState)(null);
  (0, import_react2.useLayoutEffect)(() => {
    const element = ref.current;
    if (element === null || typeof window === "undefined") return;
    const rect = element.getBoundingClientRect();
    if (Math.abs(rect.left) < 1 && Math.abs(rect.top) < 1 && Math.abs(rect.width - window.innerWidth) < 1 && Math.abs(rect.height - window.innerHeight) < 1) {
      return;
    }
    setViewportFix({
      left: -rect.left,
      top: -rect.top,
      width: window.innerWidth,
      height: window.innerHeight
    });
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "div",
    {
      className: "dtg-modal",
      role: "presentation",
      ref,
      style: viewportFix ?? void 0,
      onClick: onClose,
      children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "div",
        {
          className: "dtg-modal-card",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": label,
          onClick: (event) => event.stopPropagation(),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-modal-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-heading", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-title", title, children: title }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(StatusWord, { tone, word })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "button",
                {
                  type: "button",
                  className: "dtg-raw-toggle",
                  onClick: onToggleRaw,
                  "aria-pressed": raw,
                  title: uiLabel("rawToggleHint"),
                  children: raw ? uiLabel("renderedText") : uiLabel("rawText")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "button",
                {
                  type: "button",
                  className: "dtg-iconbtn dtg-modal-close",
                  onClick: onClose,
                  title: uiLabel("close"),
                  "aria-label": uiLabel("close"),
                  autoFocus: true,
                  children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CloseIcon, {})
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-modal-body", children })
          ]
        }
      )
    }
  );
}
function StatusWord({ tone, word }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "dtg-drawer-status", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `dtg-state-dot dtg-state-dot-${tone}`, "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: word })
  ] });
}
function taskTone(task) {
  switch (task.status) {
    case "in_progress":
      return "business";
    case "completed":
    case "deleted":
      return "success";
    default:
      return "neutral";
  }
}
function questionTone(status) {
  switch (status) {
    case "waiting":
      return "business";
    case "failed":
      return "error";
    default:
      return "success";
  }
}
function questionStatusWord(status) {
  if (status === "waiting") return uiLabel("questionStatusWaiting");
  if (status === "failed") return uiLabel("questionStatusFailed");
  return uiLabel("questionStatusAnswered");
}
function TaskDrawerBody({
  task,
  now,
  generatedAt,
  tzOffsetMinutes,
  raw
}) {
  const run = taskRunTimes(task, now);
  const claimed = run.startedIsFallback ? null : run.started;
  const hasHistory = task.history.length > 0;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-times", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-time", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-time-label", children: uiLabel("histCreated") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: hasHistory ? "dtg-drawer-time-value" : "dtg-drawer-time-value dtg-drawer-time-value-muted", children: hasHistory ? formatDateTime(run.created, tzOffsetMinutes) : "\u2014" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-time-dot", "aria-hidden": "true" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-time", title: claimed === null ? uiLabel("taskStartedFromCreated") : void 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-time-label", children: uiLabel("histClaimed") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: claimed === null ? "dtg-drawer-time-value dtg-drawer-time-value-muted" : "dtg-drawer-time-value", children: claimed === null ? "\u2014" : formatDateTime(claimed, tzOffsetMinutes) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: claimed === null ? "dtg-drawer-time-dot" : "dtg-drawer-time-dot dtg-drawer-time-dot-brand", "aria-hidden": "true" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-time", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-time-label", children: uiLabel("histCompleted") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: run.ended === null ? "dtg-drawer-time-value dtg-drawer-time-value-muted" : "dtg-drawer-time-value", children: run.ended === null ? uiLabel("taskNotEnded") : formatDateTime(run.ended, tzOffsetMinutes) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: run.ended === null ? "dtg-drawer-time-dot" : "dtg-drawer-time-dot dtg-drawer-time-dot-success", "aria-hidden": "true" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("dl", { className: "dtg-drawer-kv", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-kv-item", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dt", { className: "dtg-drawer-kv-key", children: t("taskOwner") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dd", { className: "dtg-drawer-kv-val", children: task.owner ?? t("unassigned") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-kv-item", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dt", { className: "dtg-drawer-kv-key", children: t("taskBlockedBy") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dd", { className: "dtg-drawer-kv-val", children: task.blockedBy.length === 0 ? uiLabel("blockedByNone") : task.blockedBy.join(", ") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-kv-item", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dt", { className: "dtg-drawer-kv-key", children: uiLabel("laneLabel") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dd", { className: "dtg-drawer-kv-val", children: task.laneId })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-kv-item", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dt", { className: "dtg-drawer-kv-key", children: t("taskWriteScopes") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dd", { className: "dtg-drawer-kv-val", children: task.writeScopes.length === 0 ? uiLabel("scopesNone") : task.writeScopes.join(", ") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-kv-item", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dt", { className: "dtg-drawer-kv-key", children: uiLabel("revisionLabel") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dd", { className: "dtg-drawer-kv-val", children: `r${task.revision}` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-kv-item", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dt", { className: "dtg-drawer-kv-key", children: uiLabel("taskDuration") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("dd", { className: "dtg-drawer-kv-val", children: hasHistory ? formatDuration(run.durationMs) : uiLabel("taskDurationUnknown") })
      ] })
    ] }),
    task.description === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-drawer-section", children: task.description === "" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-note", children: "\u2014" }) : raw ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dtg-drawer-desc", children: task.description }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-drawer-desc", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Markdown, { source: task.description }) }) }),
    task.writeScopeWarnings.length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-section", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-section-title", children: uiLabel("notesLabel") }),
      task.writeScopeWarnings.map((warning, index) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-note", children: warning }, `${warning}:${index}`))
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-section", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-section-title", title: `${uiLabel("historySource")} \xB7 ${formatDateTime(generatedAt, tzOffsetMinutes)}`, children: uiLabel("historyLabel") }),
      task.history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-note", children: uiLabel("noHistory") }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ul", { className: "dtg-drawer-hist", children: task.history.map((event, index) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-hist-time", children: formatDateTime(event.time, tzOffsetMinutes) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: `${historyActionText(event.action)}${event.revision === void 0 ? "" : ` \xB7 r${event.revision}`} \xB7 ${event.sessionId}` })
      ] }, `${event.time}:${index}`)) })
    ] })
  ] });
}
function MessageDrawerBody({
  laneId,
  laneName,
  message,
  direction,
  tzOffsetMinutes,
  raw
}) {
  const detail = messageDetail(
    {
      kind: message.kind,
      time: message.time,
      direction,
      from: message.from,
      to: message.to,
      preview: message.preview,
      body: message.body,
      laneName
    },
    { you: t("you"), recipientUnrecorded: uiLabel("messageRecipientUnrecorded") },
    (time) => formatDateTime(time, tzOffsetMinutes)
  );
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-meta", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { "data-message-route": detail.route, "data-message-direction": detail.direction, children: detail.route }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-meta-key", children: uiLabel("messageWhenLabel") }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-meta-val", children: detail.when })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-meta-key", children: uiLabel("messageKindLabel") }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-meta-val", children: detail.kind })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-meta-key", children: uiLabel("messageLaneLabel") }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-meta-val", children: laneId })
      ] })
    ] }),
    detail.maybeTruncated ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-drawer-note", children: uiLabel("messageTruncated", { max: MESSAGE_PREVIEW_MAX }) }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "div",
      {
        className: "dtg-drawer-message",
        "data-message-body": "",
        "data-message-body-length": detail.body.length,
        "data-message-has-body": detail.hasBody ? "true" : "false",
        children: !detail.hasBody ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-note", children: uiLabel("messageNoBody") }) : raw ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("pre", { className: "dtg-drawer-pre", children: detail.body }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Markdown, { source: detail.body })
      }
    )
  ] });
}
function QuestionBlock({
  item,
  index,
  status,
  raw
}) {
  const answered = status === "answered";
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: index === 0 ? "dtg-drawer-question dtg-drawer-question-first" : "dtg-drawer-question", "data-question-index": index, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-question-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-question-index", "aria-hidden": "true", children: `Q${index + 1}` }),
      item.header === void 0 || item.header === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: item.header })
    ] }),
    raw ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-drawer-question-prompt", children: item.prompt }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-drawer-question-prompt", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Markdown, { source: item.prompt }) }),
    answered ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-answer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-answer-label", children: uiLabel("questionAnswerLabel") }),
      item.selected.map((label) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "dtg-drawer-choice", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-choice-mark", "aria-hidden": "true", children: "\u2713" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: label })
      ] }, label)),
      item.custom === void 0 || item.custom === "" ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-custom", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-answer-label", children: uiLabel("questionCustomLabel") }),
        raw ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: item.custom }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Markdown, { source: item.custom })
      ] }),
      item.selected.length === 0 && (item.custom === void 0 || item.custom === "") ? (
        // An empty selection is a REAL outcome (the human typed instead); the wording
        // describes the RECORD, never what the person did.
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-drawer-note", children: uiLabel("questionNoSelectionRecorded") })
      ) : null
    ] }) : null
  ] });
}
function QuestionDrawerBody({
  question,
  when,
  laneName,
  raw
}) {
  const status = question?.status ?? "answered";
  const items = question?.questions ?? [];
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-meta", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: when }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-meta-key", children: uiLabel("messageLaneLabel") }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-meta-val", children: laneName })
      ] })
    ] }),
    status === "failed" ? (
      // A rejected call never reached the human, so there is nothing to answer and
      // nothing to choose: state the code and the reason instead of empty choices.
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-section", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-note", children: uiLabel("questionFailedHint") }),
        question?.errorCode === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { className: "dtg-drawer-code", children: question.errorCode })
      ] })
    ) : status === "waiting" ? items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(QuestionBlock, { item, index, status, raw }, `${item.id}:${index}`)) : question?.unparsed === true ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-section", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-note", children: uiLabel("questionUnparsed") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("pre", { className: "dtg-drawer-pre", children: question.raw ?? "" })
    ] }) : items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(QuestionBlock, { item, index, status, raw }, `${item.id}:${index}`))
  ] });
}
function BoardView({ sessionId, visible, routeBase, navigate }) {
  const [data, setData] = (0, import_react2.useState)(null);
  const [error, setError] = (0, import_react2.useState)(null);
  const [now, setNow] = (0, import_react2.useState)(() => Date.now());
  const [reloadKey, setReloadKey] = (0, import_react2.useState)(0);
  const [selection, setSelection] = (0, import_react2.useState)(null);
  const [windowSpanMs, setWindowSpanMs] = (0, import_react2.useState)(null);
  const [follow, setFollow] = (0, import_react2.useState)(true);
  const [recenterKey, setRecenterKey] = (0, import_react2.useState)(0);
  const [hiddenLanes, setHiddenLanes] = (0, import_react2.useState)(() => /* @__PURE__ */ new Set());
  const [workingOnly, setWorkingOnly] = (0, import_react2.useState)(false);
  const [filterOpen, setFilterOpen] = (0, import_react2.useState)(false);
  const [detailExpanded, setDetailExpanded] = (0, import_react2.useState)(false);
  const [rawText, setRawText] = (0, import_react2.useState)(false);
  const filterButtonRef = (0, import_react2.useRef)(null);
  const [gapPreferences, setGapPreferences] = (0, import_react2.useState)(() => loadGapPreferences());
  const [gapMenuOpen, setGapMenuOpen] = (0, import_react2.useState)(false);
  const gapMenuButtonRef = (0, import_react2.useRef)(null);
  const updateGapPreferences = (0, import_react2.useCallback)((next) => {
    const normalized = normalizeGapPreferences(next);
    setGapPreferences(normalized);
    saveGapPreferences(normalized);
  }, []);
  const closeGapMenu = (0, import_react2.useCallback)(() => setGapMenuOpen(false), []);
  const toggleGapMenu = (0, import_react2.useCallback)(() => setGapMenuOpen((open) => !open), []);
  const shownData = (0, import_react2.useMemo)(
    () => data === null ? null : filterTimelineLanes(data, hiddenLanes, data.lanes, workingOnly),
    [data, hiddenLanes, workingOnly]
  );
  useBoardStyles();
  const routeBaseRef = (0, import_react2.useRef)(routeBase);
  routeBaseRef.current = routeBase;
  const navigateRef = (0, import_react2.useRef)(navigate);
  navigateRef.current = navigate;
  const onNavigate = (0, import_react2.useCallback)((target) => {
    const opener = navigateRef.current;
    if (opener === void 0) return false;
    try {
      return opener(target) === true;
    } catch {
      return false;
    }
  }, []);
  (0, import_react2.useEffect)(() => {
    if (!visible) return;
    let disposed = false;
    const controller = new AbortController();
    const load = async () => {
      try {
        const value = await fetchTimeline(sessionId, {
          signal: controller.signal,
          routeBase: routeBaseRef.current
        });
        if (disposed) return;
        setData(value);
        setError(null);
        setNow(Date.now());
      } catch (cause) {
        if (disposed || controller.signal.aborted) return;
        setError(cause instanceof Error ? cause.message : String(cause));
      }
    };
    void load();
    const timer = window.setInterval(() => {
      void load();
    }, POLL_MS);
    return () => {
      disposed = true;
      controller.abort();
      window.clearInterval(timer);
    };
  }, [sessionId, visible, reloadKey]);
  const live = data !== null && data.live !== false;
  (0, import_react2.useEffect)(() => {
    if (!visible || !live) return;
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), NOW_MS);
    return () => window.clearInterval(timer);
  }, [visible, live]);
  const selectedTaskId = selection !== null && selection.kind === "task" ? selection.id : null;
  const selectedMessageKey = selection !== null && selection.kind === "message" ? selection.key : null;
  const onSelectTask = (0, import_react2.useCallback)((taskId) => {
    setSelection((previous) => nextTaskSelection(previous, taskId));
  }, []);
  const onSelectMessage = (0, import_react2.useCallback)((key) => {
    setSelection((previous) => nextMessageSelection(previous, key));
  }, []);
  const closeDrawer = (0, import_react2.useCallback)(() => {
    setSelection(null);
    setDetailExpanded(false);
  }, []);
  (0, import_react2.useEffect)(() => {
    setDetailExpanded(false);
    setRawText(false);
  }, [selection]);
  const selectedTask = (0, import_react2.useMemo)(() => {
    if (data === null || selectedTaskId === null) return null;
    const direct = data.tasks.find((task) => task.id === selectedTaskId);
    if (direct !== void 0) return direct;
    for (const lane of data.lanes) {
      const found = lane.tasks.find((task) => task.id === selectedTaskId);
      if (found !== void 0) return found;
    }
    return null;
  }, [data, selectedTaskId]);
  (0, import_react2.useEffect)(() => {
    if (selectedTaskId !== null && selectedTask === null && data !== null) {
      setSelection((previous) => nextTaskSelection(previous, null));
    }
  }, [selectedTaskId, selectedTask, data]);
  const selectedMessage = (0, import_react2.useMemo)(() => {
    if (data === null || selectedMessageKey === null) return null;
    const laneIdOf = speakerLaneMapper(data.lanes);
    let found = null;
    for (const lane of data.lanes) {
      const list = lane.messages ?? [];
      for (let index = 0; index < list.length; index += 1) {
        const message = list[index];
        if (message === void 0) continue;
        const key = `${lane.id}:${message.messageId ?? `${message.kind}:${message.time}:${index}`}`;
        if (key !== selectedMessageKey) continue;
        found = {
          laneId: lane.id,
          // The lane's display name, so a missing recipient can be named
          // instead of printed as "unknown".
          laneName: lane.name !== "" ? lane.name : lane.id,
          message,
          direction: resolveMessageDirection(message, lane.id, laneIdOf).direction
        };
      }
    }
    return found;
  }, [data, selectedMessageKey]);
  (0, import_react2.useEffect)(() => {
    if (selectedMessageKey !== null && selectedMessage === null && data !== null) {
      setSelection((previous) => nextMessageSelection(previous, null));
    }
  }, [selectedMessageKey, selectedMessage, data]);
  (0, import_react2.useEffect)(() => {
    if (!visible) return;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      if (detailExpanded) {
        setDetailExpanded(false);
        return;
      }
      setSelection(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, detailExpanded]);
  const retry = (0, import_react2.useCallback)(() => setReloadKey((key) => key + 1), []);
  const jumpToNow = (0, import_react2.useCallback)(() => {
    setFollow(true);
    setRecenterKey((key) => key + 1);
  }, []);
  const toggleLane = (0, import_react2.useCallback)((laneId) => {
    setHiddenLanes((previous) => {
      const next = new Set(previous);
      if (next.has(laneId)) next.delete(laneId);
      else next.add(laneId);
      return next;
    });
  }, []);
  const onChartClick = (0, import_react2.useCallback)(
    (event) => {
      if (selection === null) return;
      const target = event.target;
      if (target === null) return;
      if (target.closest('button, a, input, select, textarea, label, [role="button"], [data-drawer]') !== null) return;
      setSelection(null);
      setDetailExpanded(false);
    },
    [selection]
  );
  const tzOffsetMinutes = -new Date(now).getTimezoneOffset();
  if (data === null) {
    const failed = error !== null;
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-root", "data-dsh-task-gantt": "", "data-build": BUILD_LABEL, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        TopBar,
        {
          timeline: null,
          now,
          tzOffsetMinutes,
          windowSpanMs,
          follow,
          hiddenCount: hiddenLanes.size,
          workingOnly,
          filterOpen: false,
          filterButtonRef,
          gapMenuOpen: false,
          gapMenuButtonRef,
          onToggleFollow: () => setFollow((value) => !value),
          onChangeSpan: () => void 0,
          onToggleFilter: () => void 0,
          onRefresh: retry,
          onJumpToNow: jumpToNow,
          onToggleGapMenu: toggleGapMenu
        }
      ),
      failed ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ErrorBar, { title: t("errorTitle"), detail: error, onRetry: retry }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-state", role: failed ? "alert" : "status", children: [
        failed ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-state-icon", "aria-hidden": "true", children: "!" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-state-skeleton", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-state-skeleton-row" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-state-skeleton-row" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-state-skeleton-row" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-state-title", children: failed ? t("errorTitle") : t("loading") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-state-body", children: failed ? error : t("tabDescription") }),
        failed ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "dtg-state-retry", onClick: retry, children: t("retry") }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-build", "data-build": BUILD_LABEL, title: BUILD_LABEL, children: BUILD_LABEL })
    ] });
  }
  if (shownData === null) return null;
  let drawerKind = null;
  let drawerTitle = "";
  let drawerStatusWord = "";
  let drawerTone = "neutral";
  let drawerBody = null;
  if (selectedTask !== null) {
    drawerKind = "task";
    drawerTitle = selectedTask.subject === "" ? "\u2014" : selectedTask.subject;
    drawerStatusWord = taskStatusText(selectedTask.status);
    drawerTone = taskTone(selectedTask);
    drawerBody = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      TaskDrawerBody,
      {
        task: selectedTask,
        now,
        generatedAt: shownData.generatedAt,
        tzOffsetMinutes,
        raw: rawText
      }
    );
  } else if (selectedMessage !== null) {
    const message = selectedMessage.message;
    if (messageDrawerKind(message) === "question" && message.question !== void 0) {
      drawerKind = "question";
      drawerTitle = uiLabel("questionRoute");
      drawerStatusWord = questionStatusWord(message.question.status);
      drawerTone = questionTone(message.question.status);
      drawerBody = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        QuestionDrawerBody,
        {
          question: message.question,
          when: formatDateTime(message.time, tzOffsetMinutes),
          laneName: selectedMessage.laneName,
          raw: rawText
        }
      );
    } else {
      drawerKind = "message";
      drawerTitle = uiLabel("messageDetailTitle");
      drawerStatusWord = selectedMessage.direction === "outgoing" ? uiLabel("messageSentMark") : uiLabel("messageReceivedMark");
      drawerTone = selectedMessage.direction === "outgoing" ? "brand" : "business";
      drawerBody = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        MessageDrawerBody,
        {
          laneId: selectedMessage.laneId,
          laneName: selectedMessage.laneName,
          message,
          direction: selectedMessage.direction,
          tzOffsetMinutes,
          raw: rawText
        }
      );
    }
  }
  const drawerLabel = drawerKind === "task" ? uiLabel("detailsTitle") : drawerKind === "message" ? uiLabel("messageDetailTitle") : uiLabel("questionRoute");
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-root", "data-dsh-task-gantt": "", "data-build": BUILD_LABEL, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      TopBar,
      {
        timeline: shownData,
        now,
        tzOffsetMinutes,
        windowSpanMs,
        follow,
        hiddenCount: hiddenLanes.size,
        workingOnly,
        filterOpen,
        filterButtonRef,
        gapMenuOpen,
        gapMenuButtonRef,
        onToggleFollow: () => setFollow((value) => !value),
        onChangeSpan: (raw) => setWindowSpanMs(raw === "all" ? null : Number(raw)),
        onToggleFilter: () => setFilterOpen((open) => !open),
        onRefresh: retry,
        onJumpToNow: jumpToNow,
        onToggleGapMenu: toggleGapMenu
      }
    ),
    error === null ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ErrorBar, { title: t("errorTitle"), detail: error, onRetry: retry }),
    shownData.failure === void 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ErrorBar, { title: uiLabel("failureLabel"), detail: shownData.failure }),
    filterOpen && filterButtonRef.current !== null ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      LaneFilterMenu,
      {
        anchor: filterButtonRef.current,
        lanes: data.lanes,
        hidden: hiddenLanes,
        workingOnly,
        onToggle: toggleLane,
        onToggleWorking: () => setWorkingOnly((value) => !value),
        onClose: () => setFilterOpen(false)
      }
    ) : null,
    shownData.lanes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-state", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-state-icon", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(EmptyIcon, {}) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-state-title", children: t("emptyTitle") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-state-body", children: t("emptyBody") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "dtg-state-retry", onClick: retry, children: uiLabel("refresh") })
    ] }) : (
      /*
       * The drawer's positioning context wraps ONLY the chart. The drawer is
       * absolutely placed at the bottom of this box, so it overlays the drawing
       * area without shrinking it — the old in-flow detail panels could take 45%
       * and 60% at the same time and leave the chart at zero height.
       */
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-host", onClick: onChartClick, "data-drawer-host": "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          GanttChart,
          {
            data: shownData,
            visible,
            now,
            selectedTaskId,
            onSelectTask,
            selectedMessageKey,
            onSelectMessage,
            navigate: onNavigate,
            windowSpanMs,
            follow,
            recenterKey,
            onJumpToNow: jumpToNow,
            gapPreferences,
            onChangeGapPreferences: updateGapPreferences,
            gapMenuOpen,
            onCloseGapMenu: closeGapMenu,
            gapMenuAnchor: gapMenuButtonRef,
            gapSourceData: data,
            onFollowChange: setFollow
          }
        ),
        drawerKind === null ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "section",
          {
            className: "dtg-drawer",
            role: "region",
            "aria-label": drawerLabel,
            "data-drawer": drawerKind,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-drawer-grip", "aria-hidden": "true" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dtg-drawer-heading", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dtg-drawer-title", title: drawerTitle, children: drawerTitle }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(StatusWord, { tone: drawerTone, word: drawerStatusWord })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dtg-raw-toggle",
                    onClick: () => setRawText((value) => !value),
                    "aria-pressed": rawText,
                    title: uiLabel("rawToggleHint"),
                    children: rawText ? uiLabel("renderedText") : uiLabel("rawText")
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dtg-iconbtn dtg-drawer-expand",
                    onClick: () => setDetailExpanded(true),
                    title: uiLabel("expandDetails"),
                    "aria-label": uiLabel("expandDetails"),
                    "aria-haspopup": "dialog",
                    children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ExpandIcon, {})
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dtg-iconbtn dtg-drawer-close",
                    onClick: closeDrawer,
                    title: uiLabel("close"),
                    "aria-label": uiLabel("close"),
                    children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CloseIcon, {})
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-drawer-body", children: drawerBody })
            ]
          }
        )
      ] })
    ),
    drawerKind !== null && detailExpanded ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      DetailModal,
      {
        label: drawerLabel,
        title: drawerTitle,
        word: drawerStatusWord,
        tone: drawerTone,
        raw: rawText,
        onToggleRaw: () => setRawText((value) => !value),
        onClose: () => setDetailExpanded(false),
        children: drawerBody
      }
    ) : null,
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dtg-build", "data-build": BUILD_LABEL, title: BUILD_LABEL, children: BUILD_LABEL })
  ] });
}

// src/client/index.ts
var name = "dsh-task-gantt";
var inject = [];
var SERVICE_NAME = "betterSidebar";
var WORKSPACE_SERVICE = "uiWorkspace";
var TAB_ORDER = 50;
var TAB_EFFECT_LABEL = "dsh-task-gantt: sidebar tab";
injectPanelStyles();
function apply(ctx) {
  injectPanelStyles();
  const mounted = readTabService(ctx);
  if (mounted !== void 0) {
    ctx.effect(() => registerTab(ctx, mounted), TAB_EFFECT_LABEL);
    ctx.effect(() => watchForFirstTeam(ctx, mounted), FIRST_TEAM_EFFECT_LABEL);
    return;
  }
  const canWait = typeof ctx.inject === "function";
  if (!canWait) {
    warn(
      ctx,
      "dsh-task-gantt: no betterSidebar service and no ctx.inject on this context; the task Gantt tab cannot be registered"
    );
    return;
  }
  ctx.inject([SERVICE_NAME], (scoped) => {
    const service = readTabService(scoped);
    if (service === void 0) return;
    scoped.effect(() => registerTab(scoped, service), TAB_EFFECT_LABEL);
    scoped.effect(() => watchForFirstTeam(scoped, service), FIRST_TEAM_EFFECT_LABEL);
  });
  warn(
    ctx,
    "dsh-task-gantt: the betterSidebar service is not mounted; the task Gantt tab stays dormant until dsh-better-sidebar provides it"
  );
}
function readTabService(ctx) {
  const candidate = ctx.get(SERVICE_NAME);
  if (candidate === null || typeof candidate !== "object") return void 0;
  if (typeof candidate.registerTab !== "function") return void 0;
  return candidate;
}
var SESSIONS_SERVICE = "sessions";
var RIGHT_COLUMN_SERVICE = "sidebarRight";
var FIRST_TEAM_EFFECT_LABEL = "dsh-task-gantt: reveal on first teammate";
var AUTO_OPEN_DEBOUNCE_MS = 500;
var AUTO_OPEN_MIN_WIDTH = 768;
var AUTO_OPEN_HEARTBEAT_MS = 2e3;
var SIDE_THREAD_TITLE_PREFIX = "Side: ";
function sessionRowsOf(snapshot) {
  if (snapshot === null || typeof snapshot !== "object") return void 0;
  const byId = snapshot.byId;
  if (byId === null || typeof byId !== "object" || Array.isArray(byId)) return void 0;
  return byId;
}
function isTeammateRow(row) {
  if (row === void 0 || row === null || typeof row !== "object") return false;
  if (row.origin !== "subagent") return false;
  return typeof row.displayTitle !== "string" || !row.displayTitle.startsWith(SIDE_THREAD_TITLE_PREFIX);
}
function countDirectTeammates(rows, sessionId) {
  if (rows === void 0 || rows === null || typeof rows !== "object") return 0;
  let count = 0;
  for (const row of Object.values(rows)) {
    if (row === void 0 || row === null || typeof row !== "object") continue;
    if (row.parentId !== sessionId) continue;
    if (!isTeammateRow(row)) continue;
    count += 1;
  }
  return count;
}
function anyDirectTeammateRunning(rows, sessionId) {
  if (rows === void 0 || rows === null || typeof rows !== "object") return false;
  for (const row of Object.values(rows)) {
    if (row === void 0 || row === null || typeof row !== "object") continue;
    if (row.parentId !== sessionId) continue;
    if (!isTeammateRow(row)) continue;
    if (row.running === true) return true;
  }
  return false;
}
function firstTeammateDue(baseline, live) {
  return baseline === 0 && live > 0;
}
function watchForFirstTeam(ctx, service) {
  const reveal = service;
  const openTab = reveal.openTab;
  if (typeof openTab !== "function") return () => {
  };
  let disposed = false;
  let watched;
  let baseline;
  let timer;
  let focusTimer;
  const revealed = /* @__PURE__ */ new Set();
  const readRight = () => {
    try {
      const value = ctx.get(RIGHT_COLUMN_SERVICE);
      return value !== null && typeof value === "object" ? value : void 0;
    } catch {
      return void 0;
    }
  };
  const onScreenSession = () => {
    const mountedFace = readRight()?.mounted;
    if (mountedFace !== void 0 && typeof mountedFace.getSnapshot === "function") {
      try {
        const mounted = mountedFace.getSnapshot();
        return typeof mounted === "string" && mounted.length > 0 ? mounted : void 0;
      } catch {
        return void 0;
      }
    }
    try {
      const id = reveal.getSnapshot?.()?.sessionId;
      return typeof id === "string" && id.length > 0 ? id : void 0;
    } catch {
      return void 0;
    }
  };
  const readRows = () => {
    try {
      const sessions = ctx.get(SESSIONS_SERVICE);
      return sessionRowsOf(sessions?.list?.getSnapshot?.());
    } catch {
      return void 0;
    }
  };
  const clearPending = () => {
    if (timer !== void 0) clearTimeout(timer);
    timer = void 0;
    if (focusTimer !== void 0) clearTimeout(focusTimer);
    focusTimer = void 0;
  };
  const revealNow = (sessionId) => {
    if (disposed || revealed.has(sessionId)) return;
    revealed.add(sessionId);
    clearPending();
    try {
      if (reveal.isTabEnabled?.(TAB_TYPE_ID) === false) return;
    } catch {
    }
    const wide = typeof window === "undefined" ? true : window.innerWidth >= AUTO_OPEN_MIN_WIDTH;
    const seed = { type: TAB_TYPE_ID, title: t("tabTitle"), reveal: wide };
    const open = (request) => {
      openTab.call(service, request, { sessionId });
    };
    try {
      open(seed);
    } catch {
      return;
    }
    const rightFace = readRight();
    if (wide && typeof rightFace?.active === "function") {
      focusTimer = setTimeout(() => {
        focusTimer = void 0;
        if (disposed || !revealed.has(sessionId)) return;
        let activeKind;
        try {
          activeKind = readRight()?.active?.()?.kind;
        } catch {
          activeKind = void 0;
        }
        if (activeKind === TAB_TYPE_ID) return;
        try {
          open({ ...seed, reveal: true });
        } catch {
        }
      }, 800);
    }
    try {
      const right = readRight();
      if (wide && right?.isExpanded?.() === false) right.toggleExpanded?.();
    } catch {
    }
  };
  const confirm = (sessionId) => {
    timer = void 0;
    if (disposed || watched !== sessionId || revealed.has(sessionId)) return;
    const rows = readRows();
    if (rows === void 0) return;
    if (firstTeammateDue(baseline, countDirectTeammates(rows, sessionId))) revealNow(sessionId);
  };
  const reconcile = () => {
    if (disposed) return;
    const sessionId = onScreenSession();
    if (sessionId === void 0) return;
    if (sessionId !== watched) {
      watched = sessionId;
      baseline = void 0;
      clearPending();
    }
    if (revealed.has(sessionId)) return;
    const rows = readRows();
    if (rows === void 0) return;
    const seat = rows[sessionId];
    if (seat === void 0 || seat === null || typeof seat !== "object") return;
    if (seat.origin === "subagent") return;
    const live = countDirectTeammates(rows, sessionId);
    if (baseline === void 0) {
      baseline = live;
      if (live > 0 && anyDirectTeammateRunning(rows, sessionId)) revealNow(sessionId);
      return;
    }
    if (!firstTeammateDue(baseline, live)) return;
    if (timer !== void 0) return;
    timer = setTimeout(() => confirm(sessionId), AUTO_OPEN_DEBOUNCE_MS);
  };
  const disposers = [];
  const track = (owner, method) => {
    if (owner === null || typeof owner !== "object") return;
    const candidate = owner[method];
    if (typeof candidate !== "function") return;
    try {
      const release = candidate.call(owner, () => reconcile());
      if (typeof release === "function") disposers.push(release);
    } catch {
    }
  };
  track(readRight()?.mounted, "subscribe");
  try {
    const sessions = ctx.get(SESSIONS_SERVICE);
    track(sessions?.list, "subscribe");
  } catch {
  }
  track(reveal, "subscribeState");
  const heartbeat = setInterval(reconcile, AUTO_OPEN_HEARTBEAT_MS);
  if (heartbeat !== null && typeof heartbeat === "object" && typeof heartbeat.unref === "function") {
    try {
      heartbeat.unref();
    } catch {
    }
  }
  reconcile();
  return () => {
    disposed = true;
    clearPending();
    clearInterval(heartbeat);
    for (const release of disposers) {
      try {
        release();
      } catch {
      }
    }
  };
}
function registerTab(ctx, service) {
  const routeBase = (path) => resolveHostRoute(path, service);
  const navigate = (target) => navigateToSession(ctx, target);
  try {
    return service.registerTab({
      id: TAB_TYPE_ID,
      title: () => t("tabTitle"),
      description: () => t("tabDescription"),
      icon: (size) => (0, import_react3.createElement)(GanttGlyph, { size }),
      order: TAB_ORDER,
      // One board per plugin: reopening from the + menu focuses the open tab.
      // `single: true` is the documented sugar for `dedupeKey: () => id`, and the
      // guide (§4.1) gives an explicit `dedupeKey` precedence over `single`; both
      // are declared so the identity the host dedupes on is unambiguous.
      single: true,
      dedupeKey: () => TAB_TYPE_ID,
      // The host route is registered ABSOLUTE but the page may sit behind a
      // reverse-proxy sub-path or be served from `dsh-app://`; handing the board
      // the page's real transport base (via the mounted sidebar service) keeps
      // its fetches on the same prefix the DSH client itself uses. See
      // transport.ts for the verified host rule and the fallback chain.
      component: ({ scope, visible }) => (0, import_react3.createElement)(BoardView, {
        sessionId: scope.sessionId,
        visible,
        routeBase,
        navigate
      })
    });
  } catch (error) {
    warn(ctx, `dsh-task-gantt: could not register the "${TAB_TYPE_ID}" tab: ${describe(error)}`);
    return () => {
    };
  }
}
function navigateToSession(ctx, target) {
  try {
    const workspace = ctx.get(WORKSPACE_SERVICE);
    const openSession = workspace?.openSession;
    if (typeof openSession !== "function") return false;
    openSession.call(workspace, target.value);
    return true;
  } catch {
    return false;
  }
}
function GanttGlyph({ size }) {
  const bar = (key, x, y, width) => (0, import_react3.createElement)("rect", {
    key,
    x,
    y,
    width,
    height: 2.4,
    rx: 1.2,
    fill: "currentColor",
    stroke: "none"
  });
  return (0, import_react3.createElement)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      "aria-hidden": true,
      focusable: false
    },
    bar("a", 1.8, 2.9, 6.4),
    bar("b", 4.4, 6.8, 9.4),
    bar("c", 6.4, 10.7, 5.4)
  );
}
function warn(ctx, message) {
  const logger = ctx.logger;
  if (typeof logger?.warn === "function") logger.warn(message);
  else if (typeof console !== "undefined") console.warn(message);
}
function describe(error) {
  return error instanceof Error ? error.message : String(error);
}

return module.exports; } });
//# sourceMappingURL=client.js.map
