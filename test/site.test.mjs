import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { test } from 'node:test';
import { property, rooms } from '../src/property.js';
import { pages, pagePath } from '../src/routes.js';
import { roomPhotos, roomViews } from '../src/room-photos.js';

const routes = Object.keys(pages);
const html = Object.fromEntries(await Promise.all(routes.map(async (route) => [route, await readFile(`dist${route}index.html`, 'utf8')])));
const robots = await readFile('dist/robots.txt', 'utf8');
const root = html['/'];
const schema = (document) => JSON.parse(document.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);

test('all eight pages are prerendered and connected by real links', () => {
  const titles = new Set();
  for (const route of routes) {
    const document = html[route];
    assert.equal(document.match(/<h1\b/g)?.length, 1, route);
    assert.doesNotMatch(document, /<!--page-(?:head|body)-->|(?:https?:)?\/\/[^"\s]*somnath\.org/i);
    titles.add(document.match(/<title>([^<]+)<\/title>/)[1]);
    for (const [, href] of document.matchAll(/href="(\/(?!\/)[^"#]*)"/g)) {
      const path = href.split('?')[0];
      if (!/\.[a-z]+$/i.test(path)) assert.ok(pagePath(path), `${route} links to ${href}`);
    }
    if (!['/faq/', '/privacy-policy/', '/terms/'].includes(route)) assert.ok(document.includes(`href="${route}" aria-current="page"`), route);
    assert.ok(root.includes(`href="${route}"`), route);
  }
  assert.equal(titles.size, routes.length);
});

test('rooms, booking desk and pilgrim information are present without JavaScript', () => {
  for (const room of rooms) {
    const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;
    assert.ok(html['/rooms/'].includes(`>${room.name}</a></th><td>${room.beds}</td><td>${rupees(room.tariff)}</td><td>${rupees(room.deposit)}</td>`));
  }
  for (const url of [property.directions.replaceAll('&', '&amp;'), `tel:${property.phone}`, `mailto:${property.email}`]) {
    assert.ok(html['/contact/'].includes(`href="${url}"`));
  }
  assert.match(html['/facilities/'], /valid photo ID/);
  assert.match(html['/pilgrim-guide/'], /Triveni Ghat/);
  assert.match(html['/stay-enquiry/'], /does not reserve a room or take payment/);
  assert.match(html['/faq/'], /How do I cancel a confirmed stay/);
});

test('preview and release indexing directives agree on every route', async () => {
  const origin = root.match(/rel="canonical" href="(https:\/\/[^\s"/]+)\/"/)?.[1];
  assert.match(robots, /User-agent: \*\r?\nDisallow:\r?\n/);
  if (origin) {
    assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
    const sitemap = await readFile('dist/sitemap.xml', 'utf8');
    assert.deepEqual(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url), routes.map((route) => `${origin}${route}`));
  } else {
    assert.doesNotMatch(robots, /Sitemap:/);
    assert.ok(!(await readdir('dist')).includes('sitemap.xml'));
  }
  for (const [route, document] of Object.entries(html)) {
    assert.match(document, /name="description" content="[^"]+"/);
    if (origin) {
      const url = origin + route;
      assert.ok(document.includes(`rel="canonical" href="${url}"`));
      assert.ok(document.includes(`property="og:url" content="${url}"`));
      assert.ok(document.includes(`property="og:image" content="${origin}/images/guest-house-social.jpg"`));
      assert.doesNotMatch(document, /noindex/);
      if (route !== '/') assert.equal(schema(document).itemListElement[1].item, url);
    } else {
      assert.match(document, /content="noindex,follow"/);
      assert.doesNotMatch(document, /rel="canonical"/);
    }
  }
  assert.match(await readFile('dist/404.html', 'utf8'), /noindex,follow/);
});

test('lodging structured data matches property facts and does not mislabel landmark photos', () => {
  const lodging = schema(root);
  assert.equal(lodging['@type'], 'LodgingBusiness');
  assert.equal(lodging.name, property.name);
  assert.equal(lodging.telephone, property.phone);
  assert.equal(lodging.address.streetAddress, property.street);
  assert.equal(lodging.hasMap, property.directions);
  assert.ok(!('aggregateRating' in lodging));
  if (lodging.url) assert.equal(lodging.image, `${lodging.url}images/guest-house-exterior.webp`);
  else assert.ok(!('image' in lodging));
});

test('gallery and hero serve local responsive assets below 200KB', async () => {
  assert.match(root, /<img[^>]+src="\/images\/guest-house-exterior.webp"[^>]+width="1250" height="833" fetchPriority="high"/i);
  assert.match(html['/gallery/'], /<img[^>]+src="\/images\/bhalka-tirth.webp" alt="Exterior/);
  for (const name of await readdir('dist/images')) assert.ok((await stat(`dist/images/${name}`)).size < 200_000, name);
});

test('expanded pages expose practical content and working in-site section references', () => {
  for (const [route, text] of Object.entries({
    '/': 'Before travelling to Somnath', '/rooms/': 'What to confirm before booking',
    '/facilities/': 'Halls and group visits', '/pilgrim-guide/': 'Somnath and the Jyotirlinga tradition',
    '/gallery/': 'Around the guest house', '/contact/': 'Who to call',
    '/stay-enquiry/': 'What happens after you enquire', '/faq/': 'Which station should I use for the guest house?',
  })) assert.ok(html[route].includes(text), route);
  for (const [route, document] of Object.entries(html)) {
    for (const [, target, anchor] of document.matchAll(/href="(\/[^"#]*)?#([a-z0-9-]+)"/g)) {
      assert.ok(html[target || route]?.includes(`id="${anchor}"`), `${route}: ${target || ''}#${anchor}`);
    }
  }
});

test('configured room photos are local, labeled, and linked to the matching room', async () => {
  if (Object.keys(roomPhotos).length === 0) {
    for (const room of rooms) assert.doesNotMatch(html['/rooms/'], new RegExp(`<h2>${room.name}</h2><figure`));
  }
  for (const [slug, { src, alt, width, height, srcSet }] of Object.entries(roomPhotos)) {
    assert.ok(rooms.some(({ name }) => name.toLowerCase().replaceAll(' ', '-') === slug), slug);
    assert.ok(alt?.trim() && width > 0 && height > 0, slug);
    for (const url of [src, ...(srcSet?.split(',').map((candidate) => candidate.trim().split(/\s+/)[0]) ?? [])]) {
      assert.match(url, /^\/images\/[a-z0-9/_-]+\.(?:webp|avif|jpe?g|png)$/i);
      assert.ok((await stat(`dist${url}`)).isFile());
    }
    for (const route of ['/', '/rooms/', '/gallery/']) assert.ok(html[route].includes(`src="${src}"`), route);
    assert.ok(html['/gallery/'].includes(`href="/rooms/#${slug}"`));
  }
});

test('official room views render locally without implying a room category', async () => {
  assert.equal(roomViews.length, 4);
  for (const { src, alt, caption, width, height } of roomViews) {
    assert.ok((await stat(`dist${src}`)).isFile());
    for (const route of ['/rooms/', '/gallery/']) {
      assert.ok(html[route].includes(`src="${src}" width="${width}" height="${height}" alt="${alt}"`));
      assert.ok(html[route].includes(`<figcaption>${caption}</figcaption>`));
      assert.match(html[route], /does not identify which tariff category each photo shows/);
    }
  }
  assert.equal(roomViews.filter(({ src }) => root.includes(`src="${src}"`)).length, 2);
});

test('every page has a footer with reception details and ways to plan a stay', () => {
  for (const [route, document] of Object.entries(html)) {
    const footer = document.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1];
    assert.ok(footer, route);
    for (const link of ['/rooms/', '/faq/', '/stay-enquiry/', '/privacy-policy/', '/terms/', '/gallery/#photo-credits', `tel:${property.phone}`, `tel:${property.centralPhone}`]) {
      assert.ok(footer.includes(`href="${link}"`), `${route}: ${link}`);
    }
    assert.ok(footer.includes(property.street));
  }
});

test('homepage pairs the property with three direct actions and keeps the full table on Rooms', () => {
  const intro = root.match(/<section[^>]*class="wrap home-intro"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(intro?.includes('/images/guest-house-exterior.webp'));
  for (const href of ['/stay-enquiry/', '/rooms/', '/contact/#map']) assert.ok(intro.includes(`href="${href}"`));
  assert.doesNotMatch(root, /<table\b/);
  assert.match(html['/rooms/'], /<caption>Published tariffs and separate deposits/);
  assert.ok(root.indexOf('Published room tariffs') < root.indexOf('Before travelling to Somnath'));
});

test('full SEO and GEO assets: rich JSON-LD, AI crawlers, hreflang, and llms.txt', async () => {
  const allSchemas = (document) => Array.from(
    document.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g),
    ([, json]) => JSON.parse(json),
  );
  for (const [route, document] of Object.entries(html)) {
    const blocks = allSchemas(document);
    assert.ok(blocks.length >= 1, route);
    assert.ok(document.includes('property="og:site_name"'), route);
    assert.ok(document.includes('name="geo.region" content="IN-GJ"'), route);
  }
  const homeSchemas = allSchemas(root);
  assert.equal(homeSchemas[0].geo['@type'], 'GeoCoordinates');
  assert.equal(homeSchemas[0].makesOffer.length, rooms.length);
  assert.ok(homeSchemas.some((s) => s['@type'] === 'WebSite'));
  assert.ok(allSchemas(html['/faq/']).some((s) => s['@type'] === 'FAQPage' && s.mainEntity.length === 11));
  assert.ok(allSchemas(html['/rooms/']).some((s) => s['@type'] === 'OfferCatalog'));
  assert.ok(allSchemas(html['/contact/']).some((s) => s['@type'] === 'ContactPage'));
  assert.ok(allSchemas(html['/pilgrim-guide/']).some((s) => s['@type'] === 'Article'));
  assert.ok(allSchemas(html['/gallery/']).some((s) => s['@type'] === 'ImageGallery'));

  for (const bot of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended']) {
    assert.ok(robots.includes(`User-agent: ${bot}\nAllow: /`), bot);
  }
  const llms = await readFile('dist/llms.txt', 'utf8');
  const llmsFull = await readFile('dist/llms-full.txt', 'utf8');
  assert.ok(llms.startsWith(`# ${property.name}`));
  assert.ok(llms.includes(property.phoneLabel));
  assert.ok(llmsFull.includes('Shree Somnath Temple Timings'));
});
