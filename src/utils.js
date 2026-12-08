import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export const ROOT_DIR = process.cwd();
export const REQUEST_TIMEOUT_MS = 15_000;

export const PROTOCOLS = [
  "vmess://",
  "vless://",
  "trojan://",
  "ss://",
  "ssr://",
  "hy2://",
  "tuic://",
  "warp://",
];

export const FIXED_HEADER = `#profile-title: base64:8J+GkyBHaXRodWIgfCBCYXJyeS1mYXIg8J+ltw==
#profile-update-interval: 1
#subscription-userinfo: upload=29; download=12; total=10737418240000000; expire=2546249531
#support-url: https://github.com/barry-far/V2ray-config
#profile-web-page-url: https://github.com/barry-far/V2ray-config
`;

export async function fetchText(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: {
      "user-agent": "github-v2ray-configs/1.0",
      "accept": "*/*",
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText}`);
  }

  return await response.text();
}

export async function fetchBytes(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: {
      "user-agent": "github-v2ray-configs/1.0",
      "accept": "*/*",
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText}`);
  }

  return Buffer.from(await response.arrayBuffer());
}

export function decodeBase64(input) {
  const compact = Buffer.from(input).toString("ascii").replace(/\s+/g, "");
  const bytes = Buffer.from(compact, "base64");

  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder("iso-8859-1").decode(bytes);
  }
}

export function encodeBase64(text) {
  return Buffer.from(text, "utf8").toString("base64");
}

export function isConfigLine(line) {
  const normalized = line.trim().toLowerCase();
  return PROTOCOLS.some((protocol) => normalized.startsWith(protocol));
}

export function getProtocol(line) {
  const normalized = line.trim().toLowerCase();
  return PROTOCOLS.find((protocol) => normalized.startsWith(protocol)) ?? null;
}

export async function ensureDir(directory) {
  await mkdir(directory, { recursive: true });
}

export async function writeText(filePath, content) {
  await ensureDir(path.dirname(filePath));
  await writeFile(filePath, content, "utf8");
}

export function profileHeader(title = "🆓 Git:barry-far | Sub 🔥") {
  const encodedTitle = encodeBase64(title);
  return `#profile-title: base64:${encodedTitle}
#profile-update-interval: 1
#subscription-userinfo: upload=29; download=12; total=10737418240000000; expire=2546249531
#support-url: https://github.com/barry-far/V2ray-config
#profile-web-page-url: https://github.com/barry-far/V2ray-config
`;
}
