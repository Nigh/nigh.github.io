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

## 观察屏幕刷新

固定距离和角度，关掉模块照明 LED，遮挡环境光。上位机保留最近 10 秒的红、绿、蓝和 Clear 通道波形，可以暂停并放大查看。下图是仓库中的实测例子，屏幕刷新率为 200 Hz，传感器采样率为 1633 Hz。

![传感器在 200 Hz 屏幕前采集 UFO Test 画面](https://raw.githubusercontent.com/Nigh/TCS3200-sensor-kit/HEAD/docs/images/screen200_sample1633_photo.jpg)

![同一次采样记录的波形](https://raw.githubusercontent.com/Nigh/TCS3200-sensor-kit/HEAD/docs/images/screen200_sample1633_chart.png)

需要复现安装位置时，可以使用仓库中的 Blender 外壳模型和 KiCad 电路板文件。
