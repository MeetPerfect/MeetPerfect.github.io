# MeetPerfect Blog

[中文文档](./README.zh-CN.md)

A personal technical blog built with [Hexo](https://hexo.io/) and [NexT](https://theme-next.js.org/).

## Requirements

- Node.js 22.x
- npm
- Git

## Local Development

The project pins Node.js 22 through `.nvmrc`. With nvm, run:

```bash
nvm install
nvm use
npm ci
npm run server
```

If nvm is unavailable, install Node.js 22 and then run `npm ci` and `npm run server` from the project root.

Open <http://localhost:4000> to preview the blog.

## Common Commands

```bash
npm run server  # Start the local preview server
npm run build   # Generate static files into public/
npm run check   # Validate links, images, and required generated files
npm run verify  # Build and run the complete site validation
npm run clean   # Remove generated files
```

## Create an Article

Create a post with Hexo:

```bash
npx hexo new "Article title"
```

Posts are stored in `source/_posts/`. A typical Front Matter block looks like:

```yaml
---
title: Article title
date: 2026-11-29 12:00:00
description: A short summary of the article topic.
categories:
  - Technical Notes
tags:
  - Java
author: MeetPerfect
---
```

The `scaffolds/post.md` template pre-fills useful fields for new posts. Add `<!-- more -->` where the post summary should end on listing pages.

Do not add timezone offsets such as `+08:00` to `date` or `updated`. Hexo uses the `timezone` setting from `_config.yml`. To show an update time, add an `updated` field in Front Matter using `YYYY-MM-DD HH:mm:ss`.

## Configuration

- `_config.yml`: Hexo site information, permalink rules, feeds, search, and reading metrics.
- `_config.next.yml`: NexT menu, appearance, comments, favicon, and local assets.
- `source/_data/custom.styl`: Site-wide visual customizations with light and dark token sets.
- `source/_data/seo.njk`: Structured data and the inline theme bootstrap script.
- `source/_data/body-end.njk`: Light/dark toggle button and its interaction logic.
- `source/_data/post-body-end.njk`: Series navigation, recommended reading, and article feedback.
- `source/_data/comment.njk`: Giscus comment area and comment guidance.

## Light and Dark Mode

The site follows the system `prefers-color-scheme` by default and exposes a manual toggle at the end of the menu.

- The choice is stored in `localStorage` under `theme-preference` and persists across pages and sessions.
- Until a manual choice is made, system theme changes are followed in real time.
- Switching is driven by `html[data-theme]` plus `color-scheme`, which controls the theme's `light-dark()` variables; code block variables such as `--highlight-background` are completed in `custom.styl`.
- An inline `<head>` script sets `data-theme` before first paint, so there is no flash.

## Features

- Hexo and NexT responsive blog theme
- A structured learning roadmap for Java, Spring, MySQL, MyBatis, and algorithms
- Categories, tags, archives, RSS, sitemap, and local search
- Article reading time and word count
- Article page views through Busuanzi
- Giscus comments with light/dark theme synchronization
- Manual light/dark toggle that remembers the choice and stays in sync with Giscus
- “Helpful” article feedback stored in browser local storage
- Project showcase page
- Self-hosted Font Awesome, animate.css, medium-zoom, and local search assets
- Mobile layout and reduced-motion accessibility support

## Learning Roadmap

Visit the [learning roadmap](/roadmap/) for an ordered guide to technical notes and interview topics. Each topic is maintained as a separate Markdown post; the roadmap page connects the posts into a study sequence.

## Validation

Before committing or deploying:

```bash
npm run verify
```

The validation checks unresolved merge markers, article metadata, Markdown images, internal links, generated HTML references, required output files, and asset size budgets.

Raster assets (avatar, social cover, favicons) can be recompressed with `python3 tools/optimize-images.py` after changing them.

## GitHub Pages Deployment

This repository uses GitHub Actions to build and deploy Hexo.

The workflow:

1. Checks out `main`.
2. Uses the Node.js version from `.nvmrc`.
3. Runs `npm ci`.
4. Runs `npm run verify`.
5. Disables Jekyll processing with `public/.nojekyll`.
6. Uploads `public/` to GitHub Pages.

For the first deployment, open the repository **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

Push changes to `main` to trigger deployment. Do not maintain `public/` as a manual publishing branch.
