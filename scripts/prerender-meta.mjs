// Runs after `vite build` + the SSR build: writes one HTML file per route with the page's own
// <title>, description, canonical and OG tags, plus the fully rendered page content
// (so crawlers/SEO tools that don't run JavaScript see H1, text and links), and regenerates
// sitemap.xml and robots.txt. The homepage (index.html) is intentionally left untouched.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';

const { render: renderApp } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url));

const dist = new URL('../dist/', import.meta.url).pathname;
const content = JSON.parse(readFileSync(new URL('../src/content/content.json', import.meta.url)));
const template = readFileSync(join(dist, 'index.html'), 'utf8');

// Domain and robots come from the .env file of the build mode, already substituted into index.html.
const SITE_URL = template.match(/<link rel="canonical" href="([^"]+)"/)[1].replace(/\/$/, '');
const noindex = /<meta name="robots" content="noindex/.test(template);

const routes = [
  ...content.pages.map((p) => ({ path: `/${p.slug}`, title: p.metaTitle, description: p.metaDescription, keywords: p.keyword, priority: '0.8' })),
  {
    path: '/blog',
    title: 'Blog: Fachbeiträge zu Steuerstreit & Steuerstrafrecht | KanzleiPel',
    description: 'Fachbeiträge von Rechtsanwalt Uwe Pel zu Haftungsbescheiden, Fördermittelrückforderungen und dem Verhalten gegenüber der Steuerfahndung.',
    priority: '0.7',
  },
  ...content.posts.map((p) => ({ path: `/blog/${p.slug}`, title: p.metaTitle, description: p.metaDescription, keywords: p.keyword, type: 'article', priority: '0.7' })),
  { path: '/impressum', title: 'Impressum | KanzleiPel', description: 'Impressum der Kanzlei Rechtsanwalt Uwe Pel, Oberhausen.', priority: '0.3' },
  { path: '/datenschutz', title: 'Datenschutzerklärung | KanzleiPel', description: 'Datenschutzerklärung der Kanzlei Rechtsanwalt Uwe Pel, Oberhausen.', priority: '0.3' },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function render(route) {
  const url = `${SITE_URL}${route.path}`;
  const meta = (attr, key, value) => [new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), `$1${esc(value)}$2`];
  const replacements = [
    [/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`],
    meta('name', 'description', route.description),
    meta('name', 'keywords', route.keywords ?? ''),
    [/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`],
    meta('property', 'og:type', route.type ?? 'website'),
    meta('property', 'og:title', route.title),
    meta('property', 'og:description', route.description),
    meta('property', 'og:url', url),
    meta('name', 'twitter:title', route.title),
    meta('name', 'twitter:description', route.description),
  ];
  // A function, so "$" in page text is inserted literally rather than read as a backreference
  const appHtml = renderApp(route.path);
  replacements.push([/<div id="root"><\/div>/, () => `<div id="root">${appHtml}</div>`]);
  return replacements.reduce((html, [pattern, value]) => {
    if (!pattern.test(html)) throw new Error(`prerender-meta: ${pattern} not found in index.html`);
    return html.replace(pattern, value);
  }, template);
}

for (const route of routes) {
  const file = join(dist, `${route.path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(route));
}

const today = new Date().toISOString().slice(0, 10);
const urls = [{ path: '/', priority: '1.0' }, ...routes]
  .map((r) => `  <url>\n    <loc>${SITE_URL}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`)
  .join('\n');
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

writeFileSync(
  join(dist, 'robots.txt'),
  noindex ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
);

rmSync(new URL('../dist-ssr/', import.meta.url), { recursive: true, force: true });

console.log(`prerender-meta: ${SITE_URL}${noindex ? ' (noindex)' : ''} – wrote ${routes.length} route files, sitemap.xml, robots.txt`);
