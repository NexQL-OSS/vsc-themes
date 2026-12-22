#!/usr/bin/env node
// Quality gate, run by `npm run check`, check.yml and publish.yml.
// Structure checks fail the build. Color checks only warn until 1.0.
//
//   --update-baseline  store today's color failures in quality-baseline.json

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildThemeJson, serializeTheme } from "../src/build-theme.mjs";
import { isKnownColorId, VSCODE_VERSION } from "../src/color-ids.mjs";
import { DIRECTIONS } from "../src/directions/index.mjs";
import { STATIC_THEMES } from "../src/static-themes.mjs";
import { RETIRED_THEMES } from "../src/retired.mjs";
import { measureContrast, measureSeparation, themeDistance } from "../src/theme-quality.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFileSync(path.join(root, file), "utf8");
const pkg = JSON.parse(read("package.json"));
const contributed = pkg.contributes.themes;
const VSCE = "@vscode/vsce@4.1.1";
const MAX_PACKAGE_KB = 500;
const TOLERANCE = 0.01;

/** @type {string[]} */
const errors = [];
const annotate = (level, message) => {
  if (process.env.GITHUB_ACTIONS) console.log(`::${level}::${message}`);
  else console.log(`${level}: ${message}`);
};

// --- Structure: these block ---------------------------------------------------

function checkGeneratedFiles() {
  const expected = new Map(DIRECTIONS.map((d) => [d.filename, serializeTheme(buildThemeJson(d))]));
  for (const t of STATIC_THEMES) expected.set(t.filename, undefined);
  const present = readdirSync(path.join(root, "themes")).filter((f) => f.endsWith(".json") && f !== "manifest.json");
  for (const file of present) if (!expected.has(file)) errors.push(`themes/${file} has no spec in src/.`);
  for (const [file, text] of expected) {
    if (!present.includes(file)) errors.push(`themes/${file} is missing. Run npm run compile.`);
    else if (text !== undefined && read(`themes/${file}`) !== text) {
      errors.push(`themes/${file} differs from src/. Run npm run compile and commit the result.`);
    }
  }
  const registered = [...DIRECTIONS, ...STATIC_THEMES].map((d) => ({
    id: d.settingsId,
    label: d.label,
    uiTheme: d.uiTheme,
    path: `./themes/${d.filename}`,
  }));
  if (JSON.stringify(registered) !== JSON.stringify(contributed)) {
    errors.push("package.json contributes.themes differs from src/. Run npm run compile.");
  }
}

function checkIds() {
  const lock = JSON.parse(read("src/theme-ids.lock.json"));
  const major = Number(pkg.version.split(".")[0]);
  const byId = new Map(contributed.map((t) => [t.id, t]));
  if (byId.size !== contributed.length) errors.push("Two themes share an id.");
  for (const [id, entry] of Object.entries(lock)) {
    const theme = byId.get(id);
    if (!theme) {
      const retired = RETIRED_THEMES.some((r) => r.id === id);
      if (!retired) errors.push(`Theme id "${id}" is gone. Ids are saved in user settings and never change.`);
      else if (major < 1) errors.push(`Theme id "${id}" may only be removed in a major version.`);
    } else if (theme.path !== entry.path || theme.uiTheme !== entry.uiTheme) {
      errors.push(`Theme "${id}" must keep path ${entry.path} and uiTheme ${entry.uiTheme}.`);
    }
  }
  for (const id of byId.keys()) if (!lock[id]) errors.push(`Add "${id}" to src/theme-ids.lock.json.`);
  for (const { id, replacement } of RETIRED_THEMES) {
    if (!lock[id]) errors.push(`src/retired.mjs lists unknown id "${id}".`);
    if (!byId.has(replacement) || RETIRED_THEMES.some((r) => r.id === replacement)) {
      errors.push(`"${id}" needs a replacement that stays, not "${replacement}".`);
    }
  }
}

