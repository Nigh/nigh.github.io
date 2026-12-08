---
title: 'rCAN'
tags: ['rust', 'can', 'tui']
links:
  github: 'https://github.com/Nigh/rCAN'
icon: 'simple-icons:rust'
description: 'Linux 上带 TUI 的 CAN 总线调试工具'
---

在 Linux 终端里查看 CAN 总线帧，支持 SocketCAN、PCAN 和 SLCAN。选中接口后按空格连接，可以看实时帧、每个 CAN ID 的最新数据和收发统计，也能手动发帧。安装依赖后，在仓库目录运行 `cargo install --path .`。

## 看实时数据或发帧

想顺着时间看总线流量，可以开实时流视图。想盯着某个 CAN ID 的变化，可以切到只保留各 ID 最新一帧的视图。发送页可填写帧 ID 和数据，使用 CAN FD 时还可以配置数据比特率和采样点。
