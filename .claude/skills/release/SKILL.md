---
name: release
description: >-
  Release NexQL Themes (VS Code theme extension) — pick the semver bump from the
  new themes, changes and fixes since the last tag, bump package.json, roll the
  CHANGELOG, then push main so the Publish workflow packages the VSIX, publishes
  to Marketplace and Open VSX, tags, and creates the GitHub Release. Use to
  release, bump, or publish the themes.
disable-model-invocation: true
---

# Release NexQL Themes

`$ARGUMENTS` may be `patch`, `minor`, `major`, or `X.Y.Z`. If empty, compute and confirm (step 2).

Never add a Claude credit to commits or notes. The user is the sole author. Commit and push need the user's yes.

## What a release is

`.github/workflows/publish.yml` runs on every push to `main` and acts only when `package.json` `version` differs from the previous commit and `v<version>` is not already a tag. Then it builds, packages `nexql-themes-X.Y.Z.vsix`, publishes to the VS Code Marketplace and Open VSX, and creates the GitHub Release (tag `vX.Y.Z`, VSIX attached, generated notes).

**Do not create or push the tag yourself.** The workflow makes it, and a pre-existing tag makes it skip the publish.

Secrets `VSCE_PAT` and `OVSX_PAT` must be set on the repo.

## Steps

### 1. Preflight

```bash
git status --short && git branch --show-current       # clean, main
git fetch --tags && git tag -l 'v*' --sort=-v:refname | head -3
node -p "require('./package.json').version"
make validate        # generate + validate themes (contrast checks)
make package-dry-run
```

### 2. Choose the bump

```bash
.claude/skills/release/suggest-bump.sh
```

| Since last tag | Bump (0.x → one level lower) |
|----------------|------------------------------|
| renamed or removed theme, changed theme IDs (`!:`) | major (0.x: minor) |
| 1+ new theme or new color token group | minor (0.x: patch; 3+ features: minor) |
| palette fixes, contrast fixes | patch |
| docs/chore/ci only | no release |

Read the `other` bucket and move commits by hand. Show the counts and proposed version, then wait.

### 3. Bump and changelog

1. `package.json` `"version": "X.Y.Z"`, via `npm version X.Y.Z --no-git-tag-version`.
2. `CHANGELOG.md`: turn `## Unreleased` into `## X.Y.Z` (this file uses plain version headings, no brackets or date) and open a fresh empty `## Unreleased` above it. If `## Unreleased` is empty, write the entries from step 2.
3. If `README.md` or `site/` shows the version or theme count, update it.

### 4. Commit and push (ask first)

```bash
git add package.json package-lock.json CHANGELOG.md README.md
git commit -m "chore(release): X.Y.Z"
git push origin main
```

If the push is through a PR, the workflow runs when it merges.

### 5. Watch

```bash
gh run list --workflow="Publish Extension" --limit 3
gh run watch <run-id> --exit-status
gh run view <run-id> --log-failed
```

On a failure after the version commit: fix on `main` and push. The workflow skips if the version is unchanged, so a retry needs a patch bump, or a manual `gh workflow run` if you add `workflow_dispatch`.

### 6. Verify

```bash
gh release view "vX.Y.Z" --json assets --jq '.assets[].name'    # nexql-themes-X.Y.Z.vsix
```

Marketplace and Open VSX listings show `X.Y.Z`. Report the run URL, release URL, and both registry versions.
