# Data model and configuration

The library is shared with the DSH plugin. This skill never introduces a second format. Read the actual files before editing and use `assets.schema.json` / `profile.schema.json` in the plugin repository as the field-level contract.

## Resolving the root and limits

`libraryDir` comes from the plugin config (`cordis.patch.yml` in the DSH profile row for `character-lab`, or the repository's default). Default: `~/Documents/character-lab`. Use an explicit path from the user when given.

Only these config fields affect what this method reads or writes:

| Field | Default | Meaning for this skill |
| --- | --- | --- |
| `libraryDir` | `~/Documents/character-lab` | Root of all character, asset, render and source data |
| `maxUploadBytes` | `20971520` (20 MiB) | Maximum input image size; keep new images within this |
| `maxPromptChars` | `8000` | Maximum prompt length the library's executor accepts; stay within it |
| `maxRecentRenders` | `8` | Number of recent renders the UI shows; do not delete older records to satisfy this |
| `thumbnailMaxSide` | `460` | Thumbnail edge used by the UI; `thumb` may be empty (UI falls back to the full image) |
| `allowRemoteImageFetch` | `true` | Whether remote source images may be downloaded |
| `allowLocalImagePaths` | `true` | Whether local source paths may be imported |

The plugin's executor, model and timeout settings are not part of this skill. Use the current agent's own vision and image-generation tools; the skill carries no config file.

## Directory layout

```text
<libraryDir>/
  library.json                       # schemaVersion 3 — character cards and renders
  images/                            # character reference images, cards, rendered images
  library/
    index.json                       # aggregate asset index
    README.md                        # auto-generated format note (do not edit by hand)
    hair/index.json
    outfit/index.json
    shoe/index.json
    pose/index.json
    hair/images/                     # asset display images
    hair/thumbs/                     # optional thumbnails
    outfit/images/
    outfit/thumbs/
    shoe/images/
    shoe/thumbs/
    pose/images/
    pose/thumbs/
    _sources/                        # analysis reference sources (not displayed as assets)
```

## `library.json` (schemaVersion 3)

Top level: `schemaVersion: 3`, `characters: []`, `renders: []`, `updatedAt` (ISO timestamp).

### Character

```json
{
  "schemaVersion": 3,
  "id": "char_...",
  "profile": {
    "name": "", "gender": "", "age": "", "region": "",
    "height": "", "occupation": "", "hobbies": "", "personality": ""
  },
  "notes": "",
  "referenceImageId": "img_...",
  "referenceImageIds": ["img_...", "img_..."],
  "referenceSource": "upload",
  "referencePrompt": "",
  "card": {
    "imageId": "img_...",
    "prompt": "...",
    "template": "classic",
    "width": 1448,
    "height": 1086,
    "createdAt": "2026-01-01T00:00:00.000Z"
  },
  "createdAt": "2026-01-01T00:00:00.000Z",
  "updatedAt": "2026-01-01T00:00:00.000Z"
}
```

- `profile` has exactly the eight string fields in `profile.schema.json`; no extra properties.
- `referenceImageIds` is ordered; maximum **6**. `referenceImageId` is the primary/first id. `referenceSource` is one of `upload`, `generated`, `path`, or `null` (when there are no references).
- `referencePrompt` holds the prompt used for a generated reference; leave empty otherwise.
- `card` is the current card or `null`; `template` is `classic`, `studio`, `lineup`, or `outfit`. Regenerating replaces the previous card; delete the old image file only if no other record uses it.
- `notes` are scene/character notes for generation; do not put reference image paths in them.

### Render

Newest first. Fields:

```json
{
  "id": "render_...",
  "imageId": "img_...",
  "prompt": "...",
  "characterId": "char_... or null",
  "characterName": "",
  "sourceType": "character | upload | none",
  "referenceImageId": "img_... or null",
  "assetIds": ["hair_...", "outfit_..."],
  "assetLabels": ["..."],
  "notes": "",
  "width": 768,
  "height": 1024,
  "createdAt": "2026-01-01T00:00:00.000Z"
}
```

The UI shows the most recent `maxRecentRenders`; older records may remain. For an upload source, `referenceImageId` points to the uploaded image; for asset-only or text-only, it may be `null`.

## Asset indexes

`library/<type>/index.json`:

```json
{ "schemaVersion": 1, "type": "hair", "updatedAt": "...", "items": [] }
```

`library/index.json` (aggregate) must mirror counts:

```json
{
  "schemaVersion": 1,
  "updatedAt": "...",
  "types": {
    "hair":   { "index": "hair/index.json",   "count": 0 },
    "outfit": { "index": "outfit/index.json", "count": 0 },
    "shoe":   { "index": "shoe/index.json",   "count": 0 },
    "pose":   { "index": "pose/index.json",   "count": 0 }
  }
}
```

New asset entries go first in `items` (`unshift`) and counts/timestamps update. `type` must match the directory.

### Asset entry

```json
{
  "schemaVersion": 1,
  "id": "outfit_...",
  "type": "outfit",
  "name": "中文短名",
  "nameEn": "English short name",
  "desc": "中文描述",
  "prompt": "English comma-separated prompt fragments",
  "tags": ["..."],
  "fields": { "...": "..." },
  "image": "outfit/images/outfit_....png",
  "thumb": "",
  "width": 768,
  "height": 1024,
  "source": {
    "image": "_sources/ref_....png",
    "images": ["_sources/ref_....png"],
    "url": ""
  },
  "createdAt": "ISO",
  "updatedAt": "ISO"
}
```

- `image` and `thumb` are relative to `<libraryDir>/library/`; `source.image`/`source.images` are relative source paths (normally `_sources/...`). `source.url` is optional.
- `thumb` may be `""`; the UI then uses `image`. If you provide a thumb, put a smaller PNG/JPG/WebP under `<type>/thumbs/` (for example `hair/thumbs/hair_....webp`, normally `thumbnailMaxSide` px on the long edge) and set that relative path.
- `fields` must follow `ASSET_FIELD_DEFS` in `prompts.js` and `assets.schema.json` for the type:
  - hair: `length`, `bangs`, `texture`, `color`, `styling` (strings)
  - outfit: `silhouette` (string); `pieces`, `layers`, `fabrics`, `details`, `palette` (string arrays)
  - shoe: `style`, `toe`, `heel`, `material`, `color` (strings); `details` (string array)
  - pose: `pose`, `camera`, `framing`, `mood`, `selfie` (strings); `selfie` is `是`/`Yes` for a selfie or mirror-selfie pose, otherwise `否`/`No`
- `name`, `nameEn`, `desc`, `prompt`, `tags`, `fields` come from the analysis; preserve them unless the user asked to edit. Do not add arbitrary keys to `fields`.

## ID and file rules

- Allowed ids: `^[A-Za-z0-9_-]{1,100}$`. Use `char_`, `img_`, `render_`, and `hair_`/`outfit_`/`shoe_`/`pose_` prefixes. Keep ids unique across the relevant collection.
- Character images live in `images/<id>.<ext>`; asset images in `library/<type>/images/<id>.<ext>`; source images in `library/_sources/ref_...<ext>`.
- Supported image formats: PNG, JPEG, WebP. Validate by content (magic bytes), not just extension. Keep inputs within `maxUploadBytes`.
- Dimension fields should be the actual pixel dimensions of the image you save; use `0` only when they cannot be determined and the record permits it.
- Timestamps are ISO-8601 strings; update `updatedAt` when editing.

## Safe writes

- Read the latest JSON; change only the fields needed; keep unrelated records and fields intact.
- Write a backup (e.g. `library.json.bak-<timestamp>`) before large restructures; do not leave temp files in the library on success.
- Write atomically: write a temp file in the same directory, then rename. Re-read and validate after writing.
- When deleting, remove the record and the aggregate/per-type index entry, then delete only image/source files that no remaining record references. Do not delete files based only on an old path.
- The plugin may be open in another window. Re-read right before writing so you do not overwrite a concurrent edit.
- Legacy schema versions (1/2) are migrated by the plugin. If you encounter one outside the plugin, stop and ask; do not write a partial migration.
