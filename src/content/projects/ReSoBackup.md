---
title: 'ReSoBackup'
tags: ['golang', 'backup', 'encryption']
links:
  github: 'https://github.com/Nigh/ReSoBackup'
icon: 'simple-icons:go'
description: 'Reed-Solomon 纠删码加密备份工具，支持 GUI 与 CLI'
---

把一份文件拆成几份，分开放在硬盘或网盘上。例如设置为 5 份分片、任意 3 份可恢复，即使丢了 2 份也能找回原文件。可选密码加密，恢复时需要保留元数据文件和密码。从 [下载页](https://github.com/Nigh/ReSoBackup/releases) 选择对应系统的版本，可用图形界面或命令行操作。

![ReSoBackup 图形界面](https://raw.githubusercontent.com/Nigh/ReSoBackup/HEAD/screenshot.png)

## 备份和恢复

在界面里选好源文件、输出目录和分片数量，生成后把分片分散存放。恢复时，把凑齐的分片与对应的元数据文件放在一起，再在恢复界面选中元数据。如果启用了加密，要输入备份时使用的密码。
