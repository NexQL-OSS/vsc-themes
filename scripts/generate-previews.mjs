import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DIRECTIONS } from "../src/directions/index.mjs";
import { STATIC_THEMES } from "../src/static-themes.mjs";
import { buildThemeJson, serializeTheme } from "../src/build-theme.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const themesDir = path.join(root, "themes");
const packageJsonPath = path.join(root, "package.json");

async function main() {
  await mkdir(themesDir, { recursive: true });

  const expectedFiles = new Set([
    ...DIRECTIONS.map((d) => d.filename),
    ...STATIC_THEMES.map((t) => t.filename),
  ]);
  const existing = await readdir(themesDir);
  for (const file of existing) {
    if (file.endsWith(".json") && file !== "manifest.json" && !expectedFiles.has(file)) {
      await rm(path.join(themesDir, file));
    }
  }

  for (const direction of DIRECTIONS) {
    await writeFile(path.join(themesDir, direction.filename), serializeTheme(buildThemeJson(direction)), "utf8");
  }

  const packageJson = JSON.parse(await readFile(packageJsonPath, "utf8"));
  packageJson.contributes = packageJson.contributes ?? {};
  packageJson.contributes.themes = [
    ...DIRECTIONS.map((direction) => ({
      id: direction.settingsId,
      label: direction.label,
      uiTheme: direction.uiTheme,
      path: `./themes/${direction.filename}`,
    })),
    ...STATIC_THEMES.map((theme) => ({
      id: theme.settingsId,
      label: theme.label,
      uiTheme: theme.uiTheme,
      path: `./themes/${theme.filename}`,
    })),
  ];

  await writeFile(packageJsonPath, `${JSON.stringify(packageJson, null, 2)}\n`, "utf8");

  console.log(`Generated ${DIRECTIONS.length} NexQL theme(s).`);
}

await main();