function checkPackage() {
  const dir = mkdtempSync(path.join(tmpdir(), "nexql-themes-"));
  const run = (...args) => execFileSync("npx", ["-y", VSCE, ...args], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  try {
    const allowed = new Set([
      "package.json", "README.md", "CHANGELOG.md", "LICENSE", pkg.icon,
      ...contributed.map((t) => t.path.slice(2)),
    ]);
    const files = run("ls").split("\n").map((f) => f.trim()).filter(Boolean);
    for (const file of files) if (!allowed.has(file)) errors.push(`${file} must not be in the package.`);
    for (const file of allowed) if (!files.includes(file)) errors.push(`${file} is missing from the package.`);
    const vsix = path.join(dir, "themes.vsix");
    run("package", "--out", vsix);
    const kb = statSync(vsix).size / 1024;
    console.log(`Package: ${files.length} files, ${kb.toFixed(0)} KB.`);
    if (kb > MAX_PACKAGE_KB) errors.push(`The package is ${kb.toFixed(0)} KB, over ${MAX_PACKAGE_KB} KB.`);
  } catch (error) {
    errors.push(`Packaging failed: ${error.stderr || error.message}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function checkReadme() {
  const readme = read("README.md");
  const section = readme.split(/^## Themes$/m)[1]?.split(/^## /m)[0] ?? "";
  const listed = [...section.matchAll(/^\| (NexQL [^|]+?) \| (?:light|dark|high contrast)/gm)].map((m) => m[1]);
  const labels = contributed.map((t) => t.label);
  for (const label of labels) if (!listed.includes(label)) errors.push(`README theme table misses "${label}".`);
  for (const label of listed) if (!labels.includes(label)) errors.push(`README lists "${label}", which is not shipped.`);
  if (new Set(listed).size !== listed.length) errors.push("README lists a theme twice.");
  for (const [, count] of readme.matchAll(/\b(\d+) (?:scenario-anchored |theme specs|themes\b)/g)) {
    if (Number(count) !== labels.length && Number(count) !== RETIRED_THEMES.length) {
      errors.push(`README says ${count} themes; package.json has ${labels.length}.`);
    }
  }
  const leaving = readme.split(/^### Leaving in 1\.0$/m)[1]?.split(/^##+ /m)[0] ?? "";
  for (const { id, replacement } of RETIRED_THEMES) {
    if (!leaving.includes(`| ${id} | ${replacement} |`)) errors.push(`README "Leaving in 1.0" misses "${id}" -> "${replacement}".`);
  }
}

// --- Colors: these warn -------------------------------------------------------

function measureColors() {
  const themes = contributed.map((t) => JSON.parse(read(t.path)));
  const failures = [];
  const fail = (theme, check, value, target) =>
    failures.push({ theme, check, value: Math.round(value * 100) / 100, target });
  for (const theme of themes) {
    for (const key of Object.keys(theme.colors)) if (!isKnownColorId(key)) fail(theme.name, `unknown key:${key}`, 0, 1);
    for (const m of [...measureContrast(theme), ...measureSeparation(theme)]) {
      if (m.value < m.target) fail(theme.name, m.check, m.value, m.target);
    }
  }
  // Mute, OLED and Sentinel share one palette on purpose.
  const sameFamily = (name) => /^NexQL (Mute|OLED|Sentinel) /.test(name);
  themes.forEach((a, i) => {
    for (const b of themes.slice(i + 1)) {
      if (sameFamily(a.name) && sameFamily(b.name)) continue;
      const distance = themeDistance(a, b);
      if (distance < 6) fail(a.name, `duplicate of ${b.name}`, distance, 6);
    }
  });
  return failures.sort((a, b) => a.theme.localeCompare(b.theme, "en") || a.check.localeCompare(b.check, "en"));
}

function checkColors() {
  const failures = measureColors();
  if (process.argv.includes("--update-baseline")) {
    const lines = failures.map((f) => `    ${JSON.stringify(f)}`).join(",\n");
    writeFileSync(
      path.join(root, "quality-baseline.json"),
      `{\n  "vscode": ${JSON.stringify(VSCODE_VERSION)},\n  "entries": [\n${lines}\n  ]\n}\n`,
    );
    console.log(`Baseline: ${failures.length} entries written.`);
    return;
  }
  const key = (e) => `${e.theme}|${e.check}`;
  const baseline = new Map(JSON.parse(read("quality-baseline.json")).entries.map((e) => [key(e), e]));
  let known = 0;
  let fresh = 0;
  for (const f of failures) {
    const old = baseline.get(key(f));
    baseline.delete(key(f));
    if (old && f.value >= old.value - TOLERANCE) {
      known += 1;
      continue;
    }
    fresh += 1;
    annotate("warning", `${f.theme}: ${f.check} is ${f.value}, target ${f.target}${old ? `, was ${old.value}` : ""}`);
  }
  for (const e of baseline.values()) {
    annotate("warning", `${e.theme}: ${e.check} passes now. Remove it from quality-baseline.json (npm run check -- --update-baseline).`);
  }
  if (known) annotate("notice", `${known} known color failures are in quality-baseline.json.`);
  console.log(`Colors: ${known} known, ${fresh} new.`);
}

checkGeneratedFiles();
checkIds();
checkReadme();
checkPackage();
checkColors();

if (errors.length) {
  for (const error of errors) annotate("error", error);
  process.exit(1);
}
console.log("Quality gate passed.");
