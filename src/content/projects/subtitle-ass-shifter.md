---
title: '批量字幕偏移'
tags: ['golang']
links:
  github: 'https://github.com/Nigh/subtitle-ass-shifter'
icon: 'https://github.com/user-attachments/assets/b4f69c9c-02af-4830-bcd1-20c4589a858c'
image:
  ['https://repository-images.githubusercontent.com/840388635/c141f368-717f-421a-a661-cfad96f7ba4d']
description: '批量处理字幕时间轴偏移，支持正则匹配字幕内容选定时间窗口调整'
---

批量提前或延后 ASS、SRT 字幕时，用 `-t` 指定偏移量，单位是毫秒。可以按时间或字幕内容选定处理范围。工具会覆盖原文件，写入时还会转为 UTF-8。建议先备份，再用 `--dry` 查看哪些字幕会被修改。

## 偏移量怎么填

例如用 `ass-shifter ./subs -t 500 --dry` 预览整体延后半秒的效果，负值则会把字幕提前。若 GBK 或 Shift_JIS 字幕被识别成乱码，可以用 `--encoding` 指定原文件编码。
