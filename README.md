# xianii 的双语站点

## 日常发布

1. 在 `src/content/projects/` 写项目，或在 `src/content/posts/` 写笔记。用稳定的英文小写文件名，标题、摘要和正文用中文。草稿加 `draft: true`。应用卡片仍在 `src/components/apps_data.ts`。
2. 合并到 `master`（直接推送也触发）。Actions 执行 `npm run translate`，合并缺失的中文文本并翻译。页面检查通过后，机器人仅在译文有变化时把 `i18n/en.json` 提交回 master。下一次本地编辑前先同步 master。不要在公开内容里写密钥或隐私数据。
3. GitHub Pages 使用标准产物。国内站从最新的公开 Release 获取带备案号的静态包。此工作流未连接国内服务器。国内独立构建也可以运行 `npm run build:beian`，需有相同的译文或翻译配置。

项目示例，文件为 `src/content/projects/my-tool.md`。用实际仓库地址替换示例地址，笔记去掉 links 并加上日期，例如 `date: 2026-12-18`。

```md
---
title: 我的工具
description: 用一句话说明工具解决什么问题、适用什么平台。
links:
  github: https://github.com/OWNER/REPO
---

介绍使用场景、操作步骤和限制。图片请写清楚替代文本。
```

## 一次性配置

在 GitHub 仓库 Settings → Secrets and variables → Actions 配置。使用支持 JSON object 输出的 Chat Completions 模型。

| 名称                | 位置      | 内容                                             |
| ------------------- | --------- | ------------------------------------------------ |
| TRANSLATION_API_KEY | Secrets   | 翻译服务密钥                                     |
| TRANSLATION_MODEL   | Variables | 可选，默认 `gemini4hydrogen`                     |
| TRANSLATION_URL     | Variables | 必填，模型服务的完整 HTTPS Chat Completions 地址 |

本地开发使用 Node 22.12+ 和 `npm ci`。可在未跟踪的 `.env` 中设置同名变量。使用模型可能产生费用。没有新中文时不需要密钥。遇到缺少配置、接口失败或无效结果，构建会停止，线上版本不变。

## 每日 10 次额度

一次发布把全站缺失的中文去重合并，最多请求一次，备案构建复用译文。没有新增文本时请求零次。建议集中合并内容。两个部署长期复用已提交的译文，不依赖 Actions 缓存。

按 250k 输入 token 预算，保守限制序列化文本为 245000 个 UTF-8 字节，预留提示词空间。超出时在发请求前停止。输出上限由服务决定，遇到截断请分批发布。限流、超时和无效结果均不自动重试。不同机器和多次发布之间没有共享的每日计数器。

## 本地预览和校对

```sh
npm run build
npm run check:site
npm run preview
```

开发和生产环境都支持中文原路径与英文 `/en/` 路径。桌面侧栏和移动抽屉的 GitHub 按钮下方可切换当前页面的语言。开发时缺译的内容显示原文，不请求翻译服务。生产构建后检查 `/project/my-tool/` 和 `/en/project/my-tool/`。普通构建只读取仓库译文，缺译会提示并停止。需要本地试译时显式执行 `npm run translate`，检查并提交生成的词典。中文界面词条在 `i18n/zh.json`。

## 本地审核与润色

`i18n/en.json` 以中文原文为键。每条记录的 `text` 是译文，`meta.model` 优先记录接口返回的模型 ID，缺失时记录请求模型。两者不同时另存 `meta.requestedModel`。历史来源不明的条目标记为 `unknown`。

在本地按 `meta.model` 搜索，结合中文原文审核并修改 `text`，保留原模型记录。检查差异后提交词典。发布流程只补缺失条目，更换默认模型也不会覆盖已保存的译文。

译文按文本节点复用。链接、代码和格式标签可能把句子拆开，发布前重点核对专有名词、单位和链接前后的语序。代码、Svelte 岛和带 `translate="no"` 的元素跳过自动翻译。交互组件自行处理语言。不要把未发布的内容放到公共页面再用 CSS 隐藏。

## 搜索与引用

两个域名都正常访问，每种语言指向 tecnico.cc 上对应的规范 URL。构建从页面标题、摘要、首图、仓库地址和笔记日期生成分享卡片和结构化数据。首页署名 xianii，口头称呼 TecNico，旧名 Nigh。三篇旧笔记也有中英文版本。旧的 `/markdown/` 继续跳转，不进入站点地图。

首次上线后在搜索站长平台提交 [站点地图](https://tecnico.cc/sitemap.xml)。后续内容更新自动刷新同一地址。

## 国内服务器一键部署

Linux 服务器需要 Bash、GNU coreutils、flock、curl 和 tar。用有权写入 `/aaa/bbb` 的部署账号在站点目录外下载脚本。无需 GitHub 登录、Node.js 或翻译密钥。

```sh
curl -fsSL https://github.com/Nigh/nigh.github.io/releases/latest/download/deploy-tecnico.sh -o deploy-tecnico.sh
bash deploy-tecnico.sh
```

以后执行 `bash deploy-tecnico.sh` 即可。脚本下载 [备案包](https://github.com/Nigh/nigh.github.io/releases/latest/download/tecnico-cc.tar.gz)，核对 SHA-256、双语首页、静态资源和备案号。内容未变化时只下载校验文件。Actions 成功发布新包后清理旧的 tecnico-cc 部署 Release 和对应标签。

网站根目录设为 `/aaa/bbb/ccc`，允许跟随符号链接。首次部署会把已有静态目录整体移到 `/aaa/bbb/ccc.releases/original-*`，不会合并原目录的额外文件。请将 .well-known、上传目录和服务器配置单独托管。后续原子切换软链接，旧版本保留在 ccc.releases 下，按需清理未使用的版本。
