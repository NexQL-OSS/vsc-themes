/**
 * Themes outside the contrast standard, each with the closest theme in it.
 * A theme on this list may be removed in a major version; its row stays here.
 * Both fields are the ids VS Code saves in user settings. Desktop reads this
 * list too, so keep the export stable.
 *
 * @type {ReadonlyArray<{ id: string, replacement: string }>}
 */
export const RETIRED_THEMES = Object.freeze([
  { id: "NexQL First Light", replacement: "NexQL Ember Day" },
  { id: "NexQL High Noon", replacement: "NexQL Paper White" },
  { id: "NexQL Golden Hour", replacement: "NexQL Ember Dark" },
  { id: "NexQL Midnight Oil", replacement: "NexQL Zen" },
  { id: "NexQL Spectrum", replacement: "NexQL Drift Dark" },
  { id: "NexQL Rustacean", replacement: "NexQL Ember Dark" },
  { id: "NexQL Pythonic", replacement: "NexQL Sage at Night" },
  { id: "NexQL Webflow", replacement: "NexQL Postgres Homage Dark" },
  { id: "NexQL Data Pipeline", replacement: "NexQL Zen" },
  { id: "NexQL Audit Trail", replacement: "NexQL Focus" },
  { id: "NexQL Aurora", replacement: "NexQL Sage at Night" },
  { id: "NexQL Solstice", replacement: "NexQL Claudy Night" },
  { id: "NexQL Harvest", replacement: "NexQL Ember Dark" },
  { id: "NexQL Bloom", replacement: "NexQL Drift Day" },
]);
