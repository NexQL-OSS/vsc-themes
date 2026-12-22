# Changelog

All notable changes to NexQL Themes are documented in this file.

## Unreleased

## 1.0.0

**14 themes were removed.** If you used one, VS Code switches to its default theme after the update. Put the line for your old theme in `settings.json` to get the closest one:

| Theme | Closest theme now | Line for `settings.json` |
| --- | --- | --- |
| NexQL First Light | NexQL Ember Day | `"workbench.colorTheme": "NexQL Ember Day"` |
| NexQL High Noon | NexQL Paper White | `"workbench.colorTheme": "NexQL Paper White"` |
| NexQL Golden Hour | NexQL Ember Dark | `"workbench.colorTheme": "NexQL Ember Dark"` |
| NexQL Midnight Oil | NexQL Zen | `"workbench.colorTheme": "NexQL Zen"` |
| NexQL Spectrum | NexQL Drift Dark | `"workbench.colorTheme": "NexQL Drift Dark"` |
| NexQL Rustacean | NexQL Ember Dark | `"workbench.colorTheme": "NexQL Ember Dark"` |
| NexQL Pythonic | NexQL Sage at Night | `"workbench.colorTheme": "NexQL Sage at Night"` |
| NexQL Webflow | NexQL Postgres Homage Dark | `"workbench.colorTheme": "NexQL Postgres Homage Dark"` |
| NexQL Data Pipeline | NexQL Zen | `"workbench.colorTheme": "NexQL Zen"` |
| NexQL Audit Trail | NexQL Focus | `"workbench.colorTheme": "NexQL Focus"` |
| NexQL Aurora | NexQL Sage at Night | `"workbench.colorTheme": "NexQL Sage at Night"` |
| NexQL Solstice | NexQL Claudy Night | `"workbench.colorTheme": "NexQL Claudy Night"` |
| NexQL Harvest | NexQL Ember Dark | `"workbench.colorTheme": "NexQL Ember Dark"` |
| NexQL Bloom | NexQL Drift Day | `"workbench.colorTheme": "NexQL Drift Day"` |

### Changes

- **New, as a preview:** NexQL Colorblind Dark and NexQL Colorblind Light. Diffs, errors, tests and environment colors use blue, orange and yellow instead of relying on red against green.
- All 27 themes meet one contrast standard, checked on every build: text at 4.5:1, comments and line numbers at 3:1, and code in the two Contrast themes at 7:1. Redacted still hides strings and numbers by design. Ember Day, Drift Day, Claudy Day and Postgres Homage Day change the most.
- Contrast Light uses a darker blue for keywords, buttons and focus.
- Sentinel themes color the title and activity bars as well as the status bar, and production, staging and development are easier to tell apart. In the light set, development is now blue instead of green, like the dark set.
- Agent, inline edit and chat views use theme colors, and every theme now colors the same parts of VS Code.
- Theme ids are permanent. The README says what you can count on when you update.

## 0.2.0

- Every theme now has a permanent id. Your selected theme and per-theme overrides carry over.
- Themes now set the NexQL extension's accent, ribbon, mode and environment colors (`nexql.*` and `postgres.env*`), so its UI matches the active theme. Earlier versions never published these colors.
- SQL data types have their own color instead of sharing the keyword color, and quoted identifiers such as `"Order"` and dotted names such as `o.total` no longer look like strings. In Redacted they are no longer hidden. MySQL files that use double quotes for text show that text in the identifier color.
- More readable text in Ember Day, Drift Day, Zen, Redacted, Sage Day, Focus, Paper White, Claudy Day, Break of Dawn and Postgres Homage Dark. Ember Day and Drift Day change the most. Both Contrast themes now meet 7:1 for SQL colors and comments.
- Code blocks, links and usage gauges now use theme colors in all themes.
- Smaller download: source and build files are no longer included.
- The README now lists all 39 themes and says plainly that Redacted is not a security feature.
- The themes website moved to <https://nexql.astrx.dev/themes>. The old address redirects there.

