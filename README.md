# MeetPerfect 博客

基于 [Hexo](https://hexo.io/) 和 [NexT](https://theme-next.js.org/) 的个人博客。

## 环境要求

- Node.js 和 npm
- Git

## 本地运行

```bash
npm install
npm run server
```

打开 <http://localhost:4000> 预览博客。

## 常用命令

```bash
npm run server  # 启动本地预览
npm run build   # 生成静态文件到 public/
npm run clean   # 清理生成文件
npm run deploy  # 生成并部署到远程仓库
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
categories:
  - 编程笔记
tags:
  - Java
---
```

## 配置

- `_config.yml`：站点基本信息、永久链接和部署目标
- `_config.next.yml`：NexT 主题外观与菜单

## 部署

部署配置默认使用 SSH 推送至 GitHub 仓库的 `gh-pages` 分支。请先配置好对 GitHub 的 SSH 访问，并在仓库的 GitHub Pages 设置中选择 `gh-pages` 分支作为发布源，然后运行：

```bash
npm run deploy
```

注意：`main` 分支保存 Hexo 源码；`gh-pages` 分支保存生成后的静态站点。
