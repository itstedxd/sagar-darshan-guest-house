import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { loadEnv } from 'vite';
import { renderPage } from '../.prerender/page.js';
import { property, rooms } from '../src/property.js';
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

const aiCrawlers = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'PerplexityBot',
  'Google-Extended',
  'GoogleOther',
  'Applebot-Extended',
  'Amazonbot',
  'FacebookBot',
];
const aiRules = aiCrawlers.map((bot) => `User-agent: ${bot}\nAllow: /`).join('\n\n');
await writeFile(
  'dist/robots.txt',
  `User-agent: *\nDisallow:\n\n${aiRules}\n${origin ? `\nSitemap: ${origin}/sitemap.xml\n` : ''}`,
);

if (origin) {
  const lastmod = '2026-12-09';
  const priorities = {
    '/': ['1.0', 'weekly'],
    '/rooms/': ['0.9', 'weekly'],
    '/contact/': ['0.9', 'monthly'],
    '/stay-enquiry/': ['0.9', 'monthly'],
    '/facilities/': ['0.8', 'monthly'],
    '/pilgrim-guide/': ['0.8', 'monthly'],
    '/faq/': ['0.8', 'monthly'],
    '/gallery/': ['0.7', 'monthly'],
    '/privacy-policy/': ['0.4', 'yearly'],
    '/terms/': ['0.4', 'yearly'],
  };
  const urls = Object.keys(pages)
    .map((route) => {
      const [priority, changefreq] = priorities[route] ?? ['0.7', 'monthly'];
      return `  <url>\n    <loc>${origin}${route}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );

  const pageLinks = Object.entries(pages)
    .map(([route, [, heading, desc]]) => `- [${heading}](${origin}${route}): ${desc}`)
    .join('\n');

  const roomSummary = rooms
    .map(({ name, beds, tariff, deposit }) => `- ${name}: ${beds} beds, sea-facing — INR ${tariff.toLocaleString('en-IN')} tariff, INR ${deposit.toLocaleString('en-IN')} deposit (GST extra)`)
    .join('\n');

  const llmsTxt = `# ${property.name}

> Sea-facing guest house in Prabhas Patan, Somnath, Gujarat managed by ${property.manager}, offering four room categories near Shree Somnath Temple.

## Pages

${pageLinks}

## Key Facts

- Property: ${property.name} (${property.alternateName})
- Management: ${property.manager}
- Location: ${property.street}, ${property.locality}, Somnath, Gir Somnath, ${property.region} ${property.postalCode}, India
- Coordinates: ${property.geo.lat}, ${property.geo.lng}
- Check-in / Check-out: 11:00 AM / 10:00 AM
- Price range: ${property.priceRange} (GST and deposit separate)
- Amenities: ${property.amenities.join(', ')}
- Payment methods: ${property.paymentAccepted}

## Room Tariffs

${roomSummary}

## Contact

- Website: ${origin}/
- Phone / WhatsApp: ${property.phoneLabel} (https://wa.me/${property.whatsapp})
- Landline: ${property.landlineLabel}
- Central booking office: ${property.centralPhoneLabel} (8:00 AM to 9:00 PM)
- Booking email: ${property.email}
- Contact email: ${property.contactEmail}
- Directions: ${property.directions}
`;

  const llmsFullTxt = `${llmsTxt}
## Shree Somnath Temple Timings & Pilgrim Information

- Darshan: 6:00 AM to 10:00 PM
- Aarti: 7:00 AM, 12:00 PM (noon), and 7:00 PM
- Temple entry: Free. Phones, cameras, and electronic devices are not permitted inside; cloakroom and shoe house are available.
- Accessibility: Wheelchairs and golf carts listed at the main gate; lift available inside the temple premises.
- Nearby shrines: Ahilyabai Temple, Triveni Ghat, Bhalka Tirth, Geeta Mandir, Dehotsarg Tirth.
- Nearest railway stations: Somnath and Veraval.
- Nearest airport: Diu (onward travel by road).

## Booking & Arrival Policies

- Rooms are not booked or paid directly on the website; submit an enquiry or call ${property.phoneLabel} / ${property.centralPhoneLabel}.
- Carry valid photo ID for every family member and your booking confirmation on arrival.
- Confirmed booking dates cannot be moved; cancellations must be emailed to ${property.email} with booking ID, guest name, registered mobile number, check-in date, and cancellation reason.
- Cradles and extra beds are available on request; confirm charges with reception before arrival.
- Restaurant closes at 11:00 PM.
`;

  await writeFile('dist/llms.txt', llmsTxt);
  await writeFile('dist/llms-full.txt', llmsFullTxt);
} else {
  console.log('Preview build: noindex enabled. Set SITE_URL to the real HTTPS origin for canonical, social image URLs and sitemap.');
}
