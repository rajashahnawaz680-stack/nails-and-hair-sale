import { getCollection } from 'astro:content';
import { ALL_TOPICS } from '../data/topics';
import type { APIRoute } from 'astro';
const staticRoutes = ['','nails/','hair/','trends/','tutorials/','journal/','about/','search/','saved/','editorial-policy/','corrections/','contact/','privacy/','terms/','affiliate-disclosure/'];
export const GET: APIRoute = async () => {
  const site = (import.meta.env.SITE || 'https://nails-and-hair-sale.vercel.app').replace(/\/$/,'');
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/,'');
  const prefix = site + base;
  const articles = await getCollection('articles', ({data}) => data.status==='published');
  const tags = [...new Set([...articles.flatMap(p=>p.data.tags), ...ALL_TOPICS])];
  const urls = [
    ...staticRoutes.map(r=>`${prefix}/${r}`),
    ...articles.map(p=>`${prefix}/articles/${p.slug}/`),
    ...tags.map(t=>`${prefix}/topics/${t}/`),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
