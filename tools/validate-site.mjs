import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = path.join(root, 'source');
const publicDir = path.join(root, 'public');
const failures = [];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(file));
    else files.push(file);
  }
  return files;
}

async function exists(file) {
  try {
    await stat(file);
    return true;
  } catch {
    return false;
  }
}

function cleanUrl(value) {
  const withoutQuery = value.split(/[?#]/, 1)[0];
  try {
    return decodeURIComponent(withoutQuery);
  } catch {
    return withoutQuery;
  }
}

function isExternal(value) {
  return /^(?:https?:|mailto:|tel:|data:|#|\/\/)/i.test(value);
}

function getMetaContent(html, attribute, value) {
  const tag = (html.match(/<meta\b[^>]*>/gi) ?? []).find((item) =>
    new RegExp(`\\b${attribute}\\s*=\\s*["']${value}["']`, 'i').test(item)
  );
  return tag?.match(/\bcontent\s*=\s*["']([^"']*)["']/i)?.[1];
}

function publicPathCandidates(value) {
  const clean = cleanUrl(value);
  if (!clean.startsWith('/')) return [];

  const relative = clean.slice(1);
  const direct = path.join(publicDir, relative);
  if (path.extname(relative)) return [direct];
  return [path.join(direct, 'index.html'), `${direct}.html`];
}

async function hasPublicTarget(value) {
  const candidates = publicPathCandidates(value);
  if (candidates.length === 0) return true;
  for (const candidate of candidates) {
    if (await exists(candidate)) return true;
  }
  return false;
}

function hasFrontMatterField(frontMatter, field) {
  return new RegExp(`^${field}:\\s*\\S`, 'm').test(frontMatter);
}

const sourceFiles = await walk(sourceDir);
const postFiles = sourceFiles.filter((file) => {
  const relative = path.relative(sourceDir, file);
  return relative.startsWith(`_posts${path.sep}`) && file.endsWith('.md');
});

for (const file of sourceFiles.filter((item) => item.endsWith('.md'))) {
  const content = await readFile(file, 'utf8');
  const relative = path.relative(root, file);

  if (/^(<<<<<<<|=======|>>>>>>>)/m.test(content)) {
    failures.push(`${relative}: contains unresolved merge conflict markers`);
  }

  const imagePattern = /!\[[^\]]*\]\(([^)\s]+)(?:\s+['"][^)]*['"])?\)/g;
  for (const match of content.matchAll(imagePattern)) {
    const imageUrl = match[1];
    if (isExternal(imageUrl)) continue;

    const clean = cleanUrl(imageUrl);
    const candidate = clean.startsWith('/')
      ? path.join(publicDir, clean.slice(1))
      : path.resolve(path.dirname(file), clean);
    if (!await exists(candidate)) {
      failures.push(`${relative}: missing image ${imageUrl}`);
    }
  }

  const markdownLinkPattern = /\[[^\]]*\]\(([^)\s]+)(?:\s+['"][^)]*['"])?\)/g;
  for (const match of content.matchAll(markdownLinkPattern)) {
    if (match.index > 0 && content[match.index - 1] === '!') continue;

    const linkUrl = match[1];
    if (isExternal(linkUrl) || !linkUrl.startsWith('/')) continue;
    if (!await hasPublicTarget(linkUrl)) {
      failures.push(`${relative}: missing internal link target ${linkUrl}`);
    }
  }
}

for (const file of postFiles) {
  const content = await readFile(file, 'utf8');
  const relative = path.relative(root, file);
  const frontMatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!frontMatterMatch) {
    failures.push(`${relative}: missing Front Matter`);
    continue;
  }

  const frontMatter = frontMatterMatch[1];
  for (const field of ['title', 'date', 'description', 'categories', 'tags']) {
    if (!hasFrontMatterField(frontMatter, field)) {
      failures.push(`${relative}: missing Front Matter field ${field}`);
    }
  }
}

const permalinks = new Map();
for (const file of postFiles) {
  const content = await readFile(file, 'utf8');
  const relative = path.relative(root, file);
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) continue;
  const frontMatter = match[1];

  const permalink = frontMatter.match(/^permalink:\s*(\S+)/m)?.[1];
  if (permalink) {
    if (/[^\x00-\x7F]/.test(permalink)) {
      failures.push(`${relative}: permalink should be ASCII only (${permalink})`);
    }
    if (permalinks.has(permalink)) {
      failures.push(`${relative}: duplicate permalink also used by ${permalinks.get(permalink)}`);
    }
    permalinks.set(permalink, relative);
  }

  const urlPattern = /^\s+(?:-\s+)?url:\s*(\S+)/gm;
  for (const urlMatch of frontMatter.matchAll(urlPattern)) {
    const url = urlMatch[1];
    if (isExternal(url) || !url.startsWith('/')) continue;
    if (/[^\x00-\x7F]/.test(url)) {
      failures.push(`${relative}: series/related URL should be ASCII only (${url})`);
    }
    if (!await hasPublicTarget(url)) {
      failures.push(`${relative}: series/related URL target is missing ${url}`);
    }
  }
}

const requiredFiles = ['index.html', '404.html', 'favicon.ico', 'robots.txt', 'sitemap.xml', 'atom.xml', 'search.json'];
for (const file of requiredFiles) {
  if (!await exists(path.join(publicDir, file))) {
    failures.push(`public/${file}: generated file is missing`);
  }
}

const assetBudgets = [
  ['avatar/avatar.png', 300],
  ['images/og-cover.png', 300],
  ['favicon.ico', 20],
  ['favicon-32x32.png', 10],
  ['favicon-16x16.png', 5],
];
for (const [file, limitKb] of assetBudgets) {
  const target = path.join(publicDir, file);
  if (!await exists(target)) continue;
  const { size } = await stat(target);
  if (size > limitKb * 1024) {
    failures.push(`public/${file}: ${Math.round(size / 1024)} KB exceeds ${limitKb} KB budget`);
  }
}

if (await exists(publicDir)) {
  const htmlFiles = (await walk(publicDir)).filter((file) => file.endsWith('.html'));
  let blogPostingCount = 0;

  for (const file of htmlFiles) {
    const content = await readFile(file, 'utf8');
    const relative = path.relative(root, file);
    const referencePattern = /(?:href|src)=["']([^"']+)["']/gi;

    for (const match of content.matchAll(referencePattern)) {
      const reference = match[1];
      if (isExternal(reference)) continue;
      if (!reference.startsWith('/')) continue;
      if (!await hasPublicTarget(reference)) {
        failures.push(`${relative}: generated reference is missing ${reference}`);
      }
    }

    const schemas = [];
    const jsonLdPattern = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
    for (const [, json] of content.matchAll(jsonLdPattern)) {
      try {
        schemas.push(JSON.parse(json));
      } catch (error) {
        failures.push(`${relative}: invalid JSON-LD (${error.message})`);
      }
    }

    if (file === path.join(publicDir, 'index.html') && !schemas.some((schema) => schema['@type'] === 'Blog')) {
      failures.push('public/index.html: Blog structured data is missing');
    }

    if (schemas.some((schema) => schema['@type'] === 'Blog' || schema['@type'] === 'BlogPosting')) {
      const ogImage = getMetaContent(content, 'property', 'og:image');
      if (!ogImage?.endsWith('/images/og-cover.png')) {
        failures.push(`${relative}: Open Graph image is missing or incorrect`);
      }
      if (getMetaContent(content, 'name', 'twitter:card') !== 'summary_large_image') {
        failures.push(`${relative}: Twitter large-image card is missing`);
      }
      if (!getMetaContent(content, 'name', 'keywords')?.trim()) {
        failures.push(`${relative}: keywords meta tag is missing or empty`);
      }
    }

    for (const schema of schemas.filter((item) => item['@type'] === 'BlogPosting')) {
      blogPostingCount += 1;
      if (!schema.headline || !schema.description || !schema.image || !schema.author?.name) {
        failures.push(`${relative}: BlogPosting structured data is missing required fields`);
      }
      if (!schema.image?.endsWith('/images/og-cover.png')) {
        failures.push(`${relative}: BlogPosting image is missing or incorrect`);
      }
      if (!schema.datePublished || Number.isNaN(Date.parse(schema.datePublished))) {
        failures.push(`${relative}: BlogPosting datePublished is missing or invalid`);
      }
      if (!schema.dateModified || Number.isNaN(Date.parse(schema.dateModified))) {
        failures.push(`${relative}: BlogPosting dateModified is missing or invalid`);
      }

      const pageId = schema.mainEntityOfPage?.['@id'];
      try {
        const pageUrl = new URL(pageId);
        if (pageUrl.pathname.startsWith('//')) {
          failures.push(`${relative}: BlogPosting URL contains a duplicate slash`);
        }
      } catch {
        failures.push(`${relative}: BlogPosting URL is missing or invalid`);
      }
    }
  }

  if (!await exists(path.join(publicDir, 'images', 'og-cover.png'))) {
    failures.push('public/images/og-cover.png: social sharing image is missing');
  }
  if (blogPostingCount === 0) {
    failures.push('Generated pages: BlogPosting structured data is missing');
  }
}

if (failures.length > 0) {
  console.error('Site validation failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log('Site validation passed.');
