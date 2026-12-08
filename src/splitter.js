import path from 'node:path'
import { readFile, rm } from 'node:fs/promises'
import {
  ROOT_DIR,
  PROTOCOLS,
  getProtocol,
  profileHeader,
  encodeBase64,
  writeText,
} from './utils.js'

const INPUT_FILE = path.join(ROOT_DIR, 'All', 'All_Configs_Sub.txt')
const OUTPUT_DIR = path.join(ROOT_DIR, 'Splitted-By_Protocol')

const FILE_NAMES = {
  'vmess://': 'vmess.txt',
  'vless://': 'vless.txt',
  'trojan://': 'trojan.txt',
  'ss://': 'ss.txt',
  'ssr://': 'ssr.txt',
  'hy2://': 'hy2.txt',
  'tuic://': 'tuic.txt',
  'warp://': 'warp.txt',
}

async function main() {
  let input
  try {
    input = await readFile(INPUT_FILE, 'utf8')
  } catch (error) {
    throw new Error(`Cannot read ${INPUT_FILE}: ${error.message}`)
  }

  await rm(OUTPUT_DIR, { recursive: true, force: true })

  const grouped = Object.fromEntries(PROTOCOLS.map((protocol) => [protocol, []]))
  for (const rawLine of input.split(/\r?\n/)) {
    const line = rawLine.trim()
    const protocol = getProtocol(line)
    if (protocol) grouped[protocol].push(line)
  }

  for (const protocol of PROTOCOLS) {
    const fileName = FILE_NAMES[protocol]
    const protocolName = protocol.replace('://', '').toUpperCase()
    const title = `🔥 Ariyan V2Ray | ${protocolName} 🚀`
    const configs = grouped[protocol]
    const content = profileHeader(title) + (configs.length ? `${configs.join('\n')}\n` : '')

    await writeText(path.join(OUTPUT_DIR, fileName), content)
    await writeText(
      path.join(OUTPUT_DIR, 'Base64', fileName.replace('.txt', '_base64.txt')),
      encodeBase64(content),
    )
    console.log(`${fileName}: ${configs.length} configurations`)
  }

  console.log(`Protocol subscriptions written to ${OUTPUT_DIR}`)
}

main().catch((error) => {
  console.error(`Protocol splitting failed: ${error.message}`)
  process.exitCode = 1
})
