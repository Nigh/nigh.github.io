---
title: '转发姬'
tags: ['koishi', 'plugin']
links:
  github: 'https://github.com/Nigh/forward-hime'
icon: 'https://raw.githubusercontent.com/Nigh/forward-hime/refs/heads/main/assets/logo.png'
description: 'Koishi 框架下的跨IM、跨群组的消息同步插件，实现在不同的通讯工具中拥有一致的消息流'
---

在 Koishi 插件市场搜索并安装 `forward-hime`，把需要互通的频道放进同一个转发组。其中一个频道发消息时，同组的其他频道就能收到。不同转发组互不干扰。需要跨平台回复或同步撤回时，请同时启用 Koishi 的 `cache` 服务。

## 配置一组互通频道

为每个节点填写平台、群或频道 ID 和用于收发的机器人 ID。比如把一个 QQ 群和一个 KOOK 频道放进同一组，再从两边各发一条消息，确认互相能收到。

![转发姬的跨群消息示例](https://github.com/Nigh/forward-hime/assets/1407471/796b4f1c-c828-438c-85e9-71379c6c7e21)

## 媒体和撤回

媒体可由插件下载后再转发，遇到平台限制时会走降级路径。图片中转可设置压缩门限，默认超过 2 MiB 的静态图片会尝试压到 1 MiB 以内，动画会保留原格式。消息编辑暂不支持同步，撤回能否同步取决于源平台是否提供删除事件。
