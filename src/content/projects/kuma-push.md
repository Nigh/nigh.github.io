---
title: 'kuma push'
tags: ['uptime', 'uptime-kuma']
links:
  github: 'https://github.com/Nigh/kuma-push'
icon: 'simple-icons:go'
description: '一个用于自动给 uptime-kuma 服务发送心跳的 Golang package'
---

如果 Go 服务需要定期向 Uptime Kuma 报平安，可以用这个包发送心跳。把 Push 监控项的地址交给 `kuma.New`，用 `SetInterval` 设置间隔，再调用 `Start` 开始定时推送。

## 接入现有服务

先在 Uptime Kuma 建一个 Push 监控项，复制它生成的推送地址。把发送间隔设为短于监控项的超时时间，然后在 Go 服务启动时开始发送。仓库 README 有可直接对照的 Go 示例。
