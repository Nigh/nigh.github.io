---
title: '图片批量转C数组'
tags: ['c', 'golang']
links:
  github: 'https://github.com/Nigh/picture-to-array'
icon: 'simple-icons:go'
description: '一个用于批量将图片转换成格式化C数组的工具，主要作为嵌入式GUI项目工具链的一部分'
---

用 `-in` 指定图片目录、用 `-out` 指定输出目录，工具会批量生成 C 数组。通过 `-c` 可选择单色、RGB565 或 RGB888。想把同一组图片导出到一个数组里，可以在文件夹名中加入 `[array]`。

## 选输出格式

单色有三种取值方式，可以按透明度、黑色或白色判断像素是否置 1。彩色图可以按目标设备选 16 位 RGB565 或 24 位 RGB888。工具会跳过以点号或下划线开头的文件。
