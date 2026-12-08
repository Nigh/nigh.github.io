---
title: 'AgentDock'
tags: ['golang', 'svelte', 'ai']
links:
  github: 'https://github.com/Nigh/AgentDock'
icon: 'mingcute:terminal-box-ai-fill'
description: '自托管远程控制本机 AI coding agent（Cursor / Codex / Claude Code），浏览器附着终端会话'
---

把 Codex CLI、Claude Code 或 Cursor CLI 跑在放有代码的电脑上，就能从手机或另一台电脑的浏览器接回终端。关掉网页后会话仍在，可以稍后继续。按 [部署说明](https://github.com/Nigh/AgentDock#quick-start) 启动服务端，再连接本机客户端。本机主动连服务器，无需开放入站端口。

![AgentDock 设备与会话面板](https://raw.githubusercontent.com/Nigh/AgentDock/HEAD/screenshots/index.png)

## 从浏览器接回会话

在公网机器上运行服务端，在存放代码的电脑上运行客户端。连好后，用手机或电脑打开控制台，选一台已连接的设备，再启动或接回终端。多个人共用服务时，可以各自连接自己的电脑，也可以把指定设备分享给其他用户。
