# The Beauty Edit — Beauty ideas worth keeping

A premium, fully responsive editorial beauty publication for nail inspiration and hair inspiration, with practical tutorials and beauty guides. Built with Astro, TypeScript and MDX content collections. Static output — no PHP, WordPress or database.

Live (Vercel, current): https://nails-and-hair-sale.vercel.app/
GitHub Pages (after enabling Pages): https://rajashahnawaz680-stack.github.io/nails-and-hair-sale/

## Local setup

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build to dist/
npm run preview    # preview the production build on http://127.0.0.1:4321
```

Requires Node 20+.

## Deploy to GitHub Pages

1. Push this project to `github.com/rajashahnawaz680-stack/nails-and-hair-sale`, branch `main`.
2. In the repo: Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds with `DEPLOY_TARGET=github-pages` (base `/nails-and-hair-sale/`) and deploys `dist/` to Pages.
4. For a future custom domain, add the domain in Pages settings and add a `public/CNAME` file with the domain name.

## Deploy to Vercel

Import the same repo in Vercel, framework preset **Astro**, build command `npm run build`, output directory `dist`. Do **not** set `DEPLOY_TARGET` on Vercel — the default base is `/` and the site is `https://nails-and-hair-sale.vercel.app`.

## Content

- Articles live in `src/content/articles/*.mdx`, with frontmatter: title, description, slug, category (`nails` | `hair` | `trends` | `tutorials` | `journal`), tags (3–8), author, pubDate, updatedDate, cover, coverAlt, readingTime, status, featured, deck, faqs.
- Images live in `public/images/` — see `IMAGE-CREDITS.md` for the licence manifest.
- Social links and newsletter provider are configured in `src/data/site.ts`. Social profiles are empty by default on purpose — do not invent profiles. The newsletter form does not claim success until a real provider is connected.

## Structure

- `src/components/` — SiteHeader, DesktopNavigation, MegaMenu, MobileNavigation, SearchDialog, SavedStories, AnnouncementBar, EditorialHero, FeaturedStory, ArticleCard, CompactArticleCard, CategoryTile, TopicChips, ArticleHeader, ArticleActions, TableOfContents, ArticleGallery, RelatedStories, NewsletterSignup, SiteFooter, Breadcrumbs, AuthorBio, FAQSection, SEOHead.
- `src/layouts/BaseLayout.astro` — head, header, footer, search/saved/share/filter scripts, Pinterest script (loaded once).
- `src/pages/` — home, `/nails/`, `/hair/`, `/trends/`, `/tutorials/`, `/journal/`, `/about/`, `/search/`, `/saved/`, `/topics/[tag]/`, `/articles/[...slug]/`, trust pages, `search-index.json.ts`.
- `src/styles/global.css` — design system: ivory #F8F5F0, paper #FFFDFA, champagne #E7D9CC, dusty rose #C9A99F, mocha #92776A, espresso #302824; Cormorant Garamond headings, DM Sans body.

## Test checklist

See `TEST-CHECKLIST.md`.
