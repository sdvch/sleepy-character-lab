# SleepyZone Character Studio skill — command reference

Run from the skill directory (or qualify the script path):

```bash
node scripts/studio.mjs <command> [options]
```

All output is JSON. `--config`, `--plugin`, and `--lang` are global and may appear anywhere. `--lang` defaults to `zh`; `--lang en` switches prompts/analysis to English.

## Configuration

Default config path: `~/.config/sleepy-character-studio/config.json`. Copy `config.example.json` and edit. The keys are exactly the plugin `config` keys:

| Key | Purpose |
| --- | --- |
| `libraryDir` | Character Studio root (default `~/Documents/character-lab`) |
| `codexCommand` | explicit Codex executable; empty = auto-resolve (`~/.local/bin/codex`, Homebrew, PATH) |
| `codexHome` | Codex home (default `~/.codex`) |
| `imageModel`, `analysisModel` | Codex models for images and text |
| `imageReasoningEffort`, `analysisReasoningEffort` | `low`, `medium`, `high` |
| `imageTimeoutMs`, `analysisTimeoutMs`, `profileTimeoutMs` | Codex timeouts in ms |
| `maxUploadBytes` | image byte limit (default 20 MiB) |
| `maxPromptChars` | prompt length limit (default 8000) |
| `maxRecentRenders` | recent renders kept by the UI (default 8) |
| `thumbnailMaxSide` | UI thumbnail side (default 460) |
| `allowRemoteImageFetch` | allow remote reference URLs in the plugin UI |
| `allowLocalImagePaths` | allow local image path import (CLI add/image/analyze) |

Skill-only extras: `pluginDir` (plugin checkout path), `language` (`zh`/`en`).

`node scripts/studio.mjs config` prints resolved settings, plugin directory, config path, and language.

## Characters and references

```bash
# Create a character and capture the id
node scripts/studio.mjs characters create --profile-json '{"name":"Mina"}' > /tmp/mina.json
ID=$(node -e 'console.log(require("/tmp/mina.json").character.id)')

# Add one or more local references (first becomes primary)
node scripts/studio.mjs references add "$ID" /abs/ref1.png /abs/ref2.png

# Generate a new reference image from text (Codex image generation; no reference input)
node scripts/studio.mjs references generate "$ID" --prompt "A full-body reference of ..."

# Inspect/update
node scripts/studio.mjs characters list
node scripts/studio.mjs characters get "$ID"
node scripts/studio.mjs characters update "$ID" --profile-json '{"age":"24","occupation":"florist"}' --notes '...'
node scripts/studio.mjs references remove "$ID" img_xxx
node scripts/studio.mjs references primary "$ID" img_xxx   # move an image to first/primary
node scripts/studio.mjs references add-url "$ID" 'https://example.com/ref.png'
```

`references add` imports local paths into the library images. `references remove` deletes the image file only if no character/render uses it. `characters delete` removes the character and unused images.

### Profile autofill

```bash
node scripts/studio.mjs profile complete "$ID" --lang en
```

Uses the same profile-completion prompt and JSON schema as the plugin, and passes the existing character names to avoid duplicates. It fills empty fields only; use `characters update` to force values.

## Character card

```bash
node scripts/studio.mjs cards generate "$ID" --template classic --lang zh
```

Templates: `classic`, `studio`, `lineup`. Requires at least one reference image. The card image is saved to the library and the character record is updated; the previous card image is removed if unused. The prompt includes the same adult/safe-content constraints and language as the plugin.

## Asset library

### Analyze

```bash
node scripts/studio.mjs assets analyze /abs/ref.png /abs/ref2.png > /tmp/scl-analysis.json
node scripts/studio.mjs assets analyze-url 'https://example.com/ref.png' > /tmp/scl-analysis.json
```

Output:

```json
{
  "sources": ["ref_..."],
  "analysis": {
    "summary": "...",
    "hair": {"name":"...","nameEn":"...","desc":"...","prompt":"...","tags":["..."],"fields":{}},
    "outfit": {},
    "shoe": {},
    "pose": {}
  }
}
```

- Source files go to `<libraryDir>/library/_sources`; source ids are returned for generation.
- Multi-panel images: the leftmost/first panel is the primary pose/camera reference; other panels cross-check hairstyle/outfit/shoes. Same rule as the plugin.
- References sent to Codex are compressed to at most 1024px and <=160KB when needed; originals are untouched.
- Keep sources until you finish generating; use `assets remove-sources <id...>` afterwards.

### Generate

```bash
node scripts/studio.mjs assets generate outfit \
  --sources ref_... \
  --analysis /tmp/scl-analysis.json
```

Use `--sources a,b` for multiple references. `--url <url>` records a source URL. The `analysis` file may be either the whole analyze output or just the `{hair,outfit,shoe,pose}` object. Asset names, fields, prompt, tags and image are written through the same validation and `generateAssetEntry` path as the plugin.

```bash
node scripts/studio.mjs assets list
node scripts/studio.mjs assets list --type hair
node scripts/studio.mjs assets show outfit outfit_...
node scripts/studio.mjs assets delete outfit outfit_...
node scripts/studio.mjs assets remove-sources ref_... ref_...
```

## Renders

```bash
node scripts/studio.mjs renders generate "$ID" \
  --assets hair=hair_...,outfit=outfit_...,shoe=shoe_...,pose=pose_... \
  --notes "rainy street, film photography" --lang zh
```

- Identity reference: the character's latest card, else its primary reference. Pass `--image /abs/upload.png` to use an uploaded identity reference instead of a character.
- Asset selection uses `type=id` pairs; at most one of each type. They are passed in the same order to `resolveRenderAssetRefs` as the plugin.
- Text-only renders: omit character, `--image`, and `--assets`; use `--notes` for the scene/subject description. Asset-only renders need only `--assets`.
- `renders list` / `renders delete <id>`; delete removes unused uploads/renders.

## Errors and upstream caveats

- CLI errors are JSON on stderr, e.g. `{"error":{"message":"...","detail":"..."}}`; exit code 1.
- Text-only analysis and profile completion can work even when Codex image generation is failing. In that case image-bearing commands (`cards generate`, `assets generate`, `renders generate`) return Codex's error detail. Image generation with reference images is sensitive to upstream Codex image-edit failures; do not loop retries.
