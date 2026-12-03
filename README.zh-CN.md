# MeetPerfect 博客

[English README](./README.md)

基于 [Hexo](https://hexo.io/) 和 [NexT](https://theme-next.js.org/) 的个人博客。

## 环境要求

- Node.js 22.x 和 npm
- Git

## 本地运行

项目通过 `.nvmrc` 指定 Node.js 主版本。使用 nvm 时，可在项目根目录运行：

```bash
nvm install
nvm use
npm ci
npm run server
```

如果不使用 nvm，请先安装 Node.js 22，再从项目根目录执行 `npm ci`。

打开 <http://localhost:4000> 预览博客。

## 常用命令

```bash
npm run server  # 启动本地预览
npm run build   # 生成静态文件到 public/
npm run check   # 检查冲突标记、图片和关键生成文件
npm run verify  # 构建并执行完整站点校验
npm run clean   # 清理生成文件
```

也可以用 Hexo 创建新文章：

```bash
npx hexo new "文章标题"
```

文章保存在 `source/_posts/`。文章支持 Markdown 和 Front Matter，例如：

```yaml
---
title: 文章标题
date: 2026-11-22 12:00:00
description: 简要概括文章主题和内容。
categories:
  - 编程笔记
tags:
  - Java
---
```

新文章会使用 `scaffolds/post.md` 模板，预填日期、摘要和默认分类。发布前请按文章内容修改摘要、分类和标签；可以运行 `npm run verify` 检查构建和站点资源。

> 注意：`date` / `updated` 不要带时区偏移（如 `+08:00`），Hexo 会按 `_config.yml` 的 `timezone` 配置处理，带偏移会导致时间错 8 小时。
> 如需在文章页显示"更新时间"，在 Front Matter 中添加 `updated: YYYY-MM-DD HH:mm:ss`（站点配置 `updated_option: empty`，未声明则不显示）。

## 配置

- `_config.yml`：站点基本信息和永久链接
- `_config.next.yml`：NexT 主题外观与菜单
- `source/_data/custom.styl`：强调色、卡片、代码块等自定义样式，浅色/暗色各一套变量
- `source/_data/seo.njk`：结构化数据与主题初始化脚本
- `source/_data/body-end.njk`：亮暗切换按钮与交互逻辑

## 亮暗模式

站点默认跟随系统 `prefers-color-scheme`，并在菜单末尾提供手动切换项：

- 选择结果写入 `localStorage` 的 `theme-preference`，跨页面、跨会话保持。
- 未手动选择时，系统主题变化会实时跟随。
- 切换通过 `html[data-theme]` 加 `color-scheme` 驱动主题的 `light-dark()` 变量；`--highlight-background` 等代码块变量由 `custom.styl` 单独补齐。
- 首屏由 `<head>` 内联脚本在渲染前设置 `data-theme`，不会出现白屏闪烁。


## 学习路线与面试笔记

访问[学习路线](/roadmap/)查看 Java、Spring、MySQL 和 MyBatis 的文章顺序。每个主题以独立 Markdown 文章维护，路线页负责串联学习顺序，面试笔记统一使用“问题、简答、原理、易错点”的结构。

## 本地资源与旧链接

- Font Awesome、animate.css、medium-zoom 和本地搜索脚本已复制到 `source/lib/`，由 `_config.next.yml` 的 `vendors` 指向，避免依赖 cdnjs。
- 头像、分享封面和 favicon 可用 `python3 tools/optimize-images.py` 重新压缩；`npm run check` 会校验这些资源的体积预算。
- 旧链接（SSM、XML 事务两篇）通过文章 Front Matter 的 `alias` 字段交给 `hexo-generator-alias` 生成跳转页，新增旧地址时照此配置即可。

## GitHub Pages 部署

仓库通过 GitHub Actions 自动构建和发布。首次使用时，在仓库 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。之后向 `main` 分支推送代码，工作流会构建 Hexo 站点并发布 `public/`。

`main` 分支保存 Hexo 源码；生成的站点通过 GitHub Pages Actions 部署，不需要手动维护发布分支。
