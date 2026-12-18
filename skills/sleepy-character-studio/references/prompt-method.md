# Prompt method

Use the repository's prompt builders as the source of truth when they are readable. They return the complete text for the selected language; do not paraphrase away their constraints. The builder names and key rules follow. No external image backend is assumed.

## Use the builders

- `buildReferencePrompt(userPrompt, lang)` — new character reference image prompt.
- `buildProfileCompletePrompt(profile, referencePrompt, { lang, seed, existingNames, retryNote })` — profile field completion prompt.
- `buildCardPrompt(profile, notes, template, lang)` — `template` is `classic`, `studio`, `lineup`, or `outfit`.
- `buildAssetAnalysisPrompt(lang)` — image-to-structured-JSON analysis prompt. The result must follow `assets.schema.json`.
- `buildAssetImagePrompt(type, asset, lang)` — asset display image prompt for `hair`/`outfit`/`shoe`/`pose`.
- `buildRenderPrompt({ hasReference, hasAssetReferences, character, assets, notes, lang })` — final character image prompt.

These builders only build text. Pass the resulting text and the ordered reference images to the host's image/vision tool. Do not use a host-specific worker wrapper if it forces a particular vendor or model; the method is the prompt plus the image reference ordering.

If you can read JavaScript but cannot execute it, copy the relevant builder's string literal/rules by hand. The schemas and field tables are in `assets.schema.json` and `profile.schema.json`. If neither is available, the method summaries below preserve the requirements.

## Universal rules

- Use the user's language for prose (`lang: 'zh'` or `'en'` as appropriate). The English `prompt` field of an asset is a comma-separated fragment, not a paragraph.
- All reference images for one character are the same person. Reconcile differences using the clearest consistent features; never treat references as different people or average them into a stranger.
- Keep the first reference as primary. A single multi-panel image uses the **leftmost/first panel** as the primary pose/camera/composition reference; other panels only confirm details. Never combine poses.
- Only describe what is visible. Never invent hairstyle parts, fabric, cut, brand, or hidden shoes.
- Ignore and exclude phones, badges, lanyards, tablets, books, cups, bags and other handheld/work props from all descriptions, prompts and images — even when a reference image shows them. **Exception:** a selfie/mirror-selfie pose keeps its phone as part of the pose: describe the phone-holding hand and position in `pose`, set `pose.fields.selfie` to `是`/`Yes`, and model a neutral, unbranded, text-free, screenless phone in the pose asset and in a render using that selfie pose. Do not put the phone in hair/outfit/shoe assets.
- Adult only; fully clothed; non-sexualized. Do not copy logos, brand marks, watermarks, text or layouts from references.
- Do not add a second person, a grid or card UI unless the chosen card template calls for its own multi-view layout.
- Keep prompts under `maxPromptChars`; do not pad them with repeated rules.

## Reference image

`buildReferencePrompt` describes a 3:4 vertical, one original adult character, front full-body natural stance, arms relaxed, both feet on the ground, plain light-grey or off-white backdrop, soft studio light, realistic photography, simple non-exposed clothing. It forbids text, watermarks, logos, borders, collages, multiple views, card layouts, exaggerated poses and a second person. If no brief is given, default to an adult East Asian character with a quiet everyday presence. Adults only.

## Profile completion

`buildProfileCompletePrompt` is a text task, not an image-generation task. Attach the character's references for vision; output JSON only. Fill **empty** fields and leave non-empty fields alone. `name` must fit the region's culture (Japanese → Japanese name; Chinese → Chinese name; France → French name; USA → English name), avoid names already used by other characters, and vary choices. `age` must be an adult (18–60), `gender` must fit the name and existing description, `height` should be plausible for gender/age/region and formatted like `168 cm`, and `occupation`/`hobbies`/`personality` should be specific and consistent (personality <= 60 Chinese characters). All eight fields have values. No explanation or Markdown fence. Validate with `profile.schema.json`.

## Character card templates

- **`classic`** — 4:3 horizontal game initial character card for an original adult character. It is a sheet-style design with intentional labels (character name, age/region/height, occupation/hobbies, height ruler, body-proportion diagrams, head views, detail panels, expressions, etc.). Use references for identity and keep the same face, bone structure, skin tone, hair, body and height in every panel. The base outfit is a plain, opaque sports bra and boxer-style shorts, barefoot, designed neutrally; no see-through or sexualized framing. Do not invent numeric body data without marking it as an original design value.
- **`studio`** — 3:2 horizontal text-free character reference sheet. Four vertical panels: one wide head-to-chest close-up plus front/side/back full-body views; light-grey seamless studio background; soft even light; no text, header, ruler or border. Same plain athletic outfit, barefoot; adult/non-sexual.
- **`lineup`** — 16:9 horizontal text-free white reference sheet. Six vertical panels: front/side/back full-body + front/three-quarter/back head-and-shoulder views; pure white background; same plain athletic outfit, barefoot; adult/non-sexual.
- **`outfit`** — 3:2 horizontal outfit reference sheet. Left half: three full-body character views (front, side, back) wearing the clearest complete outfit from the references — not the classic sports-bra/shorts outfit. Right half: same outfit broken down on ghost mannequins — top front/back, collar/bow/scarf/cuff close-ups, skirt/lower-garment front/back, tights/legwear display, a standalone pair of shoes, fabric/hem details, and a 4–6 swatch palette. Add short module labels in the current language; include outfit accessories but not phones/bags/cups/badges. No body-proportion diagrams, height rulers, measurements, eye/skin/hand detail close-ups, expression grids, or bare-skin displays.

