const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const excludedHtml = new Set(['google9c9e645fe2de2c71.html']);
const htmlFiles = fs.readdirSync(root)
  .filter((file) => file.endsWith('.html') && !excludedHtml.has(file));
const errors = [];
const titles = new Map();
const canonicals = new Map();

function fail(file, message) {
  errors.push(`${file}: ${message}`);
}

function getMeta(html, key, attribute = 'name') {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  const tag = tags.find((item) => new RegExp(`${attribute}=["']${key}["']`, 'i').test(item));
  return tag?.match(/\bcontent=["']([^"']*)["']/i)?.[1] || '';
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  const description = getMeta(html, 'description');
  const canonical = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i)?.[1]
    || html.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["'][^>]*>/i)?.[1];
  const h1Count = (html.match(/<h1\b/gi) || []).length;

  if (!title) fail(file, 'missing title');
  else if (titles.has(title)) fail(file, `duplicate title also used by ${titles.get(title)}`);
  else titles.set(title, file);
  if (!description) fail(file, 'missing meta description');
  if (!canonical) fail(file, 'missing canonical URL');
  else if (canonicals.has(canonical)) fail(file, `duplicate canonical also used by ${canonicals.get(canonical)}`);
  else canonicals.set(canonical, file);
  if (!getMeta(html, 'og:title', 'property')) fail(file, 'missing Open Graph title');
  if (!getMeta(html, 'og:description', 'property')) fail(file, 'missing Open Graph description');
  if (!getMeta(html, 'og:url', 'property')) fail(file, 'missing Open Graph URL');
  if (h1Count !== 1) fail(file, `expected one H1, found ${h1Count}`);

  const ids = new Set(Array.from(html.matchAll(/\bid=["']([^"']+)["']/gi), (match) => match[1]));
  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
    const value = match[1];
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) continue;
    const [rawPath, fragment = ''] = value.split('#', 2);
    const pathname = rawPath.split('?')[0];
    if (fragment && !pathname && !ids.has(fragment)) fail(file, `missing fragment #${fragment}`);
    if (pathname) {
      const target = path.resolve(root, pathname.startsWith('/') ? `.${pathname}` : pathname);
      if (!target.startsWith(`${root}${path.sep}`) && target !== root) {
        fail(file, `local URL escapes site root: ${value}`);
        continue;
      }
      const targetFile = fs.existsSync(target) && fs.statSync(target).isDirectory()
        ? path.join(target, 'index.html')
        : target;
      if (!fs.existsSync(targetFile)) {
        fail(file, `missing local target: ${value}`);
      } else if (fragment && targetFile.endsWith('.html')) {
        const targetHtml = fs.readFileSync(targetFile, 'utf8');
        const targetIds = new Set(Array.from(targetHtml.matchAll(/\bid=["']([^"']+)["']/gi), (item) => item[1]));
        if (!targetIds.has(fragment)) fail(file, `missing target fragment ${value}`);
      }
    }
  }

  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt=["'][^"']*["']/i.test(match[0])) fail(file, 'image missing alt text');
  }

  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(match[1]);
    } catch {
      fail(file, 'invalid JSON-LD');
    }
  }
}

const expectedSitemap = new Set(htmlFiles
  .filter((file) => file !== 'privacy.html')
  .map((file) => file === 'index.html' ? 'https://kabro300200-coder.github.io/' : `https://kabro300200-coder.github.io/${file}`));
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const sitemapUrls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
for (const url of expectedSitemap) {
  if (!sitemapUrls.includes(url)) fail('sitemap.xml', `missing ${url}`);
}
for (const url of sitemapUrls) {
  if (!expectedSitemap.has(url)) fail('sitemap.xml', `unexpected or fragment URL ${url}`);
}

if (errors.length) {
  console.error(errors.map((error) => `✗ ${error}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked ${htmlFiles.length} pages, ${sitemapUrls.length} sitemap URLs, local links, metadata and JSON-LD.`);
}
