# GitHub V2Ray Configs

Automatically aggregates public proxy subscription sources, combines and deduplicates supported configuration links, and publishes subscription files in several formats.

The GitHub Actions workflow updates the generated files **once per hour** and commits changes only when the generated output differs from the previous version.

> **Disclaimer:** This repository collects configurations from third-party public sources. Their availability, security, privacy practices, and reliability are not verified. Use them at your own discretion. No proxy connectivity or speed testing is performed.

## Features

- Fetches 12 public subscription sources.
- Decodes Base64-encoded subscription sources.
- Reads direct-text sources.
- Collects VMess, VLESS, Trojan, Shadowsocks, ShadowsocksR, Hysteria 2, TUIC, and WARP links.
- Removes duplicate configuration lines in the combined subscription.
- Generates a combined plain-text subscription and a Base64-encoded copy.
- Splits the collected proxy links into files containing up to 500 configurations each.
- Generates protocol-specific subscriptions.
- Runs hourly through GitHub Actions.
- Supports manual runs through **Actions → Update V2Ray subscriptions → Run workflow**.

## Subscription links

Replace `main` in these URLs if you use a different default branch.

### Combined subscriptions

| Format | Subscription URL |
|---|---|
| Plain text | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/All_Configs_Sub.txt |
| Base64 | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/All_Configs_base64_Sub.txt |

### Protocol-specific subscriptions

| Protocol | Subscription URL |
|---|---|
| VMess | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/vmess.txt |
| VLESS | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/vless.txt |
| Trojan | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/trojan.txt |
| Shadowsocks | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/ss.txt |
| ShadowsocksR | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/ssr.txt |
| Hysteria 2 | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/hy2.txt |
| TUIC | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/tuic.txt |
| WARP | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/warp.txt |

### Split subscriptions

The aggregator creates `Sub1.txt`, `Sub2.txt`, and so on. Each file contains up to 500 proxy configuration lines.

Example:

- Plain text: `https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Sub1.txt`
- Base64: `https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Base64/Sub1_base64.txt`

The number of split files depends on how many unique configurations are collected. Only links to files that currently exist will work.

## How to use

1. Copy the subscription URL for the format or protocol you want.
2. Open your proxy client.
3. Find its subscription management section (often called **Subscriptions**, **Profiles**, or **Remote configuration**).
4. Add a subscription and paste the URL.
5. Save and update/refresh the subscription.
6. Select a configuration from the imported list.

Client menus and supported formats vary. Use a protocol-specific URL when you want to import only that protocol. Use the Base64 URL if your client expects a Base64-encoded subscription.

A protocol-specific feed is not a conversion to another format: it contains links for that protocol. For example, the VLESS feed contains VLESS links, not Clash YAML or sing-box JSON.

## Automatic updates

The workflow is located at `.github/workflows/update-configs.yml`.

- **Schedule:** hourly, at minute 00 (UTC).
- **Manual run:** available from the repository's Actions tab.
- **Commit identity:** `AriyanMLZM <ryanmolazem@gmail.com>`.
- **Push authentication:** GitHub Actions' built-in `GITHUB_TOKEN`; no personal access token or repository secret is required.
- **Permissions:** `contents: write`, so the workflow can commit generated files.
- **No-change runs:** no commit is created if generated files are unchanged.

GitHub scheduled workflows can be delayed during periods of high load. They are not guaranteed to start at the exact minute. GitHub may also disable scheduled workflows in public repositories after 60 days without repository activity.

## Run locally

Requirements: Node.js 22 or later.

```bash
npm run build
```

The command runs the aggregator first and then the protocol splitter. It uses Node.js built-in modules and does not require installing npm dependencies.

Run it from the repository root.

## Generated files

```text
.
├── All_Configs_Sub.txt
├── All_Configs_base64_Sub.txt
├── Sub1.txt
├── Sub2.txt
├── Base64/
│   ├── Sub1_base64.txt
│   └── Sub2_base64.txt
└── Splitted-By-Protocol/
    ├── vmess.txt
    ├── vless.txt
    ├── trojan.txt
    ├── ss.txt
    ├── ssr.txt
    ├── hy2.txt
    ├── tuic.txt
    └── warp.txt
```

The number of `SubN.txt` and corresponding Base64 split files varies with the number of collected configurations.

## Notes and limitations

- Configurations are aggregated from public third-party sources. Source availability and content can change.
- A source that fails to download is skipped. If all sources fail, or no supported configurations are found, the build stops rather than replacing the existing generated subscriptions with empty output.
- Duplicate configuration lines are removed from the combined output. Protocol-specific files are derived from that combined output.
- Each split file contains at most 500 proxy configuration lines; its profile metadata is additional.
- No proxy is tested for connectivity, latency, or safety.
- Base64 is an encoding format, not encryption. Anyone with access to a Base64 subscription can decode it.
- Public repository contents and subscription URLs are accessible to everyone. Do not add private credentials or personal tokens to generated files.

## Sources

The aggregator currently reads the following public sources:

- [MahsaFreeConfig app subscription](https://github.com/mahsanet/MahsaFreeConfig)
- [MahsaFreeConfig MTN subscriptions](https://github.com/mahsanet/MahsaFreeConfig)
- [Surfboard TGParse](https://github.com/Surfboardv2ray/TGParse)
- [PSG](https://github.com/itsyebekhe/PSG)
- [v2rayExtractor](https://github.com/arshiacomplus/v2rayExtractor)
- [Rayan-Config](https://github.com/Rayan-Config/C-Sub)
- [ShadowsocksAggregator](https://github.com/mahdibland/ShadowsocksAggregator)
- [Everyday-VPN](https://github.com/Everyday-VPN/Everyday-VPN)
- [MahsaNetConfigTopic](https://github.com/MahsaNetConfigTopic/config)

## License

No license is granted to third-party configuration sources by this repository. Check the licenses and terms of the upstream projects before reusing their code or content.
