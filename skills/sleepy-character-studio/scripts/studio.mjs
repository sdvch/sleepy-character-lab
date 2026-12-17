#!/usr/bin/env node
/**
 * SleepyZone Character Studio — portable CLI used by the sleepy-character-studio skill.
 *
 * It imports the same host core, prompts and settings module as the DSH plugin,
 * so library format, prompt language, templates, Codex command and config defaults
 * stay in sync with the plugin.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { randomBytes } from 'node:crypto'

const MAX_CHARACTER_REFERENCES = 6
const ASSET_TYPES = ['hair', 'outfit', 'shoe', 'pose']
const CARD_TEMPLATE_KEYS = ['classic', 'studio', 'lineup']

function fail(message) {
  throw new Error(message)
}

function uid(prefix) {
  return prefix + '_' + Date.now().toString(36) + '_' + randomBytes(4).toString('hex')
}

function now() {
  return new Date().toISOString()
}

function expandHome(value) {
  const text = String(value || '')
  if (text === '~') return os.homedir()
  if (text.startsWith('~/')) return path.join(os.homedir(), text.slice(2))
  return text
}

function parseArgv(argv) {
  const options = {}
  const positionals = []
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    if (arg === '--') {
      positionals.push(...argv.slice(index + 1))
      break
    }
    if (arg.startsWith('--')) {
      const equals = arg.indexOf('=')
      let key
      let value
      if (equals > 0) {
        key = arg.slice(2, equals)
        value = arg.slice(equals + 1)
      } else {
        key = arg.slice(2)
        if (index + 1 < argv.length && !argv[index + 1].startsWith('--')) {
          value = argv[index + 1]
          index += 1
        } else {
          value = true
        }
      }
      options[key] = value
    } else {
      positionals.push(arg)
    }
  }
  return { options, positionals }
}

function listValue(value) {
  if (!value || value === true) return []
  if (Array.isArray(value)) return value.flatMap(listValue)
  return String(value).split(',').map((item) => item.trim()).filter(Boolean)
}

function parseJsonOption(value, name) {
  if (!value || value === true) return {}
  try {
    const parsed = JSON.parse(String(value))
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) fail(name + ' must be a JSON object')
    return parsed
  } catch (error) {
    if (error && error.message && error.message.includes('JSON object')) throw error
    fail(name + ' is not valid JSON')
  }
}

async function readJsonFile(file, name) {
  try {
    return JSON.parse(await fs.readFile(expandHome(file), 'utf8'))
  } catch (error) {
    if (error && error.code === 'ENOENT') fail(name + ' not found: ' + file)
    fail(name + ' is not valid JSON: ' + file)
  }
}

function extForMime(mime) {
  if (mime === 'image/jpeg') return '.jpg'
  if (mime === 'image/webp') return '.webp'
  return '.png'
}

async function findPluginDir(hint) {
  const candidates = [hint, process.env.SLEEPY_STUDIO_HOME].filter(Boolean)
  const scriptPath = await fs.realpath(fileURLToPath(import.meta.url))
  let dir = path.dirname(scriptPath)
  for (let index = 0; index < 8; index += 1) {
    candidates.push(dir)
    dir = path.dirname(dir)
  }
  let cwd = process.cwd()
  for (let index = 0; index < 8; index += 1) {
    candidates.push(cwd)
    cwd = path.dirname(cwd)
  }
  for (const profile of [process.env.DSH_PROFILE, 'desktop']) {
    if (!profile) continue
    candidates.push(path.join(os.homedir(), '.dsh', 'profiles', profile, 'node_modules', '@local', 'sleepy-character-lab'))
  }
  for (const candidate of candidates) {
    try {
      const real = await fs.realpath(expandHome(candidate))
      const pkg = JSON.parse(await fs.readFile(path.join(real, 'package.json'), 'utf8'))
      if (pkg.name !== '@local/sleepy-character-lab') continue
      await fs.access(path.join(real, 'index.js'))
      return real
    } catch {
      // Try the next candidate.
    }
  }
  fail('Cannot find the SleepyZone Character Studio plugin. Set SLEEPY_STUDIO_HOME or config.pluginDir.')
}

async function main() {
  const { options, positionals } = parseArgv(process.argv.slice(2))
  const command = positionals[0] || 'help'
  const subcommand = positionals[1] || ''
  if (options.help || command === 'help' || command === '--help') {
    printHelp()
    return
  }

  const configFile = expandHome(options.config || process.env.SCL_CONFIG || '~/.config/sleepy-character-studio/config.json')
  let fileConfig = {}
  try {
    fileConfig = JSON.parse(await fs.readFile(configFile, 'utf8'))
    if (!fileConfig || typeof fileConfig !== 'object' || Array.isArray(fileConfig)) fail('Config file must contain a JSON object: ' + configFile)
  } catch (error) {
    if (!error || error.code !== 'ENOENT') throw error
  }

  const pluginDir = await findPluginDir(options.plugin || process.env.SLEEPY_STUDIO_HOME || fileConfig.pluginDir)
  const settingsModule = await import(pathToFileURL(path.join(pluginDir, 'settings.js')).href)
  const core = await import(pathToFileURL(path.join(pluginDir, 'index.js')).href)
  const prompts = await import(pathToFileURL(path.join(pluginDir, 'prompts.js')).href)

  const pluginConfig = { ...fileConfig }
  delete pluginConfig.pluginDir
  delete pluginConfig.language
  settingsModule.configureSettings(pluginConfig)
  const settings = settingsModule.getSettings()
  const language = String(options.lang || fileConfig.language || process.env.SCL_LANG || 'zh').toLowerCase() === 'en' ? 'en' : 'zh'

  const loadStore = () => core.readLibrary()
  const saveStore = (store) => core.saveLibrary(store)

  function findCharacter(store, reference) {
    if (!reference) fail('Character id or name is required')
    const character = store.characters.find((item) => item.id === reference || item.profile?.name === reference)
    if (!character) fail('Character not found: ' + reference)
    return character
  }

  function characterSummary(character) {
    return {
      id: character.id,
      name: character.profile?.name || '',
      references: (character.referenceImageIds || []).length,
      card: character.card ? { imageId: character.card.imageId, template: character.card.template || 'classic', createdAt: character.card.createdAt } : null,
      updatedAt: character.updatedAt,
    }
  }

  async function imageUsed(store, imageId) {
    if (!imageId) return false
    if (store.characters.some((character) => character.card?.imageId === imageId || (character.referenceImageIds || []).includes(imageId) || character.referenceImageId === imageId)) return true
    if (store.renders.some((render) => render.imageId === imageId || render.referenceImageId === imageId)) return true
    return false
  }

  async function deleteImageIfUnused(store, imageId) {
    if (!imageId || await imageUsed(store, imageId)) return false
    let deleted = false
    for (const format of core.IMAGE_FORMATS) {
      try {
        await fs.unlink(core.imageFile(imageId, format.ext))
        deleted = true
      } catch (error) {
        if (error && error.code !== 'ENOENT') throw error
      }
    }
    return deleted
  }

  async function saveGeneratedImage(bytes, mime) {
    const imageId = uid('img')
    await core.writeAtomic(core.imageFile(imageId, extForMime(mime)), bytes)
    return imageId
  }

  async function deleteUnusedImages(store, imageIds) {
    const deleted = []
    for (const imageId of imageIds) {
      if (await deleteImageIfUnused(store, imageId)) deleted.push(imageId)
    }
    return deleted
  }

  async function addReferenceImages(character, imageIds, source, prompt = '') {
    const current = Array.isArray(character.referenceImageIds) ? [...character.referenceImageIds] : []
    for (const imageId of imageIds) {
      if (!current.includes(imageId)) current.push(imageId)
    }
    if (current.length > MAX_CHARACTER_REFERENCES) fail('A character can have at most ' + MAX_CHARACTER_REFERENCES + ' reference images')
    character.referenceImageIds = current
    character.referenceImageId = current[0] || null
    character.referenceSource = source
    if (prompt) character.referencePrompt = prompt
    character.updatedAt = now()
  }

  if (command === 'config') {
    console.log(JSON.stringify({
      pluginDir,
      configFile,
      language,
      settings,
    }, null, 2))
    return
  }

  if (command === 'characters') {
    const store = await loadStore()
    if (subcommand === 'list') {
      console.log(JSON.stringify({ characters: store.characters.map(characterSummary), total: store.characters.length }, null, 2))
      return
    }
    if (subcommand === 'get') {
      console.log(JSON.stringify({ character: findCharacter(store, positionals[2]) }, null, 2))
      return
    }
    if (subcommand === 'create') {
      const profile = parseJsonOption(options['profile-json'], '--profile-json')
      const character = {
        schemaVersion: 3,
        id: uid('char'),
        profile: core.normalizeProfile({ ...prompts.blankProfile(), ...profile }),
        notes: typeof options.notes === 'string' ? options.notes : '',
        referenceImageId: null,
        referenceImageIds: [],
        referenceSource: null,
        referencePrompt: '',
        card: null,
        createdAt: now(),
        updatedAt: now(),
      }
      store.characters.unshift(character)
      await saveStore(store)
      console.log(JSON.stringify({ character }, null, 2))
      return
    }
    if (subcommand === 'update') {
      const character = findCharacter(store, positionals[2])
      const patch = parseJsonOption(options['profile-json'], '--profile-json')
      if (Object.keys(patch).length) character.profile = core.normalizeProfile({ ...character.profile, ...patch })
      if (typeof options.notes === 'string') character.notes = options.notes
      if (typeof options['reference-prompt'] === 'string') character.referencePrompt = options['reference-prompt']
      character.updatedAt = now()
      await saveStore(store)
      console.log(JSON.stringify({ character }, null, 2))
      return
    }
    if (subcommand === 'delete') {
      const character = findCharacter(store, positionals[2])
      const images = [...(character.referenceImageIds || []), character.referenceImageId, character.card?.imageId].filter(Boolean)
      store.characters = store.characters.filter((item) => item.id !== character.id)
      await saveStore(store)
      const deletedImages = await deleteUnusedImages(store, [...new Set(images)])
      console.log(JSON.stringify({ deleted: character.id, deletedImages }, null, 2))
      return
    }
    fail('Unknown characters subcommand: ' + subcommand)
  }

  if (command === 'references') {
    const store = await loadStore()
    if (subcommand === 'add') {
      const character = findCharacter(store, positionals[2])
      const files = positionals.slice(3)
      if (!files.length) fail('Provide one or more image paths')
      if (!settings.allowLocalImagePaths) fail('Local image path import is disabled by allowLocalImagePaths')
      const imageIds = []
      for (const file of files) {
        if ((character.referenceImageIds || []).length + imageIds.length >= MAX_CHARACTER_REFERENCES) fail('A character can have at most ' + MAX_CHARACTER_REFERENCES + ' reference images')
        const result = await core.importReferenceImage(file)
        imageIds.push(result.imageId)
      }
      await addReferenceImages(character, imageIds, 'path')
      await saveStore(store)
      console.log(JSON.stringify({ character: characterSummary(character), added: imageIds }, null, 2))
      return
    }
    if (subcommand === 'add-url') {
      const character = findCharacter(store, positionals[2])
      const urls = positionals.slice(3)
      if (!urls.length) fail('Provide one or more image URLs')
      if (!settings.allowRemoteImageFetch) fail('Remote image fetching is disabled by allowRemoteImageFetch')
      const imageIds = []
      for (const url of urls) {
        if ((character.referenceImageIds || []).length + imageIds.length >= MAX_CHARACTER_REFERENCES) fail('A character can have at most ' + MAX_CHARACTER_REFERENCES + ' reference images')
        const image = await core.fetchRemoteImage(url)
        const imageId = uid('img')
        await core.writeAtomic(core.imageFile(imageId, image.format.ext), image.bytes)
        imageIds.push(imageId)
      }
      await addReferenceImages(character, imageIds, 'upload')
      await saveStore(store)
      console.log(JSON.stringify({ character: characterSummary(character), added: imageIds }, null, 2))
      return
    }
    if (subcommand === 'primary') {
      const character = findCharacter(store, positionals[2])
      const imageId = positionals[3]
      if (!imageId || !(character.referenceImageIds || []).includes(imageId)) fail('Reference image not found on this character')
      character.referenceImageIds = [imageId, ...character.referenceImageIds.filter((id) => id !== imageId)]
      character.referenceImageId = imageId
      character.updatedAt = now()
      await saveStore(store)
      console.log(JSON.stringify({ character: characterSummary(character), primary: imageId }, null, 2))
      return
    }
    if (subcommand === 'generate') {
      const character = findCharacter(store, positionals[2])
      const prompt = typeof options.prompt === 'string' ? options.prompt.trim() : ''
      if (!prompt) fail('Provide --prompt for reference image generation')
      if ((character.referenceImageIds || []).length >= MAX_CHARACTER_REFERENCES) fail('Reference image limit reached')
      const result = await core.generateReferenceImage(prompt, language)
      await addReferenceImages(character, [result.imageId], 'generated', prompt)
      await saveStore(store)
      console.log(JSON.stringify({ character: characterSummary(character), added: result.imageId }, null, 2))
      return
    }
    if (subcommand === 'remove') {
      const character = findCharacter(store, positionals[2])
      const removeIds = listValue(positionals.slice(3))
      if (!removeIds.length) fail('Provide one or more reference image ids')
      const images = (character.referenceImageIds || []).filter((id) => removeIds.includes(id))
      character.referenceImageIds = (character.referenceImageIds || []).filter((id) => !removeIds.includes(id))
      character.referenceImageId = character.referenceImageIds[0] || null
      if (!character.referenceImageIds.length) character.referenceSource = null
      character.updatedAt = now()
      await saveStore(store)
      const deletedImages = await deleteUnusedImages(store, images)
      console.log(JSON.stringify({ character: characterSummary(character), removed: images, deletedImages }, null, 2))
      return
    }
    if (subcommand === 'list') {
      const character = findCharacter(store, positionals[2] || '')
      console.log(JSON.stringify({ characterId: character.id, references: character.referenceImageIds || [], source: character.referenceSource }, null, 2))
      return
    }
    fail('Unknown references subcommand: ' + subcommand)
  }

  if (command === 'profile' && subcommand === 'complete') {
    const store = await loadStore()
    const character = findCharacter(store, positionals[2])
    const existingNames = store.characters.map((item) => item.profile?.name).filter(Boolean)
    const result = await core.completeProfile(character.profile, {
      referencePrompt: character.referencePrompt,
      referenceImageIds: character.referenceImageIds,
      existingNames,
      lang: language,
    })
    character.profile = core.normalizeProfile(result.profile)
    character.updatedAt = now()
    await saveStore(store)
    console.log(JSON.stringify({ character: characterSummary(character), profile: character.profile, filled: result.filled }, null, 2))
    return
  }

  if (command === 'cards' && subcommand === 'generate') {
    const store = await loadStore()
    const character = findCharacter(store, positionals[2])
    const references = character.referenceImageIds || []
    if (!references.length) fail('The character has no reference images')
    const template = CARD_TEMPLATE_KEYS.includes(options.template) ? options.template : 'classic'
    const prompt = prompts.buildCardPrompt(character.profile, character.notes, template, language)
    const image = await core.generateWithCodex(prompt, references)
    const imageId = await saveGeneratedImage(image.bytes, image.mime)
    const size = core.pngSize(image.bytes)
    const oldCard = character.card
    character.card = { imageId, prompt, template, width: size.width, height: size.height, createdAt: now() }
    character.updatedAt = now()
    await saveStore(store)
    if (oldCard && oldCard.imageId !== imageId) await deleteImageIfUnused(store, oldCard.imageId)
    console.log(JSON.stringify({ character: characterSummary(character), card: character.card, imageId }, null, 2))
    return
  }

  if (command === 'assets') {
    if (subcommand === 'list') {
      const indexes = await core.readAllAssetIndexes()
      const types = options.type ? [String(options.type)] : ASSET_TYPES
      const result = {}
      for (const type of types) {
        const items = indexes[type]?.items || []
        result[type] = items.map((item) => ({ id: item.id, name: item.name, image: item.image, source: item.source, updatedAt: item.updatedAt }))
      }
      console.log(JSON.stringify({ assets: result }, null, 2))
      return
    }
    if (subcommand === 'show') {
      const entry = await core.findAssetEntry(positionals[2], positionals[3])
      if (!entry) fail('Asset not found')
      console.log(JSON.stringify({ entry }, null, 2))
      return
    }
    if (subcommand === 'delete') {
      const entry = await core.deleteAssetEntry(positionals[2], positionals[3])
      console.log(JSON.stringify({ deleted: entry }, null, 2))
      return
    }
    if (subcommand === 'analyze') {
      if (!settings.allowLocalImagePaths) fail('Local image path import is disabled by allowLocalImagePaths')
      const files = positionals.slice(2)
      if (!files.length) fail('Provide one or more reference image paths')
      const sourceIds = []
      for (const file of files) {
        const target = expandHome(file)
        const stat = await fs.stat(target)
        if (!stat.isFile()) fail('Not a file: ' + file)
        if (stat.size > settings.maxUploadBytes) fail('Image exceeds maxUploadBytes: ' + file)
        const bytes = await fs.readFile(target)
        const format = core.sniffImage(bytes)
        if (!format) fail('Unsupported image format: ' + file)
        const sourceId = uid('ref')
        await core.saveAssetSource(sourceId, bytes, format)
        sourceIds.push(sourceId)
      }
      const analysis = await core.analyzeAssetReference(sourceIds, language)
      console.log(JSON.stringify({ sources: sourceIds, analysis }, null, 2))
      return
    }
    if (subcommand === 'analyze-url') {
      if (!settings.allowRemoteImageFetch) fail('Remote image fetching is disabled by allowRemoteImageFetch')
      const urls = positionals.slice(2)
      if (!urls.length) fail('Provide one or more image URLs')
      const sourceIds = []
      for (const url of urls) {
        const image = await core.fetchRemoteImage(url)
        const sourceId = uid('ref')
        await core.saveAssetSource(sourceId, image.bytes, image.format)
        sourceIds.push(sourceId)
      }
      const analysis = await core.analyzeAssetReference(sourceIds, language)
      console.log(JSON.stringify({ sources: sourceIds, analysis }, null, 2))
      return
    }
    if (subcommand === 'generate') {
      const type = positionals[2]
      if (!ASSET_TYPES.includes(type)) fail('Asset type must be one of: ' + ASSET_TYPES.join(', '))
      const sources = listValue(options.sources)
      if (!sources.length) fail('Provide --sources with ids from assets analyze')
      const analysisFile = options.analysis
      if (!analysisFile || analysisFile === true) fail('Provide --analysis <file> from assets analyze output')
      const data = await readJsonFile(analysisFile, 'analysis file')
      const analysis = data.analysis || data
      const asset = analysis[type]
      if (!asset) fail('Analysis has no ' + type + ' entry')
      const entry = await core.generateAssetEntry(type, sources, asset, typeof options.url === 'string' ? options.url : '', language)
      console.log(JSON.stringify({ entry }, null, 2))
      return
    }
    if (subcommand === 'remove-sources') {
      const ids = listValue(positionals.slice(2))
      if (!ids.length) fail('Provide one or more source ids')
      const removed = []
      for (const id of ids) {
        let found = false
        for (const format of core.IMAGE_FORMATS) {
          try {
            await fs.unlink(core.assetSourceFile(id, format.ext))
            found = true
          } catch (error) {
            if (error && error.code !== 'ENOENT') throw error
          }
        }
        if (found) removed.push(id)
      }
      console.log(JSON.stringify({ removed }, null, 2))
      return
    }
    fail('Unknown assets subcommand: ' + subcommand)
  }

  if (command === 'renders') {
    const store = await loadStore()
    if (subcommand === 'list') {
      console.log(JSON.stringify({ renders: store.renders.map((render) => ({ id: render.id, imageId: render.imageId, characterId: render.characterId, characterName: render.characterName, createdAt: render.createdAt })) }, null, 2))
      return
    }
    if (subcommand === 'delete') {
      const render = store.renders.find((item) => item.id === positionals[2])
      if (!render) fail('Render not found')
      store.renders = store.renders.filter((item) => item.id !== render.id)
      await saveStore(store)
      const deletedImages = await deleteUnusedImages(store, [render.imageId, render.referenceImageId])
      console.log(JSON.stringify({ deleted: render.id, deletedImages }, null, 2))
      return
    }
    if (subcommand === 'generate') {
      const characterReference = options.image ? null : positionals[2]
      let character = null
      if (characterReference) character = findCharacter(store, characterReference)
      if (!settings.allowLocalImagePaths && options.image) fail('Local image path import is disabled by allowLocalImagePaths')

      const selected = {}
      const assetRefs = []
      if (typeof options.assets === 'string' && options.assets.trim()) {
        for (const pair of options.assets.split(',').map((item) => item.trim()).filter(Boolean)) {
          const [type, id] = pair.split('=')
          if (!ASSET_TYPES.includes(type) || !id) fail('Asset selection must look like hair=<id>,outfit=<id>')
          if (!selected[type]) {
            selected[type] = id
            assetRefs.push({ type, id })
          }
        }
      }
      const assets = {}
      for (const type of ASSET_TYPES) {
        if (!selected[type]) continue
        const entry = await core.findAssetEntry(type, selected[type])
        if (!entry) fail('Asset not found: ' + type + '/' + selected[type])
        assets[type] = entry
      }

      let referenceImageId = null
      let sourceType = 'none'
      let characterName = ''
      if (character) {
        referenceImageId = character.card?.imageId || character.referenceImageId || null
        sourceType = 'character'
        characterName = character.profile?.name || ''
      } else if (options.image) {
        const imported = await core.importReferenceImage(String(options.image))
        referenceImageId = imported.imageId
        sourceType = 'upload'
      }
      const referenceFile = referenceImageId ? await core.existingImageFile(referenceImageId) : null
      if (referenceImageId && !referenceFile) fail('Reference image file not found: ' + referenceImageId)

      const assetFiles = await core.resolveRenderAssetRefs(assetRefs)
      const prompt = prompts.buildRenderPrompt({
        hasReference: Boolean(referenceFile),
        hasAssetReferences: assetFiles.length > 0,
        character: character?.profile || null,
        assets,
        notes: typeof options.notes === 'string' ? options.notes : '',
        lang: language,
      })
      const instruction = prompts.buildRenderCodexInstruction(prompt, {
        hasReference: Boolean(referenceFile),
        assetTypes: assetFiles.map((item) => item.type),
      })
      const references = referenceFile ? [referenceFile, ...assetFiles] : assetFiles
      const image = await core.generateImageBytes(instruction, references)
      const imageId = await saveGeneratedImage(image.bytes, image.mime)
      const size = core.pngSize(image.bytes)
      const render = {
        id: uid('render'),
        imageId,
        prompt,
        characterId: character?.id || null,
        characterName,
        sourceType,
        referenceImageId,
        assetIds: assetRefs.map((item) => item.id),
        assetLabels: assetRefs.map((item) => assets[item.type]?.name || item.id),
        notes: typeof options.notes === 'string' ? options.notes : '',
        width: size.width,
        height: size.height,
        createdAt: now(),
      }
      store.renders.unshift(render)
      await saveStore(store)
      console.log(JSON.stringify({ render, imageId }, null, 2))
      return
    }
    fail('Unknown renders subcommand: ' + subcommand)
  }

  fail('Unknown command: ' + command)
}

function printHelp() {
  console.log(`SleepyZone Character Studio skill CLI

Usage:
  node scripts/studio.mjs <command> [options]

Global options:
  --config <file>      JSON config (default ~/.config/sleepy-character-studio/config.json)
  --plugin <dir>       Plugin checkout/package directory (or SLEEPY_STUDIO_HOME)
  --lang zh|en         Prompt and generated-content language (default zh)
  --pretty             Pretty JSON output

Commands:
  config
  characters list | get <id|name> | create | update <id> | delete <id>
  references list <id> | add <id> <file...> | add-url <id> <url...> | primary <id> <imageId> | generate <id> --prompt <text> | remove <id> <imageId...>
  profile complete <id>
  cards generate <id> [--template classic|studio|lineup]
  assets list [--type hair|outfit|shoe|pose] | show <type> <id> | delete <type> <id>
  assets analyze <file...> | analyze-url <url...>   (returns source ids + analysis; keeps sources)
  assets generate <type> --sources id,id --analysis <file> [--url <url>]
  assets remove-sources <id...>
  renders list | delete <id>
  renders generate <characterId> [--assets hair=id,outfit=id,...] [--notes text]
  renders generate --image <path> [--assets ...] [--notes text]
  renders generate [--assets ...] [--notes text]   (text-only if no reference/assets)

All commands print JSON. See references/commands.md for workflows and config fields.`)
}

main().catch((error) => {
  const payload = { error: { message: error?.message || String(error) } }
  if (typeof error?.output === 'string') payload.error.detail = error.output.slice(-1200)
  process.stderr.write(JSON.stringify(payload, null, 2) + '\n')
  process.exitCode = 1
})
