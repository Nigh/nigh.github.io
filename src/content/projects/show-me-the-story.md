---
title: 'Show Me The Story'
tags: ['golang', 'ai', 'svelte']
links:
  github: 'https://github.com/Nigh/show-me-the-story'
icon: 'https://raw.githubusercontent.com/Nigh/show-me-the-story/main/docs/show-me-the-story.webp'
featured: true
description: '自托管 AI 小说生成器：单文件 Go + Web UI，大纲到章节写作、审阅、伏笔与全书润色'
---

从 [下载页](https://github.com/Nigh/show-me-the-story/releases) 获取程序，解压启动后打开 `http://localhost:48090`，接入兼容 OpenAI 的模型服务。想试写一篇长篇小说，可以先记下人物和设定，再生成一小批章节大纲。确认大纲后逐章试写、审阅和修改，满意后再往下写。

![章节写作与审阅界面](https://raw.githubusercontent.com/Nigh/show-me-the-story/HEAD/docs/screenshots/en/writing.webp)

## 写完一章之后

逐段修订或补上需要后文遵循的设定，再确认当前章节。已有大纲可以分批继续规划，先生成少量章节有助于检查模型的文风和人物是否写对。写完后可导出作品。

## 第一次试写

1. 新建中文或英文项目，在配置页填写 API 地址、模型标识和 API Key，测试连接后保存。
2. 设定体裁、章节长度和叙事视角，补上主要角色和世界设定。
3. 在大纲页输入梗概和计划章节数。先确认这一批大纲，再去写作页生成第一章。

各阶段的输入和示例见[首次写作指南](https://github.com/Nigh/show-me-the-story/blob/HEAD/docs/guide.en.md#first-story)。
