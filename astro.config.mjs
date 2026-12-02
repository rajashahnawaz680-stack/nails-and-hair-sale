import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
const isPages = process.env.DEPLOY_TARGET === 'github-pages';
export default defineConfig({
  site: isPages ? 'https://rajashahnawaz680-stack.github.io' : 'https://nails-and-hair-sale.vercel.app',
  base: isPages ? '/nails-and-hair-sale/' : '/',
  integrations: [mdx()],
  markdown: { shikiConfig: { theme: 'github-light' } },
});
