import { createHash } from 'node:crypto'
import { readdir, rm, unlink } from 'node:fs/promises'
import path from 'node:path'
import {
  ROOT_DIR,
  FIXED_HEADER,
  fetchBytes,
  fetchText,
  decodeBase64,
  encodeBase64,
  isConfigLine,
  profileHeader,
  writeText,
} from './utils.js'

const BASE64_SOURCES = [
  'https://raw.githubusercontent.com/mahsanet/MahsaFreeConfig/refs/heads/main/app/sub.txt',
  'https://raw.githubusercontent.com/mahsanet/MahsaFreeConfig/refs/heads/main/mtn/sub_1.txt',
  'https://raw.githubusercontent.com/mahsanet/MahsaFreeConfig/refs/heads/main/mtn/sub_2.txt',
  'https://raw.githubusercontent.com/mahsanet/MahsaFreeConfig/refs/heads/main/mtn/sub_3.txt',
  'https://raw.githubusercontent.com/mahsanet/MahsaFreeConfig/refs/heads/main/mtn/sub_4.txt',
  'https://raw.githubusercontent.com/Surfboardv2ray/TGParse/main/splitted/mixed',
]

const DIRECT_TEXT_SOURCES = [
  'https://raw.githubusercontent.com/itsyebekhe/PSG/main/lite/subscriptions/xray/normal/mix',
  'https://raw.githubusercontent.com/arshiacomplus/v2rayExtractor/refs/heads/main/mix/sub.html',
  'https://raw.githubusercontent.com/Rayan-Config/C-Sub/refs/heads/main/configs/proxy.txt',
  'https://raw.githubusercontent.com/mahdibland/ShadowsocksAggregator/master/Eternity.txt',
  'https://raw.githubusercontent.com/Everyday-VPN/Everyday-VPN/main/subscription/main.txt',
  'https://raw.githubusercontent.com/MahsaNetConfigTopic/config/refs/heads/main/xray_final.txt',
]

const ALL_DIR = path.join(ROOT_DIR, 'All')
const SPLITTED_DIR = path.join(ROOT_DIR, 'Splitted')
const SPLIT_SIZES = [500, 80]

async function downloadBase64Sources(urls) {
  const results = []
  for (const url of urls) {
    try {
      const bytes = await fetchBytes(url)
      results.push(decodeBase64(bytes))
      console.log(`  ✓ Base64 source: ${url}`)
    } catch (error) {
      console.warn(`  ! Skipped Base64 source ${url}: ${error.message}`)
    }
  }
  return results
}

async function downloadDirectSources(urls) {
  const results = []
  for (const url of urls) {
    try {
      results.push(await fetchText(url))
      console.log(`  ✓ Direct source: ${url}`)
    } catch (error) {
      console.warn(`  ! Skipped direct source ${url}: ${error.message}`)
    }
  }
  return results
}

function mergeAndFilter(contents) {
  const outputLines = []
  const seenConfigs = new Set()

  for (const content of contents) {
    if (!content || !content.trim()) continue

    for (const rawLine of content.trim().split(/\r?\n/)) {
      const line = rawLine.trim()
      if (!line) continue

      if (line.startsWith('#')) {
        outputLines.push(line)
      } else if (isConfigLine(line) && !seenConfigs.has(line)) {
        seenConfigs.add(line)
        outputLines.push(line)
      }
    }
  }

  return outputLines
}

// Stable pseudo-shuffle: identical input sets always produce identical ordering.
function deterministicShuffle(lines) {
  return [...lines].sort((a, b) => {
    const hashA = createHash('sha256').update(a).digest('hex')
    const hashB = createHash('sha256').update(b).digest('hex')
    return hashA.localeCompare(hashB) || a.localeCompare(b)
  })
}

async function removeLegacyOutputs() {
  const legacyFiles = [
    'All_Configs_Sub.txt',
    'All_Configs_base64_Sub.txt',
  ]

  for (const file of legacyFiles) {
    await rm(path.join(ROOT_DIR, file), { force: true })
  }

  for (const name of await readdir(ROOT_DIR)) {
    if (/^Sub\d+\.txt$/.test(name)) {
      await unlink(path.join(ROOT_DIR, name))
    }
  }

  await Promise.all([
    rm(path.join(ROOT_DIR, 'Base64'), { recursive: true, force: true }),
    rm(path.join(ROOT_DIR, 'Splitted-By-Protocol'), { recursive: true, force: true }),
    rm(ALL_DIR, { recursive: true, force: true }),
    rm(SPLITTED_DIR, { recursive: true, force: true }),
  ])
}

async function createSplitFiles(configLines, size) {
  const outputDir = path.join(SPLITTED_DIR, String(size))
  const base64Dir = path.join(outputDir, 'Base64')
  const chunks = []

  for (let i = 0; i < configLines.length; i += size) {
    chunks.push(configLines.slice(i, i + size))
  }

  for (let index = 0; index < chunks.length; index += 1) {
    const number = index + 1
    const title = `🔥 Ariyan V2Ray | ${size} | Sub${number} 🚀`
    const content = profileHeader(title) + `${chunks[index].join('\n')}\n`
    const plainPath = path.join(outputDir, `Sub${number}.txt`)
    const base64Path = path.join(base64Dir, `Sub${number}_base64.txt`)

    await writeText(plainPath, content)
    await writeText(base64Path, encodeBase64(content))
  }

  console.log(`  ✓ Splitted/${size}: ${chunks.length} file(s), ${configLines.length} configs`)
}

async function main() {
  console.log('Fetching Base64 subscriptions...')
  const decodedSources = await downloadBase64Sources(BASE64_SOURCES)

  console.log('\nFetching direct-text subscriptions...')
  const directSources = await downloadDirectSources(DIRECT_TEXT_SOURCES)

  const successfulSources = decodedSources.length + directSources.length
  if (successfulSources === 0) {
    throw new Error('All subscription sources failed. Existing output files were left untouched.')
  }

  console.log('\nCombining, filtering and deduplicating...')
  const mergedLines = mergeAndFilter([...decodedSources, ...directSources])
  const configLines = mergedLines.filter(isConfigLine)

  if (configLines.length === 0) {
    throw new Error('No supported proxy configurations were found. Existing output files were left untouched.')
  }

  // Keep the combined feed in source order; shuffle only the smaller split feeds.
  const allContent = `${FIXED_HEADER}${mergedLines.join('\n')}\n`
  const shuffledConfigs = deterministicShuffle(configLines)

  await removeLegacyOutputs()

  await writeText(path.join(ALL_DIR, 'All_Configs_Sub.txt'), allContent)
  await writeText(
    path.join(ALL_DIR, 'Base64', 'All_Configs_base64_Sub.txt'),
    encodeBase64(allContent),
  )

  console.log(`\nCreating split subscriptions from ${shuffledConfigs.length} unique configs...`)
  for (const size of SPLIT_SIZES) {
    await createSplitFiles(shuffledConfigs, size)
  }

  console.log('\nAggregation completed.')
  console.log(`Successful sources: ${successfulSources}/${BASE64_SOURCES.length + DIRECT_TEXT_SOURCES.length}`)
  console.log(`Unique configurations: ${configLines.length}`)
  console.log('Created: All/ and Splitted/500, Splitted/80')
}

main().catch((error) => {
  console.error(`\nAggregation failed: ${error.message}`)
  process.exitCode = 1
})
