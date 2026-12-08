---
title: 'Ingress 老黄历'
tags: ['telegram', 'AI', 'ingress']
links:
  github: 'https://github.com/szres/ingress-laohuangli'
  demo: 'https://laohuangli.tecnico.cc'
icon: 'https://raw.githubusercontent.com/szres/ingress-laohuangli/main/website/static/favicon.png'
description: '面向 Ingress 玩家的 Telegram 算命机器人（老黄历继任）'
---

在 Telegram 的输入框里输入 [@ingress_laohuangli_bot](https://t.me/ingress_laohuangli_bot)，就能在当前聊天里分享 Ingress 主题黄历。词条会跟着游戏里的定期活动变化。自建实例时，记得先在 BotFather 启用 inline 模式。

## 自建实例

按 [部署文档](https://github.com/szres/ingress-laohuangli#部署) 配置并启动服务，再到网页后台填写 Telegram Bot Token。项目也提供 API，可以用来接入自己的页面。若要启用 AI 生成，按文档配置模型服务。
