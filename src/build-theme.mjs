import { buildPreviewWorkbench } from "./preview-workbench.mjs";
import { buildPreviewSemanticTokens, buildPreviewTokenColors } from "./preview-tokens.mjs";

/**
 * Build one theme file. The specs in `src/directions/` are the only input, so
 * deleting `themes/` and generating again gives the same files.
 * @param {import('./directions/types.mjs').DirectionSpec} direction
 */
export function buildThemeJson(direction) {
  return {
    $schema: "vscode://schemas/color-theme",
    name: direction.label,
    type: direction.type,
    semanticHighlighting: true,
    colors: buildPreviewWorkbench(direction),
    tokenColors: buildPreviewTokenColors(direction),
    semanticTokenColors: buildPreviewSemanticTokens(direction),
  };
}

/** @param {unknown} themeJson */
export function serializeTheme(themeJson) {
  return `${JSON.stringify(themeJson, null, 2)}\n`;
}
