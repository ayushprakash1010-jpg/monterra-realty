import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, '..', 'dist');
const BASE_URL = 'https://monterrareality.com';

const template = readFileSync(join(DIST, 'index.html'), 'utf-8');

const routes = [
  {
    path: '/services/',
    out: 'services/index.html',
    title: 'Our Services — Agricultural Land, Construction & Documentation | MONTERRA REALTY',
    description:
      'Explore MONTERRA REALTY services: agricultural land buying and selling, farmhouse plots, civil engineering and construction, second homes, and legal coordination around Karjat and Pali (Raigad).',
  },
  {
    path: '/properties/',
    out: 'properties/index.html',
    title: 'Our Properties — Agricultural Land, Farmhouses & Villas | MONTERRA REALTY',
    description:
      'Explore curated agricultural land, farmhouse plots, ready farmhouses, and weekend villas across Karjat, Pali (Raigad), and nearby Maharashtra destinations.',
  },
  {
    path: '/contact/',
    out: 'contact/index.html',
    title: 'Contact Us — Schedule a Site Visit or Consultation | MONTERRA REALTY',
    description:
      'Connect with MONTERRA REALTY in Mumbai to explore agricultural land, farmhouse plots, construction, and weekend villas in Karjat and Pali (Raigad).',
  },
  {
    path: '/privacy/',
    out: 'privacy/index.html',
    title: 'Privacy Policy & Terms of Use | MONTERRA REALTY',
    description:
      'Learn how MONTERRA REALTY handles enquiry information, consultation consent, and advisory disclaimers for agricultural land, farmhouses, and second homes.',
  },
  {
    path: '/404',
    out: '404.html',
    title: 'Page Not Found | MONTERRA REALTY',
    description:
      'The page you are looking for could not be found. Return to MONTERRA REALTY to explore properties, services, or contact our advisory desk.',
    noindex: true,
  },
];

const escapeAttr = (str) =>
  str
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const replaceMeta = (html, { path, title, description, noindex }) => {
  const canonicalUrl = `${BASE_URL}${path}`;
  const t = escapeAttr(title);
  const d = escapeAttr(description);

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${d}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${t}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${d}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${t}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${d}" />`,
    );

  if (noindex) {
    out = out.replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>');
  }

  return out;
};

for (const route of routes) {
  const dest = join(DIST, route.out);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, replaceMeta(template, route), 'utf-8');
  console.log(`Prerendered ${route.out}`);
}
