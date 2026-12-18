---
title: 'AHK WebView 模板'
tags: ['autohotkey', 'template', 'webview']
links:
  github: 'https://github.com/Nigh/AHK-webview-template'
icon: 'simple-icons:autohotkey'
description: '用 AutoHotkey v2 调用 Windows 功能，用 Vite 和 Tailwind CSS 构建 WebView 界面'
---

用 AutoHotkey v2 写 Windows 工具时，可以从这个模板开始，把界面交给网页。模板内置消息收发、表单和控件示例，适合先跑通脚本与界面的交互。安装依赖后运行 `npm run dev` 预览，用 `npm run build` 打包成独立的 EXE。

![AHK 与网页双向通信示例](https://raw.githubusercontent.com/Nigh/AHK-webview-template/HEAD/docs/Screenshot1.png)

## 从示例开始

先在消息示例里试一次双向通信：网页发一段文字给 AHK，由脚本弹窗显示。再切到表单或控件页，挑一个接近自己需求的界面作为起点。调网页时可以直接看热更新结果，修改 AHK 脚本后按 F6 重载。
