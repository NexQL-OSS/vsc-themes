# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

NexQL Themes is a VS Code color-theme extension. The extension has no app code — only theme JSON, a small ESM build/validate toolchain, and the extension manifest. The website lives in NexQL-OSS/Website.

## Build & validate

```bash
npm run compile    # = generate + validate (run after editing src/ or themes/)
npm run validate   # structure + WCAG contrast checks only
npm run check      # quality gate used by CI: generated files, ids, package contents, README, colors
make package       # build then produce the .vsix via vsce
make debug         # launch Extension Development Host (or press F5 in VS Code)
```

There is no test framework and no transpile step — `.mjs` runs directly under Node.

## Theme generation model (the main gotcha)

`themes/*.json` are **build outputs**, not source. `npm run generate` (inside `compile`):
- Writes each `themes/*.json` from its spec in `src/directions/`. Nothing is read back from the old JSON.
- **Deletes** any `themes/*.json` not registered in `src/directions/index.mjs` (DIRECTIONS) or `src/static-themes.mjs` (STATIC_THEMES).
- Overwrites `package.json` → `contributes.themes` entirely from those two lists.

Consequences:
- Do **not** hand-edit `contributes.themes` in `package.json` — it is regenerated. Register themes in `static-themes.mjs` / `directions/index.mjs` instead.
- Hand edits to `themes/*.json` are lost. Rules that do not fit the shared builder go in the spec: `workbenchOverrides` (colors), `tokenOverrides` (syntax rules, appended last) and `semanticOverrides`.
- `settingsId` becomes `id` in `package.json`. VS Code saves it in user settings, so never change it, the file path or `uiTheme` of a shipped theme. `src/theme-ids.lock.json` holds all three and `npm run check` compares them. The spec's `id` (for example `nexql-mute-dark`) is only a slug for the website and Desktop.
- Two theme classes: **DIRECTIONS** (generated from a `DirectionSpec` in `src/directions/`) and **STATIC_THEMES** (hand-authored JSON, listed but not regenerated). All 41 current themes are DIRECTIONS; STATIC_THEMES is empty.

## Validation rules (enforced by `validate`, fails the build)

- Each theme: ≥80 workbench color keys, ≥10 `tokenColors` rules, ≥8 `semanticTokenColors`.
- All color values must be 6- or 8-digit hex (`#RRGGBB` / `#RRGGBBAA`); 8-digit alpha below 0.35 fails the contrast guard.
- `name` in the JSON must equal the `label` in `package.json`; labels must be unique; `uiTheme` ∈ `vs`/`vs-dark`/`hc-black`/`hc-light`.
- Required preview keys come from `PREVIEW_COLOR_KEYS`; contrast pairs from `src/color-keys.mjs` must clear their minimum ratio.

## Quality gate (`npm run check`)

- Structure checks fail: generated files match `src/`, ids match the lock, only allowed files are packaged (under 500 KB), README names and counts match.
- Color checks fail too: contrast, type/keyword distance, unknown color keys, near-duplicate themes, and the distance between the Sentinel bars. Only red against green in diffs and prod/dev colors is a warning, except in the Colorblind pair.
- `quality-baseline.json` may list only those warnings and failures of themes in `src/retired.mjs`. After fixing one, run `npm run check -- --update-baseline`; the gate rejects anything else in it.
- `src/vscode-color-ids.json` is VS Code's own list of color ids for the version it names. Update it by hand.
- Themes outside the standard are in `src/retired.mjs`. Removing one takes a major version, and its row stays there; the README and changelog tables must match it.
- New workbench keys go in `src/preview-workbench.mjs`, derived from palette fields. `readable()` moves a color in lightness only as far as its contrast target needs.

## Website

The themes site lives in NexQL-OSS/Website (`/themes` on nexql.astrx.dev; `nexql-themes.astrx.dev` redirects there). Its `npm run sync:themes` reads this repo from a sibling checkout: `themes/*.json`, `DIRECTIONS` from `src/directions/index.mjs` and `parseThemeSummary` from `src/site/parse-theme-summary.mjs`, and writes `themes/manifest.json` here (gitignored). Keep those exports stable; a new family also needs an entry in `FAMILY_ORDER` in the website's `src/sites/themes/data/themes.ts`.

## Conventions

- ESM only (`.mjs`), JSDoc type annotations in the extension toolchain (repo root, `src/`, `scripts/`) — no TypeScript there. There is no `site/` or Astro project here any more; it moved to the website repo.
- Commit straight to `main` (solo repo, no PR flow).
- A push to `main` with a version newer than the last `v*` tag publishes to both registries. To release, bump `package.json` version and prepend a `CHANGELOG.md` entry.
