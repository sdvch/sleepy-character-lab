---
name: sleepy-character-studio
description: Drive SleepyZone Character Studio outside its DSH UI — manage the local character library, reference images, character profiles and cards, hair/outfit/shoe/pose asset library, and character renders. Uses the same local library format, prompts, Codex CLI, and configuration fields/defaults as the SleepyZone Character Studio DSH plugin.
---

# SleepyZone Character Studio

A portable skill over the SleepyZone Character Studio plugin. Use it when the user asks to create or edit characters, work with character reference images/cards, analyze or generate reusable hair/outfit/shoe/pose assets, or generate character renders from this local library.

## Entry point

The skill drives the library through a Node CLI:

```bash
node scripts/studio.mjs <command> [options]
```

Run from this skill's directory, or use the absolute path to `scripts/studio.mjs` (for example `~/.dsh/skills/sleepy-character-studio/scripts/studio.mjs`).

- **Requires:** Node.js and a local SleepyZone Character Studio plugin checkout (for the shared core, prompts, schemas and settings). The plugin does not need to be running in DSH.
- The script normally finds the plugin from its own location or the DSH profile. If the skill is copied elsewhere, set `SLEEPY_STUDIO_HOME=/path/to/sleepy-character-lab` or pass `--plugin <dir>`.
- **Installation:** place this folder under `.dsh/skills/`, `~/.dsh/skills/`, `.agents/skills/`, `~/.codex/skills/`, or another agent's skill root. A symlink to `skills/sleepy-character-studio` is enough; DSH resolves symlinks.

## Configuration — same as the plugin

The CLI imports the plugin's `settings.js` and `prompts.js`, so every option has the same name, validation, range and default as the plugin's `config`:

`libraryDir`, `codexCommand`, `codexHome`, `imageModel`, `analysisModel`, `imageReasoningEffort`, `analysisReasoningEffort`, `imageTimeoutMs`, `analysisTimeoutMs`, `profileTimeoutMs`, `maxUploadBytes`, `maxPromptChars`, `maxRecentRenders`, `thumbnailMaxSide`, `allowRemoteImageFetch`, `allowLocalImagePaths`

Resolution order:

1. `--config <file>` or `SCL_CONFIG`
2. `~/.config/sleepy-character-studio/config.json` (see `config.example.json`)
3. the plugin's defaults; `SCL_LIBRARY_DIR`, `CODEX_COMMAND`, and `CODEX_HOME` env fallbacks are also honored by the plugin settings

Skill-only extras in the JSON: `pluginDir` (same as `SLEEPY_STUDIO_HOME`) and `language` (`zh` or `en`). `--lang en|zh` overrides the language; the default is `zh`. Run `node scripts/studio.mjs config` to see the resolved settings and paths.

**Never edit `library.json` or an asset `index.json` by hand** — the CLI and plugin share normalization and maintenance. The CLI prints JSON to stdout; errors are JSON on stderr with a non-zero exit.

## Capabilities / commands

| Area | Commands |
| --- | --- |
| Characters | `characters list`, `characters get <id|name>`, `characters create [--profile-json {...}]`, `characters update <id> [--profile-json {...}] [--notes ...] [--reference-prompt ...]`, `characters delete <id>` |
| References | `references list <id>`, `references add <id> <file...>`, `references add-url <id> <url...>`, `references primary <id> <imageId>`, `references generate <id> --prompt ...`, `references remove <id> <imageId...>` |
| Profile autofill | `profile complete <id>` |
| Character card | `cards generate <id> [--template classic|studio|lineup]` |
| Asset library | `assets list [--type hair|outfit|shoe|pose]`, `assets show <type> <id>`, `assets delete <type> <id>`, `assets analyze <file...>`, `assets analyze-url <url...>`, `assets generate <type> --sources <id,...> --analysis <file>`, `assets remove-sources <id...>` |
| Renders | `renders list`, `renders generate <characterId> [--assets hair=<id>,outfit=<id>,...] [--notes ...]`, `renders generate --image <path> ...`, `renders delete <id>` |

See [references/commands.md](references/commands.md) for the exact workflows, JSON shapes and edge rules.

## Core workflows

### Character card

1. `characters create --profile-json '{"name":"..."}'` → record the returned `character.id`.
2. `references add <id> /absolute/path/to/reference.png` (up to 6 references; the first is primary), or `references generate <id> --prompt "..."` for a new reference.
3. Optionally `profile complete <id>` to fill empty profile fields from the references, and `characters update <id> --profile-json '{...}'` to set any field exactly.
4. `cards generate <id> --template studio --lang zh` → writes the card image and updates the character record. Templates: `classic`, `studio`, `lineup`.

### Asset library (hair / outfit / shoe / pose)

1. `assets analyze /path/a.png [/path/b.png ...] > /tmp/scl-analysis.json` → prints `{sources:[...], analysis:{hair,outfit,shoe,pose}}`. This uses the same bilingual analysis prompt, leftmost-panel pose rule, and 160KB reference compression as the plugin. Sources are kept for generation.
2. Review/edit the `analysis` JSON if needed.
3. `assets generate outfit --sources <sourceId>,[<sourceId>...] --analysis /tmp/scl-analysis.json` → creates one asset entry in the library (adds to the UI asset library).
4. Repeat for `hair`, `shoe`, or `pose`; `assets list` shows entries. `assets remove-sources <id...>` cleans up only when those source files are no longer needed.

Selected pose assets use one reference; other asset types can use several (same as the plugin).

### Character render

`renders generate <characterId> --assets hair=<assetId>,outfit=<assetId>,shoe=<assetId>,pose=<assetId> --notes '...' --lang zh`

- The character's latest card is the identity reference; if there is no card, its primary reference is used.
- Pass any subset of asset types. Asset type + id pairs are validated against the library.
- To render from an uploaded image instead of a character: `renders generate --image /path/ref.png --assets ...`.
- Asset-only renders are allowed when `--assets` is non-empty. A text-only render is allowed with `--notes` and no character, image, or assets.
- Renders are prepended to the recent renders list (the UI shows the most recent ones; `maxRecentRenders` applies in the plugin UI).

## Rules and limits

- Reference images: up to 6 per character; first image is the primary reference. Supported formats: PNG, JPG, WebP; local paths require `allowLocalImagePaths`.
- All image generation goes through the same Codex CLI flows and prompts as the plugin; asset parsing/analysis remains text-only.
- Do not put reference images, local library paths, or generated images in Git or the plugin source tree.
- Use `--lang en` for English content; `--lang zh` for Chinese. The prompt language follows this flag.
- If Codex image generation reports `image generation failed: network error: error sending request` while text analysis works, report it as the upstream Codex image-edit error rather than retrying repeatedly; analysis/list/library commands still work.
- The skill never reads a DSH profile's UI state. For values that differ from the plugin defaults, put them in the config JSON or set the same environment variables.