### Leaving in 1.0

These 14 themes will be removed in 1.0.0:

| Theme | Closest theme that stays |
| --- | --- |
| NexQL First Light | NexQL Ember Day |
| NexQL High Noon | NexQL Paper White |
| NexQL Golden Hour | NexQL Ember Dark |
| NexQL Midnight Oil | NexQL Zen |
| NexQL Spectrum | NexQL Drift Dark |
| NexQL Rustacean | NexQL Ember Dark |
| NexQL Pythonic | NexQL Sage at Night |
| NexQL Webflow | NexQL Postgres Homage Dark |
| NexQL Data Pipeline | NexQL Zen |
| NexQL Audit Trail | NexQL Focus |
| NexQL Aurora | NexQL Sage at Night |
| NexQL Solstice | NexQL Claudy Night |
| NexQL Harvest | NexQL Ember Dark |
| NexQL Bloom | NexQL Drift Day |

## 0.1.1

- Colors for more of the VS Code interface: debugger, settings, notebooks, merge conflicts, testing and git decorations.
- Syntax rules for more languages: HTML, CSS, JSX, Markdown and diffs, among others.

## 0.1.0

Initial public release: 39 themes. The table lists the **11 original themes**, with scenario-anchored names, `NexQL` prefix in the picker, and a shared design language: quiet keywords, disciplined spectrum, one reserved accent for errors.

### Themes

| Theme | Type |
| --- | --- |
| NexQL Mute Dark | dark |
| NexQL OLED Dark | dark |
| NexQL Ember Dark | dark |
| NexQL Drift Dark | dark |
| NexQL Break of Dawn | light |
| NexQL Claudy Day | light |
| NexQL Claudy Night | dark |
| NexQL Postgres Homage Dark | dark |
| NexQL Postgres Homage Day | light |
| NexQL Sage Day | light |
| NexQL Sage at Night | dark |

### Design

- Calm syntax hierarchy — quiet indigo-gray keywords, merged data amber, desaturated scan colors.
- A separate error color in each theme, not used for syntax. In Drift Dark it is magenta (`#E85FBF`).
- ~120 curated workbench keys per theme; SQL-first token rules with semantic token coverage.
- WCAG contrast validation on critical foreground/background pairs at compile time.

### Theme highlights

- **NexQL Mute Dark** — flagship dark; warm near-black surfaces, cool→warm syntax ribbon, indigo UI accent (`#8A8CFF`).
- **NexQL OLED Dark** — true-black AMOLED variant (Mute Dark chrome + Break of Dawn syntax, brightened for `#000000` canvas).
- **NexQL Ember Dark** — warmer, higher-contrast dark for long sessions.
- **NexQL Drift Dark** — cool, low-chroma fog-bank dark.
- **NexQL Break of Dawn** — solar-powered light with warm parchment surfaces.
- **NexQL Claudy Day** / **NexQL Claudy Night** — Claude Code–inspired pair (warm parchment light, ink dark).
- **NexQL Postgres Homage Dark** / **NexQL Postgres Homage Day** — Postgres `#336791` homage; slate-blue base, ivory foreground, amber data.
- **NexQL Sage Day** / **NexQL Sage at Night** — sage-green light pair; night is a true dark counterpart with sage-tinted depth ladder.

### Build & tooling

- `npm run compile` — generate theme manifests from `src/static-themes.mjs`, then validate structure and contrast.
- `scripts/merge-theme-customizations.mjs` — compile preserves hand-authored JSON keys not owned by the generator.
- `scripts/generate-previews.mjs` — registers static themes; regenerates generator-owned keys without deleting unrecognized files.
- F5 workflow: `.vscode/launch.json`, `.vscode/tasks.json`, `Makefile` targets (`build`, `package`, `debug`, `git-tag`).
- Pure theme manifest — no `extension.js` or `activationEvents`; `extensionKind: ["workspace", "ui"]` for WSL dev host.
- CI publish on `v*` tag push to VS Code Marketplace and Open VSX.
