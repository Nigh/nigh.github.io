---
title: 'TG inline消息限制机器人'
tags: ['Telegram', 'bot']
links:
  github: 'https://github.com/szres/tg-inline-limit-bot'
icon: 'https://raw.githubusercontent.com/szres/tg-inline-limit-bot/refs/heads/main/assets/logo.png'
description: '一个在 Telegram 中限制 inline 消息频率的机器人'
---

把机器人加入 Telegram 群并授予消息管理权限，就能限制同一成员短时间内发送过多 inline 消息。默认在 240 分钟内超过 4 条时触发限制，管理员可以用 `/setup` 调整，或用 `/help` 查看说明。

## 邀请或自托管

可以将 [@inline_limiter_bot](https://t.me/inline_limiter_bot) 邀入群组。需要部署自己的实例时，在环境文件里填写时区和 Telegram Bot Token，再按仓库说明启动。
