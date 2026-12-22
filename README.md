
# NexQL Themes

<p align="center">
  <img src="nexql-theme-logo.png" alt="NexQL Themes logo" width="256" />
</p>

<p align="center">
  <strong><a href="https://nexql.astrx.dev/themes">Preview NexQL Themes live</a></strong>
  <strong><a href="https://nexql.astrx.dev/">••• NexQL DB Extension for VS Code</a></strong>
</p>

**NexQL Themes** — a VS Code color-theme family for database work and everyday coding. 41 scenario-anchored variants: dark, light, OLED, high contrast, colorblind-friendly, homage, environment and more. Most share one design language: quiet keywords, readable data, and an error color kept out of syntax.

Install from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=ric-v.nexql-themes) or [Open VSX](https://open-vsx.org/extension/ric-v/nexql-themes), then `Preferences: Color Theme` → pick any **NexQL** theme.

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/mute-dark.png" alt="A SQL file in NexQL Mute Dark" width="420" /><br />NexQL Mute Dark</td>
    <td align="center"><img src="docs/screenshots/claudy-day.png" alt="A SQL file in NexQL Claudy Day" width="420" /><br />NexQL Claudy Day</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/drift-dark.png" alt="A SQL file in NexQL Drift Dark" width="420" /><br />NexQL Drift Dark</td>
    <td align="center"><img src="docs/screenshots/ember-day.png" alt="A SQL file in NexQL Ember Day" width="420" /><br />NexQL Ember Day</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/sentinel-prod.png" alt="A SQL file in NexQL Sentinel Prod" width="420" /><br />NexQL Sentinel Prod</td>
    <td align="center"><img src="docs/screenshots/contrast-dark.png" alt="A SQL file in NexQL Contrast Dark" width="420" /><br />NexQL Contrast Dark</td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/colorblind-dark.png" alt="A SQL file in NexQL Colorblind Dark" width="420" /><br />NexQL Colorblind Dark</td>
    <td align="center"><img src="docs/screenshots/colorblind-light.png" alt="A SQL file in NexQL Colorblind Light" width="420" /><br />NexQL Colorblind Light</td>
  </tr>
</table>

## Philosophy

The logo — a glowing **N** woven from fiber-optic strands over a dark IDE canvas — encodes how every theme in the family is meant to feel and behave.

### Brand

| Principle | Definition |
| --- | --- |
| **Vibrancy in the dark** | Near-black or warm-paper foundations with energetic, high-contrast syntax color. Reduce eye strain without going gray and lifeless. |
| **Fluid integration** | Intertwined strands stand for SQL, data, and modern application code living in one editor — one coherent visual system across languages and tools. |
| **Energy and flow** | The cool→warm gradient (teal → violet → amber) mirrors scan rhythm: structure first, data last. Color guides the eye without shouting. |
| **Developer-first precision** | Built for the nuances of real coding — brackets, keywords, types, strings, errors — not generic prettiness. Every hue earns its place in the hierarchy. |

### Design language

| Principle | Definition |
| --- | --- |
| **Quiet keywords** | High-frequency tokens (keywords, operators, punctuation) stay desaturated in the core themes. A few themes, such as Spectrum and Bloom, are vivid on purpose. |
| **Spectrum in code only** | The ribbon runs through the editor: cool structure (keywords, functions) → warm data (strings, numbers). Chrome stays calm; color lives in tokens. |
| **A separate error color** | Each theme has its own error color, usually a red or pink, such as `#FF4D6D` in Mute Dark and magenta `#E85FBF` in Drift Dark. It is not used for syntax, except in Aurora, where types share it. |
| **Frequency ∝ inverse saturation** | The more often a token appears, the quieter its color. Rare constructs (types, errors) may be brighter or more saturated. |
| **Scenario-anchored variants** | Each theme answers a real context — cool navy (`Mute`), OLED black, long-session warmth (`Ember`), warm daily dark (`Drift`), light parchment (`Break of Dawn`), Postgres homage, sage pair — without breaking the shared rules above. |

### Token tiers (flagship dark reference)

Applies to **NexQL Mute Dark** and close dark variants; light themes remap the same roles to their surfaces.

| Tier | Tokens | Hex |
| --- | --- | --- |
| Quiet | Keywords | `#7688B8` |
| Body | Variables, parameters, tables, quoted names, operators | `#E6EDF3` |
| Scan | Functions / methods | `#C4A4B8` |
| Data | Strings | `#FFA588` |
| Data | Numbers | `#7EE8A8` |
| Rare | Types, including SQL data types | `#B68CDB` |
| Reserved | Errors only | `#FF4D6D` |

## Themes

| Theme | Type | Notes |
| --- | --- | --- |
| NexQL Mute Dark | dark | Deep navy, muted blue keywords, soft pink functions, peach strings |
| NexQL OLED Dark | dark | Mute Dark's syntax colors on true black |
| NexQL Ember Dark | dark | Warm brown-black with amber functions, for long sessions |
| NexQL Drift Dark | dark | Near-black daily driver with violet keywords and warm data |
| NexQL Break of Dawn | light | Pale lavender surfaces with indigo keywords |
| NexQL Claudy Day | light | Claude Code–inspired warm parchment |
| NexQL Claudy Night | dark | Ink-dark counterpart to Claudy Day |
| NexQL Postgres Homage Dark | dark | Slate blue with amber data, after Postgres `#336791` |
| NexQL Postgres Homage Day | light | Light Postgres homage |
| NexQL Sage Day | light | Pale sage surfaces with teal functions |
| NexQL Sage at Night | dark | Sage-tinted dark counterpart |
| NexQL Sentinel Prod | dark | Mute Dark with red status, title and activity bars, for production |
| NexQL Sentinel Staging | dark | Mute Dark with olive-yellow bars, for staging |
| NexQL Sentinel Dev | dark | Mute Dark with blue bars, for development |
| NexQL Contrast Dark | high contrast dark | Pure black; SQL colors and comments at 7:1 or better |
| NexQL Contrast Light | high contrast light | Pure white; SQL colors and comments at 7:1 or better |
| NexQL Colorblind Dark | dark | Preview. Blue, orange and yellow status colors on deep navy |
| NexQL Colorblind Light | light | Preview. Blue, orange and yellow status colors on white |
| NexQL Ember Day | light | Warm cream counterpart to Ember Dark |
| NexQL Drift Day | light | Cool gray counterpart to Drift Dark |
| NexQL Paper White | light | Pure white with strong, plain colors |
| NexQL Sentinel Prod Light | light | Light theme with red status, title and activity bars, for production |
| NexQL Sentinel Staging Light | light | Light theme with yellow bars, for staging |
| NexQL Sentinel Dev Light | light | Light theme with blue bars, for development |
| NexQL First Light | light | Soft cream with coral functions. Outside the standard |
| NexQL High Noon | light | Bright white, close to Paper White. Outside the standard |
| NexQL Golden Hour | dark | Warm brown, close to Ember Dark. Outside the standard |
| NexQL Midnight Oil | dark | Very dim colors on blue-black. Outside the standard |
| NexQL Focus | dark | Gray code; only strings, numbers and errors have color |
| NexQL Spectrum | dark | Vivid pink, cyan and green. Outside the standard |
| NexQL Zen | dark | Grayscale syntax |
| NexQL Rustacean | dark | Rust orange on brown-black. Outside the standard |
| NexQL Pythonic | dark | Blue keywords and yellow functions on green-black. Outside the standard |
| NexQL Webflow | dark | Indigo keywords, teal functions, lime strings. Outside the standard |
| NexQL Data Pipeline | dark | Teal keywords, amber types, green strings. Outside the standard |
| NexQL Redacted | dark | Strings and numbers blend into the background. See the note below |
| NexQL Audit Trail | dark | Cyan, yellow and orange signal colors on near-black. Outside the standard |
| NexQL Aurora | dark | Green, blue and violet on deep purple. Outside the standard |
| NexQL Solstice | dark | Icy cyan with orange functions. Outside the standard |
| NexQL Harvest | dark | Burnt orange and olive on brown-black. Outside the standard |
| NexQL Bloom | light | Pink and violet on off-white. Outside the standard |

**Redacted is not a security feature.** It draws strings and numbers in almost the same color as the background, so they are hard to read over your shoulder or on a shared screen. The text is still in the file, and selecting, copying or switching themes shows it.

### Colorblind themes (preview)

In NexQL Colorblind Dark and NexQL Colorblind Light, no status depends on telling red from green:

| Color | Used for |
| --- | --- |
| Blue | Added lines, passed tests, development |
| Orange | Removed lines, errors, failed tests, production |
| Yellow | Changed files, warnings, staging |

The colors were checked by calculation for protan, deutan and tritan vision. They have not been tested by people with color-vision deficiency yet, so the pair is a preview and its colors may still change. Production and staging are the closest two in the light theme; the NexQL extension also labels them with text. If two colors look alike to you, please [open an issue](https://github.com/NexQL-OSS/vsc-themes/issues).

### Day and night pairs

VS Code can follow your system's light and dark mode. Add this to your settings with any pair below:

```json
"window.autoDetectColorScheme": true,
"workbench.preferredLightColorTheme": "NexQL Drift Day",
"workbench.preferredDarkColorTheme": "NexQL Drift Dark"
```

| Light | Dark |
| --- | --- |
| NexQL Drift Day | NexQL Drift Dark |
| NexQL Ember Day | NexQL Ember Dark |
| NexQL Claudy Day | NexQL Claudy Night |
| NexQL Sage Day | NexQL Sage at Night |
| NexQL Postgres Homage Day | NexQL Postgres Homage Dark |
| NexQL Paper White | NexQL Mute Dark |
| NexQL Colorblind Light | NexQL Colorblind Dark |

For high contrast, set `workbench.preferredHighContrastLightColorTheme` and `workbench.preferredHighContrastColorTheme` to the two Contrast themes.

### Our standard

Every build checks each theme. In all themes except the 14 listed below:

- Text meets a contrast of 4.5:1. Comments, line numbers, suggested text and warnings meet 3:1. In the two Contrast themes, code and comments meet 7:1.
- Redacted hides strings and numbers on purpose, so those are exempt.
- No two themes look nearly the same, except Mute Dark, OLED Dark and the Sentinel themes, which share a palette.

What you can count on from 1.0:

- **Theme ids never change.** Your selected theme and your overrides keep working when you update.
- **A theme is only removed in a major version,** and only after an earlier release has announced it.
- **Colors may be corrected in minor versions,** for example to make text easier to read.

### Themes outside the standard

These 14 themes have text below the contrast limits or look much like another theme. They still work, but a later major version may remove them. To switch, put the line for your theme in `settings.json`:

| Theme | Closest theme in the standard | Line for `settings.json` |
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

## NexQL extension colors

Each theme also sets the NexQL extension's brand colors so its UI matches the active theme: `nexql.accent` (the theme's focus color) and `nexql.accentForeground`; `nexql.ribbon.*` (blue, indigo, purple, magenta, orange, amber; darkened on light themes); `nexql.mode.read|write|admin` and `postgres.envProd|envStaging|envDev` (mapped from the theme's success/warning/error colors). Accent and mode colors are contrast-checked against the editor background.

## Development

```bash
npm run compile    # generate themes/*.json + validate
```

```bash
npm run check      # everything a pull request is checked for
```

`themes/*.json` is build output: every color and rule comes from `src/`, and hand edits to the JSON are overwritten. A theme's `settingsId` is what VS Code saves in user settings, so it never changes; `src/theme-ids.lock.json` guards it.

Press **F5** → **Launch NexQL Theme Extension**, then `Preferences: Color Theme` → any **NexQL** theme.

## Architecture

```
src/directions/               the 41 theme specs (one DirectionSpec each); the generator writes themes/*.json from them
src/static-themes.mjs         registry for hand-authored themes (currently empty)
src/retired.mjs               themes outside the standard, with replacements
src/theme-ids.lock.json       ids, paths and uiTheme that must not change
src/theme-quality.mjs         contrast and color-separation measurements
src/site/parse-theme-summary.mjs  summary parser the website's sync imports
src/build-theme.mjs           turns one spec into one theme file
src/preview-workbench.mjs     workbench color builder
src/preview-tokens.mjs        SQL-first token rules
scripts/generate-previews.mjs compile + package.json contributes.themes
scripts/validate-themes.mjs   structure + WCAG contrast checks
scripts/quality-gate.mjs      npm run check; the few color failures that may stay are in quality-baseline.json
scripts/contrast-report.mjs   writes docs/contrast-report.md (report only)
```

## Website

The themes site lives in the NexQL website repo (NexQL-OSS/Website) at <https://nexql.astrx.dev/themes>, with the gallery at `/themes/gallery` and the theme files at `/themes/<file>.json` (`Access-Control-Allow-Origin: *`). The old `nexql-themes.astrx.dev` host redirects there.

After a theme change, refresh the website's copy from a checkout next to this one:

```bash
npm run compile                          # here: build and validate the themes
cd ../Website && npm run sync:themes     # copies themes/*.json and rebuilds the summaries
```

The sync imports `src/directions/index.mjs` (DIRECTIONS) and `src/site/parse-theme-summary.mjs` from this repo, so keep their exports stable.
