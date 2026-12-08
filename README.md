# GitHub V2Ray Configs

Automatically aggregates public free proxy subscription sources, combines and deduplicates supported configuration links, and publishes subscription files in multiple formats and sizes.

The repository supports VMess, VLESS, Trojan, Shadowsocks, ShadowsocksR, Hysteria 2, TUIC, and WARP configurations. Subscriptions are automatically updated hourly using GitHub Actions.

## Subscription Links

### Combined Subscriptions

Contains all collected supported configurations in a single subscription file.

| Format     | Subscription URL                                                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Plain text | [All configurations](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/All/All_Configs_Sub.txt)                        |
| Base64     | [All configurations (Base64)](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/All/Base64/All_Configs_base64_Sub.txt) |

### Split Subscriptions

Configurations are shuffled and divided into smaller subscription files. Each file contains up to the specified number of configurations.

| Size               | Plain Text                                                                                               | Base64                                                                                                                        |
| ------------------ | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 80 configurations  | [Sub1.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted/80/Sub1.txt)  | [Sub1_base64.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted/80/Base64/Sub1_base64.txt)  |
| 80 configurations  | [Sub2.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted/80/Sub2.txt)  | [Sub2_base64.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted/80/Base64/Sub2_base64.txt)  |
| 80 configurations  | [Sub3.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted/80/Sub3.txt)  | [Sub3_base64.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted/80/Base64/Sub3_base64.txt)  |
| 500 configurations | [Sub1.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted/500/Sub1.txt) | [Sub1_base64.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted/500/Base64/Sub1_base64.txt) |
| 500 configurations | [Sub2.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted/500/Sub2.txt) | [Sub2_base64.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted/500/Base64/Sub2_base64.txt) |
| 500 configurations | [Sub3.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted/500/Sub3.txt) | [Sub3_base64.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted/500/Base64/Sub3_base64.txt) |

Additional files (`Sub4`, `Sub5`, etc.) replace names in url.

### Protocol-Specific Subscriptions

Each file contains configurations belonging to a specific protocol.

| Protocol     | Plain Text                                                                                                           | Base64                                                                                                                         |
| ------------ | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| VMess        | [vmess.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/vmess.txt)   | [Base64](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/Base64/vmess_base64.txt)  |
| VLESS        | [vless.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/vless.txt)   | [Base64](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/Base64/vless_base64.txt)  |
| Trojan       | [trojan.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/trojan.txt) | [Base64](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/Base64/trojan_base64.txt) |
| Shadowsocks  | [ss.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/ss.txt)         | [Base64](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/Base64/ss_base64.txt)     |
| ShadowsocksR | [ssr.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/ssr.txt)       | [Base64](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/Base64/ssr_base64.txt)    |
| Hysteria 2   | [hy2.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/hy2.txt)       | [Base64](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/Base64/hy2_base64.txt)    |
| TUIC         | [tuic.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/tuic.txt)     | [Base64](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/Base64/tuic_base64.txt)   |
| WARP         | [warp.txt](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/warp.txt)     | [Base64](https://raw.githubusercontent.com/AriyanMLZM/github-v2ray-configs/main/Splitted-By_Protocol/Base64/warp_base64.txt)   |

## How to Use

1. Copy the subscription URL for the format or protocol you want.
2. Open your proxy client.
3. Find its subscription management section (usually called **Subscriptions**, **Profiles**, or **Remote Configuration**).
4. Add a new subscription and paste the URL.
5. Save and update or refresh the subscription.
6. Select a configuration from the imported list.

Client menus and supported formats vary. Choose a protocol-specific subscription if you only need one protocol. Use a Base64 link if your client expects a Base64-encoded subscription.

## Sources

The aggregator currently reads the following public sources:

- [MahsaFreeConfig — App Subscription](https://github.com/mahsanet/MahsaFreeConfig)
- [MahsaFreeConfig — MTN Subscriptions](https://github.com/mahsanet/MahsaFreeConfig)
- [Surfboard TGParse](https://github.com/Surfboardv2ray/TGParse)
- [PSG](https://github.com/itsyebekhe/PSG)
- [v2rayExtractor](https://github.com/arshiacomplus/v2rayExtractor)
- [Rayan-Config](https://github.com/Rayan-Config/C-Sub)
- [ShadowsocksAggregator](https://github.com/mahdibland/ShadowsocksAggregator)
- [Everyday-VPN](https://github.com/Everyday-VPN/Everyday-VPN)
- [MahsaNetConfigTopic](https://github.com/MahsaNetConfigTopic/config)
