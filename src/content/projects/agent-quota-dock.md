---
title: 'AgentQuotaDock'
tags: ['android', 'ai', 'quota']
links:
  github: 'https://github.com/Nigh/AgentQuotaDock'
icon: 'mingcute:android-fill'
description: '将旧 Android 手机变成常亮看板，集中查看多个 AI 平台的用量与配额'
---

找一台 Android 7.0 或更新的闲置手机，把它当作横屏用量看板。接入 Codex、Claude、Cursor 等服务后，左右滑动可以切换平台，查看各服务提供的用量、余额或重置时间。应用默认会移动画面以减轻烧屏，并在用量长时间无变化时降低亮度。安装包见 [Releases](https://github.com/Nigh/AgentQuotaDock/releases)。

## 接入平台

不同平台的接入方式不同。Codex 用设备码授权，Claude 和 Cursor 分别走各自的登录流程，DeepSeek 则用 API Key 查余额。接好后可以切换显示已用或剩余额度，也可选择纯黑 OLED 主题。

| 想看什么                  | 怎么接入                 |
| ------------------------- | ------------------------ |
| Codex 额度                | 设备码授权。             |
| Claude 5 小时窗口和周用量 | OAuth 登录。             |
| DeepSeek 余额             | 填入 API Key。           |
| Cursor 或 Kimi 用量       | 在浏览器里登录对应账号。 |

如果看板显示认证、限流或网络错误，可以切到对应平台检查配置。亮度和防烧屏选项都可以在设置里调整。
