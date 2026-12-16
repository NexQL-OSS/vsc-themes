
# NexQL Themes

<p align="center">
  <img src="nexql-theme-logo.png" alt="NexQL Themes logo" width="256" />
</p>

<p align="center">
  <strong><a href="https://nexql.astrx.dev/themes">Preview NexQL Themes live</a></strong>
  <strong><a href="https://nexql.astrx.dev/">••• NexQL DB Extension for VS Code</a></strong>
</p>

**NexQL Themes** — a VS Code color-theme family for database work and everyday coding. 39 scenario-anchored variants (dark, light, OLED, homage, environment, seasonal and more) share one design language: quiet keywords, a disciplined cool→warm syntax spectrum, and a single reserved accent for errors.

Install from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=ric-v.nexql-themes) or [Open VSX](https://open-vsx.org/extension/ric-v/nexql-themes), then `Preferences: Color Theme` → pick any **NexQL** theme.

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
| **Quiet keywords** | High-frequency tokens (keywords, operators, punctuation) stay desaturated. Syntax noise stays low; meaning stays readable. |
| **Spectrum in code only** | The ribbon runs through the editor: cool structure (keywords, functions) → warm data (strings, numbers). Chrome stays calm; color lives in tokens. |
| **One reserved accent** | Magenta (`#E85FBF`) is **errors only** — never reused for strings, types, or UI chrome. One unmistakable signal for "something is wrong." |
| **Frequency ∝ inverse saturation** | The more often a token appears, the quieter its color. Rare constructs (types, errors) may be brighter or more saturated. |
| **Scenario-anchored variants** | Each theme answers a real context — cool navy (`Mute`), OLED black, long-session warmth (`Ember`), warm daily dark (`Drift`), light parchment (`Break of Dawn`), Postgres homage, sage pair — without breaking the shared rules above. |

### Token tiers (flagship dark reference)

Applies to **NexQL Mute Dark** and close dark variants; light themes remap the same roles to their surfaces.

| Tier | Tokens | Hex |
| --- | --- | --- |
| Quiet | Keywords, operators, punctuation | `#8E8FB8` |
| Body | Variables, parameters, tables | `#D8D6E0` |
| Scan | Functions / methods | `#7AA8E8` |
| Data | Strings + numbers | `#D9A86C` |
| Rare | Types / classes / interfaces | `#B68CDB` |
| Reserved | Errors only | `#E85FBF` |

## Themes

| Theme | Type | Notes |
| --- | --- | --- |
| NexQL Mute Dark | dark | Deep navy with muted indigo keywords, soft pink functions, peach strings |
| NexQL OLED Dark | dark | Drift palette on true-black AMOLED surfaces |
| NexQL Ember Dark | dark | Warmer, higher-contrast dark for long sessions |
| NexQL Drift Dark | dark | Warm near-black daily driver — indigo UI accent, quiet syntax spectrum |
| NexQL Break of Dawn | light | Solar-powered light with warm parchment surfaces |
| NexQL Claudy Day | light | Claude Code–inspired warm parchment |
| NexQL Claudy Night | dark | Ink-dark counterpart to Claudy Day |
| NexQL Postgres Homage Dark | dark | Postgres `#336791` homage — slate-blue, amber data |
| NexQL Postgres Homage Day | light | Light Postgres homage |
| NexQL Sage Day | light | Sage-green light pair |
| NexQL Sage at Night | dark | Sage-tinted dark counterpart |

## NexQL extension colors

Each theme also sets the NexQL extension's brand colors so its UI matches the active theme: `nexql.accent` (the theme's focus color) and `nexql.accentForeground`; `nexql.ribbon.*` (blue, indigo, purple, magenta, orange, amber; darkened on light themes); `nexql.mode.read|write|admin` and `postgres.envProd|envStaging|envDev` (mapped from the theme's success/warning/error colors). Accent and mode colors are contrast-checked against the editor background.

## Development

```bash
npm run compile    # generate themes/*.json + validate
```

Generated workbench/token keys come from `src/`. Any **extra** keys already in a theme JSON (e.g. `widget.border`) are kept on compile — only generator-owned keys are refreshed.

Press **F5** → **Launch NexQL Theme Extension**, then `Preferences: Color Theme` → any **NexQL** theme.

## Architecture

```
src/directions/               the 39 theme specs (one DirectionSpec each); the generator writes themes/*.json from them
src/static-themes.mjs         registry for hand-authored themes (currently empty)
src/site/parse-theme-summary.mjs  summary parser the website's sync imports
src/preview-workbench.mjs     workbench color builder
src/preview-tokens.mjs        SQL-first token rules
scripts/generate-previews.mjs compile + package.json contributes.themes
scripts/validate-themes.mjs   structure + WCAG contrast checks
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
