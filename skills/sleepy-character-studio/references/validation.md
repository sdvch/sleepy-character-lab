# Validation checklist

Run these checks before reporting success. Re-read the actual files after writing; do not trust the in-memory object.

## Before generating

- The library root is correct (`libraryDir` or the path the user supplied).
- For a character: it exists; references are in order; at most 6; every referenced image exists; the target template is `classic`, `studio`, `lineup`, or `outfit`.
- For asset analysis: each source exists, is a supported image, and is within size limits; the first source/leftmost panel is the intended pose reference.
- For asset generation: the selected type is one of `hair`, `outfit`, `shoe`, `pose`; the analysis object has that type and matches the schema; source ids are valid.
- For renders: the identity (card, reference, or upload) exists; chosen asset ids exist in their type indexes; at most one asset per type; reference order is identity first, then assets.
- The host image/vision tool is actually available. If not, stop rather than claim a generated/analyzed result.

## After analysis

- Parse the output as JSON with no Markdown fence. It must have `summary` and all four types.
- Every type has `name`, `nameEn`, `desc`, `prompt`, `tags`, `fields`; no unknown keys, including in `fields`.
- `fields` matches the type's required keys and array/string types from `assets.schema.json`:
  - hair: arrays `tags`; string fields only.
  - outfit: `pieces`, `layers`, `fabrics`, `details`, `palette` are arrays; others strings.
  - shoe: `details` array; others strings.
  - pose: four strings.
- Cross-check against the images: no invented details; phones/badges/props are absent except a selfie pose’s phone (see below); shoes not visible are marked "未露出鞋履"; the pose comes from the primary/leftmost panel only.
- Pose `selfie` is present and set (`是`/`Yes` for a selfie/mirror-selfie primary reference, otherwise `否`/`No`). A selfie pose includes the phone-holding hand/phone position in its pose description, and the pose image prompt allows one neutral, unbranded phone; hair/outfit/shoe still exclude phones. Non-selfie pose prompts still forbid phones and all other props.
- The English prompt is type-only; pose may include camera; other types have no identity/background/quality words. Adult/safe wording is intact.

## After writing a record

- `library.json` still has `schemaVersion: 3`; `characters` and `renders` arrays; each character has the allowed fields; no duplicate ids.
- Character `profile` has exactly the eight string fields. `referenceImageIds` has at most 6 ids, all strings with valid pattern; `referenceImageId` matches the first or null; `referenceSource` is `upload`/`generated`/`path`/null.
- New or replaced `card` has `imageId`, `prompt`, `template`, `width`, `height`, `createdAt`; image exists and its format matches the extension; old card file is kept if any record still uses it.
- Render records have the field set in the data model; `sourceType` is documented; `assetIds` point to existing assets; `referenceImageId` points to a file (or is null when no reference); timestamps parse.
- Per-type `library/<type>/index.json`: schemaVersion 1; type matches directory; the new entry is present; no duplicate asset id. `library/index.json` counts equal the four per-type item counts and `updatedAt` is current.
- Asset entry: `image` relative to `library/` exists; `thumb` empty or exists; `source.image`/`source.images` relative source files exist; `width`/`height` match the saved image; `fields` keys match the schema; `tags` is an array.
- Image files are PNG/JPEG/WebP; sizes are <= `maxUploadBytes`; source images are kept until the user no longer needs them.
- Deletions: the record is gone from both its array/index and the aggregate; no remaining record references a deleted image; the files deleted were the ones you intended (verify the absolute path before removing). Never delete a card or reference still used by another character or render.
- No temp files, backups, or analysis scratch files remain inside the library unless the user expects them. (A backup outside the library or explicitly requested is fine.)

## Atomic-write checklist

- Read latest file -> apply minimal edit -> write temp in same directory -> rename -> re-read JSON and parse.
- If a write fails, do not continue to delete images. Re-read to see what succeeded.
- When editing while the plugin UI may be open, reload the file just before writing so you do not overwrite another edit.

## Reporting

Report only the affected record ids, the saved image paths, the asset type/ids, and any unresolved capability limit. Do not say "done" if only the analysis was generated and no entry was written; do not say an image was generated if the host only returned a prompt.
