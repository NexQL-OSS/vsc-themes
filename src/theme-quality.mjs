import { deltaE, over, worstDeltaE } from "./color-math.mjs";
import { contrastRatio, isHighContrast } from "./utils.mjs";

/** @typedef {{ check: string, value: number, target: number, fg?: string, bg?: string }} Measurement */

/** Redacted hides strings, numbers and NULL on purpose, so those are exempt by name. */
const HIDDEN_ON_PURPOSE = new Map([["NexQL Redacted", new Set(["string", "number", "constant"])]]);

/** Few colours is the point of these two, so types may look like keywords. */
const TYPE_KEYWORD_EXEMPT = new Set(["NexQL Redacted", "NexQL Zen"]);

/** One scope per syntax role, as VS Code's SQL and JSON grammars emit them. */
export const SYNTAX_PROBES = {
  keyword: "keyword.other.DML.sql",
  type: "storage.type.sql",
  function: "support.function.aggregate.sql",
  table: "entity.name.table.sql",
  "quoted name": "string.quoted.double.sql",
  column: "variable.other.column.sql",
  string: "string.quoted.single.sql",
  number: "constant.numeric.sql",
  operator: "keyword.operator.comparison.sql",
  constant: "constant.language.null.sql",
  "json key": "support.type.property-name.json",
};

/**
 * The colour a token gets: the rule with the longest matching scope wins, and the
 * later rule wins a tie. Rules for nested scopes ("a b") are skipped.
 * @param {any} theme
 * @param {string} scope
 * @returns {string}
 */
export function tokenColor(theme, scope) {
  let best = -1;
  let color = theme.colors["editor.foreground"];
  for (const rule of theme.tokenColors ?? []) {
    if (!rule.settings?.foreground) continue;
    for (const selector of [rule.scope].flat()) {
      if (scope !== selector && !scope.startsWith(`${selector}.`)) continue;
      if (selector.length >= best) {
        best = selector.length;
        color = rule.settings.foreground;
      }
    }
  }
  return color;
}

/**
 * Text contrast of every measured role.
 * @param {any} theme
 * @returns {Measurement[]}
 */
export function measureContrast(theme) {
  const c = theme.colors;
  const editor = c["editor.background"];
  const highContrast = isHighContrast(theme.type);
  const hidden = HIDDEN_ON_PURPOSE.get(theme.name);
  /** @type {Measurement[]} */
  const out = [];
  const add = (role, fg, bg, target) => {
    if (!fg || !bg) return;
    const solid = over(bg, editor);
    out.push({ check: `contrast:${role}`, value: contrastRatio(over(fg, solid), solid), target, fg, bg: solid });
  };

  add("editor text", c["editor.foreground"], editor, 4.5);
  for (const [role, scope] of Object.entries(SYNTAX_PROBES)) {
    if (!hidden?.has(role)) add(role, tokenColor(theme, scope), editor, highContrast ? 7 : 4.5);
  }
  add("comment", tokenColor(theme, "comment.line.double-dash.sql"), editor, highContrast ? 7 : 3);
  add("line number", c["editorLineNumber.foreground"], editor, 3);
  add("active line number", c["editorLineNumber.activeForeground"], editor, 4.5);
  add("ghost text", c["editorGhostText.foreground"], editor, 3);
  add("warning", c["editorWarning.foreground"], editor, 3);
  add("inlay hint", c["editorInlayHint.foreground"], c["editorInlayHint.background"], 4.5);
  add("inactive tab", c["tab.inactiveForeground"], c["tab.inactiveBackground"], 4.5);
  add("description", c.descriptionForeground, c["sideBar.background"], 4.5);
  add("placeholder", c["input.placeholderForeground"], c["input.background"], 4.5);
  add(
    "slash command",
    c["chat.slashCommandForeground"],
    over(c["chat.slashCommandBackground"], c["chat.requestBackground"]),
    4.5,
  );
  for (const state of ["added", "modified", "deleted", "untracked"]) {
    add(`git ${state}`, c[`gitDecoration.${state}ResourceForeground`], c["sideBar.background"], 4.5);
  }
  add("link", c["textLink.foreground"], editor, 4.5);
  add("button", c["button.foreground"], c["button.background"], 4.5);
  add("badge", c["badge.foreground"], c["badge.background"], 4.5);
  add("activity badge", c["activityBarBadge.foreground"], c["activityBarBadge.background"], 4.5);
  add("remote", c["statusBarItem.remoteForeground"], c["statusBarItem.remoteBackground"], 4.5);
  add("debug bar", c["statusBar.debuggingForeground"], c["statusBar.debuggingBackground"], 4.5);
  return out;
}

/**
 * How far apart colours are that must not be confused (CIEDE2000).
 * @param {any} theme
 * @returns {Measurement[]}
 */
export function measureSeparation(theme) {
  const c = theme.colors;
  const editor = c["editor.background"];
  /** @type {Measurement[]} */
  const out = [];
  if (!TYPE_KEYWORD_EXEMPT.has(theme.name)) {
    out.push({
      check: "separation:type/keyword",
      value: deltaE(tokenColor(theme, SYNTAX_PROBES.type), tokenColor(theme, SYNTAX_PROBES.keyword)),
      target: 8,
    });
  }
  // Lowest of normal, protan, deutan and tritan vision.
  out.push({
    check: "separation:diff added/removed",
    value: worstDeltaE(
      over(c["diffEditor.insertedTextBackground"], editor),
      over(c["diffEditor.removedTextBackground"], editor),
    ),
    target: 15,
  });
  out.push({
    check: "separation:prod/dev",
    value: worstDeltaE(c["postgres.envProd"], c["postgres.envDev"]),
    target: 15,
  });
  return out;
}

/** Surfaces and syntax roles compared to find near-duplicate themes. */
const SURFACES = ["editor.background", "sideBar.background", "editor.foreground", "focusBorder", "statusBar.background"];
const DUPLICATE_ROLES = ["keyword", "type", "function", "table", "column", "string", "number", "operator"];

/** Average CIEDE2000 difference of two themes. */
export function themeDistance(a, b) {
  const pairs = [
    ...SURFACES.map((key) => [a.colors[key], b.colors[key]]),
    ...DUPLICATE_ROLES.map((role) => [tokenColor(a, SYNTAX_PROBES[role]), tokenColor(b, SYNTAX_PROBES[role])]),
    [tokenColor(a, "comment"), tokenColor(b, "comment")],
  ];
  const editorA = a.colors["editor.background"];
  const editorB = b.colors["editor.background"];
  return pairs.reduce((sum, [x, y]) => sum + deltaE(over(x, editorA), over(y, editorB)), 0) / pairs.length;
}
