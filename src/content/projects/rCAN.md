---
title: 'rCAN'
tags: ['rust', 'can', 'tui']
links:
  github: 'https://github.com/Nigh/rCAN'
icon: 'simple-icons:rust'
description: '在 Linux 终端收发和分析 CAN 帧，支持 SocketCAN、PCAN 和 SLCAN'
---

在 Linux 终端里查看 CAN 总线帧，支持 SocketCAN、PCAN 和 SLCAN。发送页支持自定义帧 ID 和数据，使用 CAN FD 时可配置数据比特率和采样点。安装依赖后，在仓库目录运行 `cargo install --path .`。

## 排查某个信号的变化

按空格连接接口后，先看实时流，找到目标帧的 CAN ID。切到最新帧视图后，每个 ID 只占一行，便于对照操作前后的数据。统计页同时显示收发计数、错误和帧率。
