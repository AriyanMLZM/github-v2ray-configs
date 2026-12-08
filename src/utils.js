import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

export const ROOT_DIR = process.cwd()
export const REQUEST_TIMEOUT_MS = 15_000

export const PROTOCOLS = [
  'vmess://',
  'vless://',
  'trojan://',
  'ss://',
  'ssr://',
  'hy2://',
  'tuic://',
  'warp://',
]

export function profileHeader(title = '🔥 Ariyan V2Ray 🚀') {
  const encodedTitle = Buffer.from(title, 'utf8').toString('base64')

  return `#profile-title: base64:${encodedTitle}
#profile-update-interval: 1
#support-url: https://github.com/AriyanMLZM/github-v2ray-configs/issues
#profile-web-page-url: https://github.com/AriyanMLZM/github-v2ray-configs

`
}

export const FIXED_HEADER = profileHeader()

export async function fetchText(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: {
      'user-agent': 'github-v2ray-configs/1.0',
      accept: '*/*',
    },
  })

  if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`)
  return await response.text()
}

export async function fetchBytes(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: {
      'user-agent': 'github-v2ray-configs/1.0',
      accept: '*/*',
    },
  })

  if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`)
  return Buffer.from(await response.arrayBuffer())
}

export function decodeBase64(input) {
  const compact = Buffer.from(input).toString('ascii').replace(/\s+/g, '')
  const bytes = Buffer.from(compact, 'base64')

  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch {
    return new TextDecoder('iso-8859-1').decode(bytes)
  }
}

export function encodeBase64(text) {
  return Buffer.from(text, 'utf8').toString('base64')
}

export function isConfigLine(line) {
  const normalized = line.trim().toLowerCase()
  return PROTOCOLS.some((protocol) => normalized.startsWith(protocol))
}

export function getProtocol(line) {
  const normalized = line.trim().toLowerCase()
  return PROTOCOLS.find((protocol) => normalized.startsWith(protocol)) ?? null
}

export async function ensureDir(directory) {
  await mkdir(directory, { recursive: true })
}

export async function writeText(filePath, content) {
  await ensureDir(path.dirname(filePath))
  await writeFile(filePath, content, 'utf8')
}
