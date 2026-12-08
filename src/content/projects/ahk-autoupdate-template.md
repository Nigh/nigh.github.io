---
title: 'AHK自动升级模板'
tags: ['autohotkey', 'ahk', 'template']
links:
  github: 'https://github.com/Nigh/ahk-autoupdate-template'
icon: 'https://raw.githubusercontent.com/Nigh/ahk-autoupdate-template/refs/heads/main/logo.png'
description: '使用这个模板构建具备自动升级能力的AHK软件'
---

给 AutoHotkey v2 应用加上自动更新。填好程序版本、脚本名和 GitHub 仓库信息，运行 `distribution.ahk`，再把生成的 ZIP 和 `version.txt` 一起上传到 GitHub Release。应用会读取版本文件，有更新时再下载新版。

## 发版前核对

版本号用三段数字，例如 1.2.3。改好托盘行为后，可以先发一个测试版本，确认 Release 同时附有压缩包和版本文件。更新成功后如果需要向用户说明变化，可以在 update.ahk 中填写更新提示。
