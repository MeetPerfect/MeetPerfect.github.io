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

## 学习路线与面试笔记

访问[学习路线](/roadmap/)查看 Java、Spring、MySQL、MyBatis 和算法的文章顺序。每个主题以独立 Markdown 文章维护，路线页负责串联学习顺序，面试笔记统一使用“问题、简答、原理、易错点”的结构。

## 分享封面与本地资源

- `source/images/og-cover.png` 是社交分享封面（1200×630），由 `open_graph` 配置注入。修改文案后运行 `python3 tools/generate-og-cover.py` 重新生成（需安装 Pillow）。
- Font Awesome、animate.css、medium-zoom 和本地搜索脚本已复制到 `source/lib/`，由 `_config.next.yml` 的 `vendors` 指向，避免依赖 cdnjs。
- 旧 SSM 链接的重定向页位于 `source/2025/10/02/SSM(Spring+SpringMVC+Mybatis)整合/`，通过 `_config.yml` 的 `skip_render` 原样输出，请勿删除。

## GitHub Pages 部署

仓库通过 GitHub Actions 自动构建和发布。首次使用时，在仓库 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。之后向 `main` 分支推送代码，工作流会构建 Hexo 站点并发布 `public/`。

`main` 分支保存 Hexo 源码；生成的站点通过 GitHub Pages Actions 部署，不需要手动维护发布分支。
