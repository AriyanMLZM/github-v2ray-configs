import { readdir, unlink } from "node:fs/promises";
import path from "node:path";
import {
  ROOT_DIR,
  FIXED_HEADER,
  fetchBytes,
  fetchText,
  decodeBase64,
  encodeBase64,
  isConfigLine,
  writeText,
  ensureDir,
} from "./utils.js";

const BASE64_SOURCES = [
  "https://raw.githubusercontent.com/mahsanet/MahsaFreeConfig/refs/heads/main/app/sub.txt",
  "https://raw.githubusercontent.com/mahsanet/MahsaFreeConfig/refs/heads/main/mtn/sub_1.txt",
  "https://raw.githubusercontent.com/mahsanet/MahsaFreeConfig/refs/heads/main/mtn/sub_2.txt",
  "https://raw.githubusercontent.com/mahsanet/MahsaFreeConfig/refs/heads/main/mtn/sub_3.txt",
  "https://raw.githubusercontent.com/mahsanet/MahsaFreeConfig/refs/heads/main/mtn/sub_4.txt",
  "https://raw.githubusercontent.com/Surfboardv2ray/TGParse/main/splitted/mixed",
];

const DIRECT_TEXT_SOURCES = [
  "https://raw.githubusercontent.com/itsyebekhe/PSG/main/lite/subscriptions/xray/normal/mix",
  "https://raw.githubusercontent.com/arshiacomplus/v2rayExtractor/refs/heads/main/mix/sub.html",
  "https://raw.githubusercontent.com/Rayan-Config/C-Sub/refs/heads/main/configs/proxy.txt",
  "https://raw.githubusercontent.com/mahdibland/ShadowsocksAggregator/master/Eternity.txt",
  "https://raw.githubusercontent.com/Everyday-VPN/Everyday-VPN/main/subscription/main.txt",
  "https://raw.githubusercontent.com/MahsaNetConfigTopic/config/refs/heads/main/xray_final.txt",
];

const OUTPUT_FILE = path.join(ROOT_DIR, "All_Configs_Sub.txt");
const BASE64_OUTPUT_FILE = path.join(ROOT_DIR, "All_Configs_base64_Sub.txt");
const BASE64_DIR = path.join(ROOT_DIR, "Base64");
const MAX_CONFIGS_PER_SPLIT = 500;

async function downloadBase64Sources(urls) {
  const results = [];

  for (const url of urls) {
    try {
      const bytes = await fetchBytes(url);
      results.push(decodeBase64(bytes));
      console.log(`  ✓ Base64 source: ${url}`);
    } catch (error) {
      console.warn(`  ! Skipped Base64 source ${url}: ${error.message}`);
    }
  }

  return results;
}

async function downloadDirectSources(urls) {
  const results = [];

  for (const url of urls) {
    try {
      results.push(await fetchText(url));
      console.log(`  ✓ Direct source: ${url}`);
    } catch (error) {
      console.warn(`  ! Skipped direct source ${url}: ${error.message}`);
    }
  }

  return results;
}

function mergeAndFilter(contents) {
  const outputLines = [];
  const seenConfigs = new Set();

  for (const content of contents) {
    if (!content || !content.trim()) continue;

    for (const rawLine of content.trim().split(/\r?\n/)) {
      const line = rawLine.trim();

      if (!line || line.startsWith("#")) {
        // Preserve source comments and blank lines, as the original script did.
        outputLines.push(line);
      } else if (isConfigLine(line)) {
        if (!seenConfigs.has(line)) {
          seenConfigs.add(line);
          outputLines.push(line);
        }
      }
    }
  }

  return outputLines;
}

async function removeOldSplitFiles() {
  await ensureDir(BASE64_DIR);

  for (const name of await readdir(ROOT_DIR)) {
    if (/^Sub\d+\.txt$/.test(name)) {
      await unlink(path.join(ROOT_DIR, name));
    }
  }

  for (const name of await readdir(BASE64_DIR)) {
    if (/^Sub\d+_base64\.txt$/.test(name)) {
      await unlink(path.join(BASE64_DIR, name));
    }
  }
}

async function createSplitFiles(configLines) {
  await removeOldSplitFiles();

  const chunks = [];
  for (let i = 0; i < configLines.length; i += MAX_CONFIGS_PER_SPLIT) {
    chunks.push(configLines.slice(i, i + MAX_CONFIGS_PER_SPLIT));
  }

  console.log(`Creating ${chunks.length} split subscription(s), up to ${MAX_CONFIGS_PER_SPLIT} configs each.`);

  for (let index = 0; index < chunks.length; index += 1) {
    const number = index + 1;
    const title = `🆓 Git:barry-far | Sub${number} 🔥`;
    const content = profileHeader(title) + chunks[index].join("\n") + "\n";

    const plainPath = path.join(ROOT_DIR, `Sub${number}.txt`);
    const base64Path = path.join(BASE64_DIR, `Sub${number}_base64.txt`);

    await writeText(plainPath, content);
    await writeText(base64Path, encodeBase64(content));

    console.log(`  ✓ Sub${number}.txt (${chunks[index].length} configurations)`);
    console.log(`  ✓ Base64/Sub${number}_base64.txt`);
  }
}

async function main() {
  console.log("Fetching Base64 subscriptions...");
  const decodedSources = await downloadBase64Sources(BASE64_SOURCES);

  console.log("\nFetching direct-text subscriptions...");
  const directSources = await downloadDirectSources(DIRECT_TEXT_SOURCES);

  const successfulSources = decodedSources.length + directSources.length;
  if (successfulSources === 0) {
    throw new Error("All subscription sources failed. Existing output files were left untouched.");
  }

  console.log("\nCombining, filtering and deduplicating...");
  const mergedLines = mergeAndFilter([...decodedSources, ...directSources]);
  const configLines = mergedLines.filter(isConfigLine);

  if (configLines.length === 0) {
    throw new Error("No supported proxy configurations were found. Existing output files were left untouched.");
  }

  const mainContent = FIXED_HEADER + mergedLines.join("\n") + "\n";
  await writeText(OUTPUT_FILE, mainContent);
  await writeText(BASE64_OUTPUT_FILE, encodeBase64(mainContent));

  await createSplitFiles(configLines);

  console.log("\nAggregation completed.");
  console.log(`Successful sources: ${successfulSources}/${BASE64_SOURCES.length + DIRECT_TEXT_SOURCES.length}`);
  console.log(`Unique configurations: ${configLines.length}`);
  console.log("Created: All_Configs_Sub.txt");
  console.log("Created: All_Configs_base64_Sub.txt");
}

main().catch((error) => {
  console.error(`\nAggregation failed: ${error.message}`);
  process.exitCode = 1;
});
