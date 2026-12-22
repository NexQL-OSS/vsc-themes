import known from "./vscode-color-ids.json" with { type: "json" };

/** VS Code version the stored list of color ids comes from. */
export const VSCODE_VERSION = known.vscode;

const ids = new Set(known.ids);

/** Ids that extensions define, so VS Code's own list does not have them. */
const EXTENSION_IDS = [/^nexql\./, /^postgres\.env(Prod|Staging|Dev)$/, /^gitDecoration\.\w+ResourceForeground$/];

/**
 * True if VS Code, its git extension or the NexQL extension reads this key.
 * The stored list writes dots as dashes.
 * @param {string} key
 */
export function isKnownColorId(key) {
  return ids.has(key.replaceAll(".", "-")) || EXTENSION_IDS.some((pattern) => pattern.test(key));
}
