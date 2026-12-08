---
title: 'TCS3200 Sensor Kit'
tags: ['rp2040', 'sensor', 'electronics']
links:
  github: 'https://github.com/Nigh/TCS3200-sensor-kit'
icon: 'mingcute:color-filter-fill'
description: '使用 TCS3200 与 RP2040-Zero 测量屏幕颜色和变化延迟，包含固件、上位机、外壳与 PCB'
---

把 TCS3200 固定在屏幕前并接到 RP2040-Zero，用 Linux 上位机查看四通道波形，或做颜色变化触发测试。开始前先按 [接线说明](https://github.com/Nigh/TCS3200-sensor-kit/tree/HEAD/firmware) 接好硬件。模块若用 5 V 供电，OUT 到 RP2040 之间需要电平转换。软件里的颜色校准只用来对应读数和屏幕 RGB 值。

![Linux 上位机四通道波形界面](https://raw.githubusercontent.com/Nigh/TCS3200-sensor-kit/HEAD/docs/images/screenshot.png)

## 观察波形

固定传感器和屏幕的距离、角度，关掉模块照明 LED，并遮住环境光。上位机可以暂停并放大最近的波形，查看变化细节。做外壳或电路板时，仓库里也有 Blender 和 KiCad 文件。
