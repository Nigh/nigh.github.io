---
title: 'SpamObserver'
tags: ['telegram', 'bot', 'golang']
links:
  github: 'https://github.com/szres/SpamObserver'
icon: 'simple-icons:go'
description: '通过 Telegram Webhook 记录群事件，在网页面板查看广告线索和集中入群提醒'
---

群管理员可以在网页面板里查看 Telegram 群的入群、禁言、封禁和广告链接等事件。机器人能提示短时间内集中入群的情况，也可接入兼容 OpenAI 的服务评估新成员资料。自托管时按 [部署说明](https://github.com/szres/SpamObserver#quick-start) 配置 Telegram Webhook。

## 日常怎么用

可以在面板里增减监控群，修改立即生效。看到异常时，先按群或事件类型筛选，再检查是单个账号发广告，还是短时间内多人入群。群内警告可选，日志默认保留七天。
