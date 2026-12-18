---
title: 'CJK Romanizer'
tags: ['golang', 'cjk']
links:
  github: 'https://github.com/Nigh/cjk-romanizer'
icon: 'https://raw.githubusercontent.com/Nigh/cjk-romanizer/main/assets/logo.png'
description: '将文件和目录名中的中日韩文字批量转为罗马字母'
---

批量把文件和目录名里的中日韩字符转成罗马字母，保留文件扩展名。从 [下载页](https://github.com/Nigh/cjk-romanizer/releases) 获取对应系统的命令行工具。建议先加 `--dry` 预览改名结果，确认后再正式运行。

![命令行批量改名演示](https://raw.githubusercontent.com/Nigh/cjk-romanizer/HEAD/assets/usage.gif)

## 改名前先看一遍

例如运行 `cjk-romanizer ./photos --dry`，确认预览后去掉 `--dry` 再执行。分隔符默认是连字符，也可以用 `--separator` 指定。工具会跳过隐藏项和无需改动的名称。
