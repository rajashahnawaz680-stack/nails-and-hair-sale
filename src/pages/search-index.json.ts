import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
export const GET: APIRoute = async () => {
  const all = await getCollection('articles', ({data}) => data.status==='published');
  const items = all.map(p=>({ slug: p.slug, title: p.data.title, description: p.data.description, category: p.data.category, tags: p.data.tags, url: `${import.meta.env.BASE_URL}articles/${p.slug}/` }));
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
};
