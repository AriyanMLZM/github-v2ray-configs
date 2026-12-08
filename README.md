# GitHub V2Ray Configs

Automatically aggregates public free proxy subscription sources, combines and deduplicates supported configuration links, and publishes subscription files in several formats.

## Subscription links

### Split subscriptions

The aggregator creates `Sub1.txt`, `Sub2.txt`, and so on. Each file contains up to 500 proxy configuration lines.

Example:

- Plain text: `https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Sub1.txt`
- Base64: `https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Base64/Sub1_base64.txt`

### Protocol-specific subscriptions

| Protocol     | Subscription URL                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------ |
| VMess        | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/vmess.txt  |
| VLESS        | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/vless.txt  |
| Trojan       | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/trojan.txt |
| Shadowsocks  | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/ss.txt     |
| ShadowsocksR | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/ssr.txt    |
| Hysteria 2   | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/hy2.txt    |
| TUIC         | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/tuic.txt   |
| WARP         | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By-Protocol/warp.txt   |

### Combined subscriptions

| Format     | Subscription URL                                                                                  |
| ---------- | ------------------------------------------------------------------------------------------------- |
| Plain text | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/All_Configs_Sub.txt        |
| Base64     | https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/All_Configs_base64_Sub.txt |

## How to use

1. Copy the subscription URL for the format or protocol you want.
2. Open your proxy client.
3. Find its subscription management section (often called **Subscriptions**, **Profiles**, or **Remote configuration**).
4. Add a subscription and paste the URL.
5. Save and update/refresh the subscription.
6. Select a configuration from the imported list.

Client menus and supported formats vary. Use a protocol-specific URL when you want to import only that protocol. Use the Base64 URL if your client expects a Base64-encoded subscription.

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
