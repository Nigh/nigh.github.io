---
title: '3D Ingress Biocard'
tags: ['openscad', '3d-printing', 'ingress']
links:
  github: 'https://github.com/Nigh/ingress-biocard-3D'
icon: 'simple-icons:ingress'
description: '生成可自定义姓名、地点与阵营的双色 Ingress 3D 打印卡牌'
---

想打印一张自己的 Ingress 名片，可以用 MakerWorld 参数化编辑器或支持 `textmetrics()` 的 OpenSCAD 打开仓库里的 `ingress_biocard.scad`。填入姓名、地点和阵营，调整字体与颜色，再导出多零件 3MF 或分别导出两个 STL，导入切片器分配耗材。

![Resistance 和 Enlightened 两种卡片预览](https://raw.githubusercontent.com/Nigh/ingress-biocard-3D/HEAD/preview.png)

## 打印前检查

卡面是 63 × 88 毫米。名字太长导致生成报错时，可以缩短文字或减小字间距，也要确认字体包含所用字符。切片时确认底板和装饰件位置一致、底面都在 Z=0，然后为两部分分别分配耗材。
