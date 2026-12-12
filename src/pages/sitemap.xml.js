// Lists every page for search engines. Built from the same data as the site, so new projects appear automatically.
import { projects } from '../data/projects.js';

export function GET({ site }) {
  const today = new Date().toISOString().slice(0, 10);
  const paths = ['/', '/work/', '/about/'];
  for (const p of projects) {
    paths.push(`/${p.slug}/`);
    if (p.faq) paths.push(`/${p.slug}/support/`);
    if (p.policy) paths.push(`/${p.slug}/privacy/`);
  }
  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, site).href}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
