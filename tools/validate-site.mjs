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
  return decodeURIComponent(value.split(/[?#]/, 1)[0]);
}

function isExternal(value) {
  return /^(?:https?:|mailto:|tel:|data:|#|\/\/)/i.test(value);
}

function publicPathForUrl(value) {
  const clean = cleanUrl(value);
  if (!clean.startsWith('/')) return null;
  const relative = clean.slice(1);
  const direct = path.join(publicDir, relative);
  if (path.extname(relative)) return direct;
  return path.join(direct, 'index.html');
}

const sourceFiles = await walk(sourceDir);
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
}

const requiredFiles = ['index.html', '404.html', 'robots.txt', 'sitemap.xml', 'atom.xml', 'search.json'];
for (const file of requiredFiles) {
  if (!await exists(path.join(publicDir, file))) {
    failures.push(`public/${file}: generated file is missing`);
  }
}

if (await exists(publicDir)) {
  const htmlFiles = (await walk(publicDir)).filter((file) => file.endsWith('.html'));
  for (const file of htmlFiles) {
    const content = await readFile(file, 'utf8');
    const relative = path.relative(root, file);
    const imagePattern = /<img\b[^>]*\bsrc=["']([^"']+)["']/gi;
    for (const match of content.matchAll(imagePattern)) {
      const imageUrl = match[1];
      const target = publicPathForUrl(imageUrl);
      if (target && !await exists(target)) {
        failures.push(`${relative}: generated image is missing ${imageUrl}`);
      }
    }
  }
}

if (failures.length > 0) {
  console.error('Site validation failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log('Site validation passed.');
