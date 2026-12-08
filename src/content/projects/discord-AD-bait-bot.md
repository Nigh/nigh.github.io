---
title: 'Discord反广告机器人'
tags: ['discord', 'bot']
links:
  github: 'https://github.com/Nigh/discord-AD-bait-bot'
icon: 'https://raw.githubusercontent.com/Nigh/discord-AD-bait-bot/main/logo.png'
description: '一个在 Discord 上使用蜜罐封禁广告的机器人'
---

给 Discord 服务器设一个诱饵频道，有账号在里面发消息时，机器人会封禁该账号并清理其近期消息。建议选普通成员不会误发消息的频道。给机器人相应的管理权限，在 `.env` 填好令牌和频道 ID，再用 `docker compose up -d` 启动。

## 部署后检查

除了诱饵频道，可以单独配置日志频道，方便回看机器人的操作。上线前检查它在公共频道里的读取、发送和删除权限，以及封禁成员的权限。诱饵频道会触发真实封禁，安排测试时请使用测试账号。
