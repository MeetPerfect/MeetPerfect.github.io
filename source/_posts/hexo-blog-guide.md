---
title: Hexo 博客搭建与 GitHub Actions 部署指南
date: 2026-11-29 12:30:00
description: 记录从 Hexo 项目初始化、NexT 配置、本地开发到 GitHub Actions 自动部署的完整流程与常见问题。
categories:
  - 博客随笔
tags:
  - Hexo
  - NexT
  - GitHub Pages
author: MeetPerfect
---

本文记录个人博客从源码到 GitHub Pages 自动部署的完整流程，适合希望同时保留源码管理和自动发布能力的 Hexo 用户。

<!-- more -->

## 项目结构

一个典型的 Hexo 源码项目主要包括：

- `_config.yml`：Hexo 基础配置。
- `_config.next.yml`：NexT 主题配置。
- `source/`：文章、页面、图片和自定义资源。
- `scaffolds/`：新文章模板。
- `tools/`：构建校验等辅助脚本。
- `.github/workflows/pages.yml`：GitHub Actions 部署流程。

主题源码和生成目录不建议手动维护发布分支，项目中的 `public/` 应由构建流程生成。

## 初始化项目

```bash
npm init -y
npm install hexo hexo-server
npx hexo init .
npx hexo install hexo-theme-next
```

为了固定依赖，可提交 `package-lock.json`；构建环境中使用 `npm ci` 能保证安装版本与锁文件一致。

项目建议声明 Node.js 版本：

```json
{
  "engines": {
    "node": ">=22 <23"
  }
}
```

也可以在 `.nvmrc` 中固定主版本。

## 创建文章

使用脚手架创建文章：

```bash
npx hexo new "Spring 事务笔记"
```

文章的 Front Matter 至少应包含标题、日期、摘要、分类和标签：

```yaml
---
title: Spring 事务笔记
date: 2026-11-29 12:30:00
description: 介绍 Spring 事务的代理机制、传播行为与异常回滚。
categories:
  - 编程笔记
tags:
  - Spring
  - 事务
author: MeetPerfect
---
```

摘要分隔符 `<!-- more -->` 用于控制首页摘要长度。

## 本地预览

```bash
npm run server
```

默认访问 <http://localhost:4000>。修改配置或主题文件后，如果页面没有更新，可以先停止服务，再执行：

```bash
npm run clean
npm run server
```

## GitHub Actions 部署

部署工作流通常执行以下步骤：

1. 检出仓库源码。
2. 安装指定版本的 Node.js。
3. 使用 `npm ci` 安装依赖。
4. 执行 `npm run verify`。
5. 上传 `public/` 为 Pages 构件。
6. 将构件部署到 GitHub Pages。

仓库设置中应选择 **GitHub Actions** 作为 Pages 构建来源。提交到 `main` 后，工作流会自动构建并发布。

## 添加构建校验

仅让 Hexo 编译成功还不够。站点校验可以检查：

- 文章 Front Matter 是否完整。
- Markdown 本地图片是否存在。
- 站内链接是否指向已生成页面。
- favicon、RSS、sitemap 和搜索文件是否生成。
- HTML 中的本地引用是否存在。

校验脚本放在构建流程中，可以在部署前尽早发现损坏的链接或资源。

```bash
npm run verify
```

## 常见问题

### GitHub Pages 使用了 Jekyll

如果仓库源设置为传统分支部署，GitHub Pages 可能会尝试使用 Jekyll 构建 Hexo 输出。应使用 GitHub Actions 发布，并在 Pages 设置中选择该构建来源。

### 修改后线上没有更新

先确认 Actions 工作流是否成功，再检查浏览器缓存。favicon 等静态资源通常会被浏览器长期缓存。

### 本地构建正常但线上缺少资源

检查资源是否位于 `source/`、是否被 `.gitignore` 忽略，以及构建产物中是否包含该文件。

## 发布前检查清单

- 文章标题、摘要、分类和标签已完善。
- 文中的本地图片和站内链接可访问。
- 数据库密码等敏感信息没有提交。
- `npm run verify` 可以通过。
- 提交到 `main` 后 Actions 部署成功。
