# Project context: Max Classes website (2027 cycle)

Read this first before working on the site. It is the short map of what this repo is, how it ships, and what is still open.

## Goal

Make www.maxclasses.com the strongest NEET/JEE coaching site for Jammu, Kashmir and Ladakh in both classic search (Google) and AI answers (ChatGPT, Perplexity, Claude, Google AI Overviews). The site's job is to turn parents and aspirants into enquiries (WhatsApp / phone) for the 2027 batches.

## Audience

- NEET and JEE aspirants (Class 11, Class 12, droppers/repeaters) and their parents.
- Regions: Jammu city first, then Srinagar, Rajouri, Poonch, Doda, Kathua, Udhampur, Anantnag, Baramulla, and Ladakh (Leh, Kargil, Zanskar) as a dedicated segment.
- Trust signals that matter to them: named MBBS selections with colleges, the 25%+ success rate (with its published method), founder-led teaching ("Chemistry by Ashish Sir"), 4.9 star reviews, hostel and winter care for Ladakhi students.

## Tech stack

- Plain static HTML, one shared stylesheet (`css/styles.css`) and one small script (`js/script.js`). No framework, no build step, no package.json.
- Fonts: Google Fonts (Inter, Poppins).
- Hosting: Netlify, configured by `netlify.toml` (publish dir `.`).
- SEO/GEO plumbing: JSON-LD structured data in every page, `sitemap.xml`, `robots.txt` (explicitly allows AI crawlers), `llms.txt` (citable facts for AI engines), canonical tags, Google Search Console verification meta in `index.html`.

## Repo map

| Path | What it is |
|---|---|
| `index.html` | Home: hero, programs, faculty, results, reviews, CTA |
| `about.html`, `contact.html`, `privacy.html`, `reviews.html` | Core pages |
| `rankers.html` | Named MBBS selections; photos in `images/rankers/<year>/` (2024, 2025, 2026) |
| `ladakh.html` | Landing page for Ladakhi aspirants (hostel, winter care, FAQ) |
| `programs/` | 2-year, 1-year, dropper, test series, screen-time plan, plus index |
| `faculty/` | One page per faculty member, plus index |
| `blog/` | Articles; `blog/index.html` lists them |
| `images/branding`, `images/faculty`, `images/ladakh`, `images/rankers` | Assets |
| `llms.txt` | Facts and page list for AI engines; keep in sync with the site |
| `sitemap.xml`, `robots.txt` | Crawl files |
| `netlify.toml` | Build plugins, cache/security headers, pretty-URL rewrites |
| `DEPLOY-GUIDE.md` | Non-technical guide for first deploy and DNS |

## Run and deploy

- **Preview:** open `index.html` in a browser, or run `python3 -m http.server` in the repo root and visit http://localhost:8000 (needed for root-relative links to behave like production).
- **Deploy:** Netlify serves the repo root. Work on a branch, open a PR into `main`, merge, and Netlify publishes `main`.
- **Deploy previews:** Netlify project `subtle-dolphin-3aa3e8` is linked to this repo and posts a preview link on every PR. Check the preview before merging.
- Note: `DEPLOY-GUIDE.md` still describes the older drag-and-drop flow, which skips the `netlify.toml` plugins. Use Git deploys only.

## Conventions

- **Every new page needs:** `<title>`, meta description, canonical URL (`https://www.maxclasses.com/...`), Open Graph tags, JSON-LD, the shared header/footer copied from an existing page, and the WhatsApp CTA (`https://wa.me/919622043332`).
- **When adding a page:** add it to `sitemap.xml`, to `llms.txt` (Core Pages), and to the relevant index page (`blog/index.html`, `programs/index.html`, `faculty/index.html`).
- **Blog posts:** file name is the target keyword in kebab-case, for example `blog/neet-repeater-batch-jammu-2027.html`. Aim at local intent (city + exam + year).
- **Rankers:** photo file name is `firstname-lastname-college.ext` in `images/rankers/<year>/`. Add the student to `rankers.html` and, for new headline numbers, update `index.html` meta, `llms.txt` and any JSON-LD that cites the count.
- **Claims:** keep figures consistent everywhere (22+ NEET 2026 selections, 100+ MBBS alumni, 25%+ success rate, 4.9 stars on 132+ reviews, 15+ years, founded 2010). Change them in all places at once.
- **Privacy:** this repo is public. Never commit student marks, phone numbers, roll numbers or internal result sheets. Only publish names, colleges and photos students have agreed to share.
- Do not commit `.DS_Store` files.

## Open work and ideas

1. **Confirm the custom domain** www.maxclasses.com points at the Git-linked Netlify project (`subtle-dolphin-3aa3e8`), not an older drag-and-drop site, and update `DEPLOY-GUIDE.md` to the Git flow.
2. **Sitemap double source:** `@netlify/plugin-sitemap` regenerates `sitemap.xml` at build time and overwrites the hand-written one. Pick one: keep the plugin and stop editing the file by hand, or drop the plugin.
3. **Sitemap ping plugin is likely a no-op:** Google retired its sitemap ping endpoint in 2023. Rely on Search Console (sitemap submitted once) and Bing Webmaster Tools instead; consider removing `netlify-plugin-submit-sitemap`.
4. **No `404.html`:** the sitemap plugin excludes one, but it does not exist. Add a branded 404 with links to programs and WhatsApp.
5. **Pretty URLs:** `/ladakh`, `/rankers`, `/about`, `/contact`, `/reviews` are rewritten; programs, faculty and blog pages are not. Netlify's "Pretty URLs" setting can cover the rest.
6. **Clean-up:** remove the committed `.DS_Store` files and add a `.gitignore`.
7. **Content cadence:** weekly SEO/GEO packs (blog + Instagram + YouTube + Google Business Profile). Next blog ideas: NEET 2027 syllabus/pattern for J&K students, Srinagar and Rajouri students studying in Jammu, hostel guide near Kacchi Chawni, JEE coaching in Jammu, NEET 2026 results recap.
8. **Results pages:** after each NEET result, add the new year's folder under `images/rankers/`, update `rankers.html` and refresh all headline counts.
9. **Reviews:** consider pulling Google reviews (not only Justdial) into `reviews.html` and the JSON-LD `aggregateRating` once the counts are verified.
