---
title: 'pico docker SDK'
tags: ['docker', 'RaspberryPi']
links:
  github: 'https://github.com/Nigh/pico-sdk-docker'
icon: 'simple-icons:docker'
description: '用预装 Pico SDK 的 Docker 镜像编译 Raspberry Pi Pico 固件'
---

如果只想编译 Raspberry Pi Pico 的 UF2 固件，可以直接拉取 `xianii/pico-sdk` 镜像，再按 [示例工程](https://github.com/Nigh/pico-docker-example) 的步骤运行。镜像标签跟随官方 SDK 版本，烧录和调试需要另外准备工具。

## 怎么选镜像版本

想让团队或 CI 使用同一个编译环境，可以选定 SDK 版本标签。需要跟随镜像发布版本时可用 latest。如果自己构建镜像，也要让 picotool 标签和 SDK 版本匹配。
