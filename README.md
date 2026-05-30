<div align="center">

# 🥟 Dumpling

> 一款清新美观的 Astro 静态博客主题模板

![Node.js >= 22](https://img.shields.io/badge/node.js-%3E%3D22-brightgreen) 
![pnpm >= 9](https://img.shields.io/badge/pnpm-%3E%3D9-blue)
![Astro](https://img.shields.io/badge/Astro-5.17-orange)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![License](https://img.shields.io/github/license/your-username/dumpling)

[**📖 使用文档**](#) · [**🚀 在线演示**](#) · [**🐛 问题反馈**](#) · [**💡 功能建议**](#)

</div>

---

📖 README：
**简体中文** | **[English](README.en.md)**

---

**Dumpling** 是一款基于 [Astro](https://astro.build) 和 [Tailwind CSS](https://tailwindcss.com) 构建的现代博客主题。设计理念是**开箱即美、高度可定制**，让你专注于内容创作，无需从零开始。

## ✨ 功能特性

### 核心功能

- ⚡ **极速加载** — Astro 静态站点生成，页面秒开
- 🎨 **丰富定制** — 360° 色相调节，亮/暗/跟随系统三种模式
- 📱 **完美适配** — 桌面端、平板、手机全面响应式优化
- 🌐 **多语言** — 内置简体中文、English、日本語、Русский
- 🔍 **全文搜索** — Pagefind 客户端搜索，支持文章内容索引
- ✨ **流畅过渡** — Swup 页面切换动画

### 内容增强

- ✍️ **丰富 Markdown** — 扩展了多种 Markdown 语法
- 🎨 **增强代码块** — Expressive Code 高亮、行号、语言标识、代码折叠
- 📐 **数学公式** — KaTeX 渲染，支持行内和块级公式
- 📊 **Mermaid 图表** — 内置流程图、时序图等支持
- 💡 **提醒块** — GitHub / Obsidian / VitePress 三种风格主题
- 🖼️ **图片灯箱** — Fancybox 点击放大预览
- 📦 **GitHub 卡片** — 文章中嵌入仓库信息卡片

### 个性化

- 🧩 **模块化侧边栏** — 支持左侧/右侧/双侧，自由拖拽排列组件
- 📋 **文章布局** — 列表模式、网格模式、瀑布流模式切换
- 🎵 **音乐播放器** — 内置播放器，支持 Meting API 或本地播放列表
- 💬 **评论系统** — Waline / Twikoo / Giscus / Disqus / Artalk
- 🎀 **看板娘** — Spine 和 Live2D 两种动画引擎
- 🌸 **樱花特效** — 全屏樱花飘落效果
- 🗺️ **旅行足迹** — 支持高德地图或 Leaflet/OpenStreetMap
- 📊 **生活统计** — 活动热力图、环形进度、习惯打卡
- 📅 **站点日历** — 当月日历与文章发布情况

### SEO & 分发

- 🗺️ **站点地图** — 自动生成 XML Sitemap
- 📡 **RSS 订阅** — 自动生成带全文内容的 RSS Feed
- 🔗 **OG 图像** — 通过 Satori 自动生成分享预览图
- 🎫 **分享海报** — 生成精美的文章分享海报

## 🚀 快速开始

### 环境要求

- **Node.js** >= 22
- **pnpm** >= 9

### 安装

```bash
# 克隆仓库
git clone https://github.com/your-username/dumpling.git
cd dumpling

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

博客将在 `http://localhost:4321` 启动！🎉

### 创建新文章

```bash
pnpm new-post 我的第一篇文章
```

或手动在 `src/content/posts/` 下创建 `.md` 文件：

```yaml
---
title: "我的第一篇文章"
published: 2026-05-30
description: "这是我的第一篇博客！"
tags: ["hello", "world"]
category: "杂谈"
draft: false
---

你的文章内容写在这里...
```

## ⚙️ 配置说明

在 `src/config/` 目录下编辑配置文件即可自定义博客：

| 文件 | 用途 |
|------|------|
| `siteConfig.ts` | 站点标题、域名、主题色、语言、功能开关 |
| `profileConfig.ts` | 昵称、头像、签名、社交链接 |
| `sidebarConfig.ts` | 侧边栏布局与组件排列 |
| `navBarConfig.ts` | 导航栏菜单项 |
| `backgroundWallpaper.ts` | 横幅/全屏壁纸配置 |
| `commentConfig.ts` | 评论系统设置 |
| `musicConfig.ts` | 音乐播放器配置 |
| `fontConfig.ts` | 自定义字体库 |

详细说明请阅读 [配置指南]。

## 📂 项目结构

```
dumpling/
├── src/
│   ├── config/             # 所有配置文件
│   ├── content/            # 博客内容（文章、动态、番组等）
│   ├── components/         # UI 组件
│   ├── pages/              # 路由页面
│   ├── layouts/            # 页面布局
│   ├── plugins/            # Markdown 插件
│   ├── utils/              # 工具函数
│   ├── i18n/               # 国际化
│   ├── types/              # TypeScript 类型
│   └── styles/             # 全局样式
├── public/                 # 静态资源
├── scripts/                # 命令行工具箱
└── astro.config.mjs        # Astro 配置
```

## 🚢 部署指南

Dumpling 兼容所有主流静态网站托管平台：

| 平台 | 说明 |
|------|------|
| **Vercel** | 推荐，自动识别 Astro，一键部署 |
| **Netlify** | 自动检测构建设置 |
| **Cloudflare Pages** | 全球 CDN 加速 |
| **EdgeOne Pages** | 腾讯云边缘加速，国内访问快 |

```bash
# 生产构建
pnpm build

# 本地预览构建结果
pnpm preview
```

## 🧞 命令

| 命令 | 说明 |
|:------|:-----|
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` | 构建生产站点 |
| `pnpm preview` | 本地预览构建结果 |
| `pnpm new-post <名称>` | 创建新文章 |
| `pnpm cli` | 交互式工具箱（含同步、下载等工具） |
| `pnpm format` | 格式化代码 |
| `pnpm check` | 检查代码错误 |

## 🙏 致谢

Dumpling 基于以下优秀的开源项目构建：

- 最初源自 [**Fuwari**](https://github.com/saicaca/fuwari) by [saicaca](https://github.com/saicaca)
- 基于 [**Firefly**](https://github.com/CuteLeaf/Firefly) by [CuteLeaf](https://github.com/CuteLeaf)
- 底层由 [**Astro**](https://astro.build) 和 [**Tailwind CSS**](https://tailwindcss.com) 驱动

### 版权声明

```
Copyright (c) 2024 saicaca        — Fuwari
Copyright (c) 2025 CuteLeaf       — Firefly
Copyright (c) 2026                 — Dumpling
```

## 📝 许可协议

本项目遵循 **MIT License** 开源协议。详见 [LICENSE](./LICENSE) 文件。

---

<div align="center">

Made with ❤️ for the open-source community

</div>
