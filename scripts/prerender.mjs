import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { loadEnv } from 'vite';
import { renderPage } from '../.prerender/page.js';
import { pages } from '../src/routes.js';

const { SITE_URL = '' } = loadEnv('production', process.cwd(), 'SITE_');
let origin = '';
if (SITE_URL) {
  const url = new URL(SITE_URL);
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error('SITE_URL must be an HTTPS origin without a path, credentials, query or fragment.');
  }
  origin = url.origin;
}

const template = await readFile('dist/index.html', 'utf8');
for (const route of Object.keys(pages)) {
  const directory = `dist${route}`;
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}index.html`, renderPage(template, origin, route));
}
await writeFile('dist/404.html', renderPage(template, origin, '/404.html'));
await writeFile('dist/robots.txt', `User-agent: *\nDisallow:\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`);
if (origin) {
  const urls = Object.keys(pages).map((route) => `  <url><loc>${origin}${route}</loc></url>`).join('\n');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
} else {
  console.log('Preview build: noindex enabled. Set SITE_URL to the real HTTPS origin for canonical, social image URLs and sitemap.');
}
