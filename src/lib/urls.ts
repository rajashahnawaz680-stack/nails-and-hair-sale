export const BASE = import.meta.env.BASE_URL || '/';
export function withBase(p: string): string {
  const path = p.startsWith('/') ? p.slice(1) : p;
  const b = BASE.endsWith('/') ? BASE : BASE + '/';
  return b + path;
}
export function img(p: string): string { return withBase(p.startsWith('/') ? p.slice(1) : p); }
export function siteUrl(p = '/'): string {
  const s = import.meta.env.SITE || 'https://nails-and-hair-sale.vercel.app';
  return s.replace(/\/$/, '') + (BASE === '/' ? '' : BASE.replace(/\/$/, '')) + p;
}
