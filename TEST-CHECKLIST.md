# Test checklist — The Beauty Edit

Run `npm run build` first. It must pass with no errors. Then `npm run preview` and check:

## Routes (all must return 200, not 404)
- [ ] `/` — homepage, sections in order: announcement, header/nav, hero, chips, Editor's Selection, Nail Edit, Nail collection, Hair Edit, Browse hairstyles, Trending Now, Tutorials, Journal, Inspiration to Save, Newsletter, Footer
- [ ] `/nails/` — breadcrumbs, H1, lead article, chips, latest grid, editor's picks, subcategory grid, seasonal feature, tutorials, FAQs, load-more
- [ ] `/hair/` — same structure as Nails, hair content
- [ ] `/trends/` `/tutorials/` `/journal/` `/about/`
- [ ] At least 3 article pages, e.g. `/articles/almond-french-tips/`, `/articles/modern-bob-haircut/`, `/articles/balayage-guide/`
- [ ] Trust pages: `/editorial-policy/` `/corrections/` `/contact/` `/privacy/` `/terms/` `/affiliate-disclosure/`
- [ ] `/search/` `/saved/` `/topics/almond/` `/topics/bob/`
- [ ] `/sitemap.xml`, `/robots.txt`

## Interactions
- [ ] Desktop mega-menus for Nails and Hair open on hover/focus and links work
- [ ] Mobile drawer opens, Nails/Hair expand, links work
- [ ] Search overlay (header button) searches titles/descriptions/categories/tags; `/search/?q=almond` returns results
- [ ] Category filters on `/nails/` and `/hair/` filter cards; no duplicate-content URLs are created by filters
- [ ] Load more reveals extra articles
- [ ] Save Story persists across reload (localStorage `tbe-saved`); Saved page lists saved stories
- [ ] Copy Link copies the article URL; Share uses Web Share or copies the link
- [ ] Pinterest Save buttons present on articles and Inspiration to Save; Pinterest script loaded once
- [ ] Newsletter form does NOT claim success — it explains that no provider is connected yet

## Responsive / accessibility
- [ ] Layouts at 360, 390, 768, 1024, 1440 px — no horizontal overflow, readable type, tap targets usable
- [ ] One H1 per page, logical heading order, alt text on images, visible focus, keyboard access to menus/dialogs
- [ ] Reduced-motion preference respected; hero image is not lazy-loaded, below-fold images are

## Content / SEO
- [ ] No lorem ipsum, no empty sections, no dead internal links, no broken image paths
- [ ] Unique titles and meta descriptions per page; canonical, Open Graph and JSON-LD present
- [ ] No invented quotes, qualifications, medical claims, fake metrics or expert reviews
- [ ] Image credits in IMAGE-CREDITS.md