All three use the same reference-identity rules: all views are the same person; don't copy reference backgrounds, poses, clothing, text or layout; keep distinctive marks (mole, scar, earrings, part line) on the same side. `notes` is appended as supplementary requirements and should not be printed on the image.

## Asset analysis

`buildAssetAnalysisPrompt` asks for four asset types from the same character references:

- Ignore overlays (height rulers, text, borders, watermarks, layouts) and props, except the selfie-pose phone described above.
- Outfit may include its shoes (the outfit display image shows both); shoe is also extracted separately for later shoe swapping. If shoes are not visible, write "未露出鞋履" and do not invent them.
- The first attached reference is primary for pose/camera/composition; other references only cross-check identity/details. Pose describes the body pose only — not what the hands hold. If the reference is a card or collage, pick one most complete set; for a single multi-panel image, the leftmost/first panel wins.
- For each type output `name`, `nameEn`, `desc`, `prompt`, `tags`, `fields`. The English prompt for hair/outfit/shoe is comma-separated fragments without identity/background/quality terms; pose may include camera terms. The JSON must have no extra properties and must match every field key in `assets.schema.json`. The pose `fields` include `selfie` (`是`/`Yes` for selfie or mirror-selfie primary references, otherwise `否`/`No`); selfie poses describe the phone-holding hand and phone position in pose, and the pose image prompt keeps a neutral phone as a pose prop.

## Asset display images

`buildAssetImagePrompt` adds the type-specific display setup. Common requirements: 3:4 vertical, warm-white seamless background, soft even studio light, subject centered, structure and material clear; only the requested asset; no people (except the appropriate mannequin), no text/watermark/logo/signature/extra props; final check for hand-held and work props (badges, lanyards, tablets, books, phones, cups, bags) even if the reference/description mentions them. **Pose exception:** when `pose.fields.selfie` is yes (or the pose name/description clearly says selfie), include one neutral, unbranded, screenless phone in the mannequin’s hand as part of the pose; do not include other props.

- hair: a smooth featureless off-white mannequin head/shoulders in three-quarter front, showing length, part, bangs, layers, colour and texture — no real person, mannequin eyes/nose/mouth/skin texture/body, or hands.
- outfit: the complete outfit on an invisible/ghost mannequin, front full-body, showing silhouette, layers, fabric, palette and details; include shoes/accessories described as part of the outfit; no human body, face, hair or skin. Do not add details not in the analysis.
- shoe: a standalone pair, side/three-quarter view, showing toe, heel, opening, lining, material, colour and structure; no legs, feet, skin, socks, outfit or person; clean inside; no added decoration.
- pose: neutral matte-grey, featureless jointed mannequin; use the **first source only** as the pose reference (other sources only confirm the same person); show weight, limb angles, hand position, body facing and camera; no hair, face, clothing identity or skin; no held objects; never combine panels.

## Character render

`buildRenderPrompt` creates a 3:4 vertical image (full or three-quarter body), one subject, no card layout/grid/labels/ruler/border. Identity reference (first image, if present) wins for face, bone structure, skin tone, height and body; it can provide the base hairstyle but not its clothing/background/layout. Asset references after it are used only for their type's silhouette, structure, colour, material and details; never copy their mannequin, person, face, background, text or layout, and never treat an asset as a second character.

- If there is no identity reference but there are assets: use the assets for their types and unify the face/skin/height/body from the text profile; do not treat a mannequin as identity.
- If there is neither identity nor assets: generate an original adult character unified from the text; with no outfit asset, use simple everyday clothing (e.g. beige knitwear, trousers, shoes), not the card's athletic underwear/shorts.
- Hair asset supplies hairstyle; outfit asset supplies the full outfit and its shoes unless a separate shoe asset is selected; a selected shoe asset replaces only the shoes and leaves the outfit intact; pose asset supplies pose/camera; otherwise use a relaxed natural stance or three-quarter pose and everyday shoes.
- Include the character profile summary, notes (scene/light/style), the default simple natural environment and soft natural light when the notes do not specify. No text, watermark, logos, signatures, second person, duplicated people, bad hands or extra limbs. Adult, fully clothed, non-sexual. If the selected pose asset is a selfie, retain its neutral phone and phone-holding hand; add no other handheld props.
- `buildRenderPrompt` handles the has/no reference and has/no asset phrasing; pass those flags correctly.

## If the host's image tool needs a wrapper

An image-generation host may want a short wrapper that tells its own model to use its image tool once and return the saved image. Keep any such wrapper as a neutral host instruction; do **not** add a vendor name, model name, CLI command, API key or executable requirement to this skill or to the prompt content. The prompt text itself (above) is the reusable method.
