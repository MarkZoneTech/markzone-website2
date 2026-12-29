# MarkZone Website Playbook

The single reference for updating markzonetech.com: adding a product or service, publishing blog posts, and keeping design and SEO consistent. Company facts always come from the approved **MarkZone Master File**. If a fact is not there, ask Fadi before publishing it.

## 1. Stack & settings

| Item | Setting |
|---|---|
| Framework | Astro 5, fully static (every page is pre-rendered HTML) |
| Repo | `MarkZoneTech/markzone-website2`, branch `main` |
| Hosting | Cloudflare Worker `markzone-website2` (static assets). Every push to `main` rebuilds in about a minute |
| Test URL | `markzone-website2.markzone-computers.workers.dev` (until launch) |
| Domain | `markzonetech.com`; DNS at Hostinger |
| Cloudflare config | `wrangler.jsonc`: custom 404 page, no trailing slashes |
| Headers / redirects | `public/_headers` (caching, security), `public/_redirects` (old site URLs → new, 301) |
| Build | `npm run build` → `dist/`; Node 22 |
| Backend | None on the marketing site. The Growth Partner portal and admin stay on the Lovable project |

## 2. Where things live

| What | File |
|---|---|
| Company facts: phone, email, address, hours, credentials, Google rating and Maps link | `src/data/site.ts` |
| Homepage app cards (EN) | `src/data/site.ts` → `APPS` |
| Product pages (EN) | `src/data/products.ts` |
| Product pages (AR) | `src/data/products.ar.ts` |
| Homepage copy (EN + AR) | `src/i18n/home.ts` |
| Page templates | `src/components/` (`Home`, `ProductPage`, `BlogPost`, `PageHero`, `ServiceBody`, `Faq`, `Cta`, `Legal`) |
| Other pages | `src/pages/*.astro` (EN) and `src/pages/ar/*.astro` (AR) |
| Layout: header, footer, SEO head, business schema | `src/layouts/Base.astro` |
| Design tokens | `src/styles/global.css` |
| Blog posts | `src/content/blog/en/<slug>.md` and `src/content/blog/ar/<slug>.md` |
| Blog Manager config | `public/admin/config.yml` |
| Images | `public/img/` (logos, `screens/` app screenshots, `blog/` covers, `blog/ar/` Arabic covers) |
| Source screenshots (not published) | `assets-src/` |

## 3. Design system (MarkZone Branding)

- **Colours** (MarkZone Branding Kit, approved 8 Oct 2026; tokens in `src/styles/global.css`):
  - Navy `#003C87` (primary), with `#002A63` (shade) and `#1F5395` (lift) for gradients.
  - Teal `#00A5A5` (secondary), `#007777` for small teal text on light backgrounds, `#80D2D2` for small labels on navy.
  - Orange `#F07800` is the accent: buttons, highlights and key numbers only, one accent moment per page, dark text `#1A1A1A` on it. Never for body text.
  - Price colour `#B35600` (darker orange for contrast).
  - Text `#1A1A1A`; backgrounds white and `#F2F4F7`. Gold is not a MarkZone colour (only ZainaApp / TexPOS).
- **Fonts** (self-hosted via @fontsource): English Montserrat (700 headlines, 600 subheads, 400 body); Arabic Almarai (800 headlines, 700 headings, 400 body). Fallbacks Arial / Tahoma.
- **Logos:** official kit files only (`public/img/brand/`, `mz-logo.webp` colour, `mz-logo-rev.webp` white on navy). Never stretch, recolour, outline or recreate. Clear space = height of the "M".
- **Footer standard:** DED Licence No. 1574303 · Mohammed Bin Rashid Establishment for SME Development — Member; markzonetech.com · +971 50 655 2181; Instagram @markzone.ae · TikTok @markzonetech. No VAT/TRN, no tool or platform names, no ownership wording (no "Emirati Management").
- **Product sub-brands** keep their own identity on their pages and cards:
  - OxPOS: orange `#DF7F36`.
  - ZainaApp: gold `#B8862F` on black.
  - TexPOS: gold `#BF9B30` and ink `#0F121C`, "Heritage Bespoke".
- **Look and feel:**
  - Navy gradient heroes with a subtle orbit and check-mark motif.
  - Rounded cards (16–20px corners).
  - Real app screenshots in browser or phone frames, never stock icons as the main visual.
- **Calls to action:**
  - WhatsApp is the primary action (orange button plus a floating WhatsApp button).
  - Call is the secondary action.
- **Arabic pages** are fully right-to-left. Phone numbers, prices and the licence line are forced left-to-right. App names stay in Latin letters, with Western digits.
- **Screenshots:**
  - Blur any real customer names or phone numbers.
  - Never show zero-sales dashboards, TRN or settings screens, or payment-provider names.

## 4. Content rules (from the Master File)

- **Tagline:** "Organize your business. Grow your sales." / «نظّم شغلك.. وكبّر مبيعاتك»
- **Credentials line, used exactly:** `DED Licence No. 1574303 · Mohammed Bin Rashid Establishment for SME Development — Member`
- **Contact details:**
  - fadi.abouzoor@markzonetech.com · +971 50 655 2181 · @markzone.ae
  - Office 188-101, Naif, Deira, Dubai.
  - Google Maps: https://maps.app.goo.gl/su4aQJoSjxrueqig9
- **Support hours:** WhatsApp daily 10 AM – 10 PM, Sunday off. Never say "24/7".
- **Pricing:**
  - MarkZone Manager (page `/markzone-manager`, approved Dec 2026): plans start at 2,000 AED for the first year, then 500 AED/year. Copy in `src/data/manager.ts`.
    - Plans and add-ons: `src/data/manager-plans.ts`. Every feature explained: `src/data/manager-features.ts`. MarkZone WMS page `/markzone-wms`: `src/data/wms.ts`. Published 24 Dec 2026 on Fadi's decision.
  - OxPOS and ZainaApp: 1,500 AED including first-year maintenance, then 500 AED/year.
    - ZainaApp features, "What's new" and desktop app text: `src/data/zaina-features.ts` (EN + AR together). Customer messages go out from the salon's **own** WhatsApp / SMS / email accounts: always say so, never "automatic on WhatsApp" alone.
    - ZainaApp screenshots (`public/img/screens/zaina-*.webp`, Arabic ones end in `-ar`) are the real app with made-up salon data.
  - TexPOS: 1,000 AED first year, then 500 AED/year.
  - Websites: "From 1,000 AED" / «من 1,000 درهم» (approved 11 Oct 2026). Prices are not standard: the final price depends on requirements and website type, quoted on WhatsApp. A .com domain is included at normal domain rates (3 suggested names; custom domains extra). Yearly fee 500 AED covers hosting and maintenance; domain renewal is separate. Free consultation before building.
  - Custom software and mobile apps: "Quote on request" / «عرض الأسعار». No starting-from price; priced per project after a free consultation.
  - TexPOS may state "under 3 AED a day in the first year" (1,000 AED ÷ 365). Other per-day or per-month price lines need Fadi's approval per material.
- **Free trial:** a free 1-hour trial on a Zoom call, for the ready-made apps only (approved by Fadi, 3 Oct 2026). Do not describe it as a self-serve trial.
- **Free consultation** (approved 11 Oct 2026): for websites, custom software and mobile apps. Never mix it up with the free trial.
- **Timelines:** setup 45 min – 2 hrs, websites within 2 weeks, custom software from about 2 months, mobile apps = the web app build time plus 1 extra month.
- **Numbers:** 400+ businesses since 2019; 15+ on the new-generation apps; all 7 emirates, including Al Ain; Google rating 4.5★ from 27 reviews (set in `src/data/site.ts`).
- **Never publish:**
  - Track A/B/C/D. E-invoicing is mentioned only for MarkZone Manager, where it is available (confirmed by Fadi, 9 Dec 2026): sent through an accredited service provider. Never claim it for another app before it is implemented there.
  - Rent-a-Wheel, Vela, Jusoor, or competitor names.
  - The tools or platforms behind the apps (say "proprietary cloud platform, 100% developed in-house").
  - Ownership structure, offline mode, app-store apps, or online card payments for ZainaApp.
  - Invented statistics, clients or testimonials, and fake ratings in structured data.
- **Hardware** appears only as "Compatible hardware available", except in the POS packages (`src/data/packages.ts`, pages under `/packages`, approved 11 Dec 2026), which name the devices and prices. Add-on devices and their prices are public (11 Dec 2026, `ADDONS`); the label printer is confirmed with OxPOS only, so keep it off the starter pages. Never mention Tamara. Starter packages: never name the third-party app or call it ours, no card payment claims, no accessory prices. Approved search phrase (11 Dec 2026): "free subscription app" / «تطبيق باشتراك مجاني», always with "third-party" and the app limits nearby; main page `/free-subscription-pos-app` (EN + AR).
- **Coming Soon** (exact label, «قريباً» in Arabic): MadaPOS (restaurants & cafés) and AqarOS (real estate agencies).
- **Growth Partner:** the reward amount stays hidden ("we'll share the current partner terms").
- **Product track-record numbers** stay off the product pages.
- **Arabic:** customer-facing copy in Emirati dialect. Exceptions: Privacy and Terms are in formal Arabic.
- **Arabic terms:** consignment = «بضاعة الأمانة»; quote on request = «عرض الأسعار».

## 5. SEO standards (every page)

- **Title:** at most 65 characters, with the main keyword first and "| MarkZone" or "| ماركزون" when it fits.
- **Meta description:** 70–160 characters.
- **Headings:** exactly one H1.
- **Links in the page head:**
  - A canonical link to `https://markzonetech.com/<path>`, without a trailing slash.
  - hreflang `en-AE`, `ar-AE` and `x-default` whenever an English/Arabic pair exists. Arabic pages live under `/ar/...` with the same slug.
- **Social preview:** Open Graph and Twitter tags (defaults to `/img/og-default.jpg`).
- **Structured data:**
  - `LocalBusiness` sitewide (address, hours Mon–Sat 10:00–22:00, 7 emirates, Instagram and Google Maps links).
  - `SoftwareApplication` with an AED offer on product pages.
  - `Service` on the service pages.
  - `FAQPage` wherever there are FAQs.
  - `BreadcrumbList` on inner pages.
  - `BlogPosting` on posts.
  - **Never include `aggregateRating`.**
- **Images:** every image has alt text, WebP format, and explicit width and height.
- **Sitemap and robots:** the sitemap is automatic (`/sitemap-index.xml`, with language pairs). `robots.txt` blocks `/admin` only.
- **Old URLs:** when a page is renamed or removed, add a 301 in `public/_redirects`.

## 6. Adding a new product (checklist)

1. Confirm the product details in the Master File: audience, problem, features, platform, price, and screenshots allowed.
2. Add the product to `src/data/products.ts` (EN) and `src/data/products.ar.ts` (AR), including SEO title and description, features, FAQ and screenshots.
3. Add a card to `APPS` in `src/data/site.ts` and the matching copy in `src/i18n/home.ts` under `apps` (EN and AR).
4. Add the logo and screenshots under `public/img/` (WebP, compressed, personal data blurred).
5. Add it to the footer "Apps" list in `src/layouts/Base.astro`, and to the blog `product` options (`src/content.config.ts` and `public/admin/config.yml`).
6. If it was "Coming Soon", remove it from `coming-soon.astro` (EN and AR) and redirect `/coming-soon#slug` visitors via the new page links.
7. Build, run `python3 scripts/audit.py`, check the pages on the test URL, then get Fadi's approval.

## 6b. Landing pages (business-type and city pages)

Copy for these lives in `src/data/landing.ts` (EN + AR side by side), rendered by `src/components/LandingPage.astro`. Routes: `src/pages/[group]/[slug].astro` (and `ar/`), plus `madapos.astro`. To add one, add an entry to `LANDINGS` using only Master File facts (reuse the shared answers at the top), then build and run the audit. Current pages: OxPOS for supermarkets, garment & fashion stores, cosmetics shops, consignment stores; ZainaApp for salons & barbershops; MadaPOS Coming Soon (no price or date announced); Websites for Dubai, Sharjah & Ras Al Khaimah (copy also covers all 7 emirates, including Al Ain). Product-page audience chips link to them.

## 6c. Downloads page

- MarkZone Manager: change version, file, size, date and link in `src/data/downloads.ts`.
- ZainaApp desktop: nothing to change by hand. The page asks `/downloads/zainaapp.json` (in `worker/index.ts`), which reads `https://updates.zainaapp.com/desktop/latest.json`. Until that file exists the page shows "coming soon"; once it does, the Windows button (and Mac, when published) appears with the version within a few minutes.

## 7. Adding a new service

Create `src/pages/<service>.astro` and `src/pages/ar/<service>.astro` from the Websites page pattern (`PageHero`, then `ServiceBody`, then `Faq`, then `Cta`), with `Service` and `FAQPage` schema. Then add it to the nav and footer in `Base.astro`, and to the homepage `services` in `src/i18n/home.ts`.

## 8. Blog

- **Blog Manager** (`/admin`): sign in with a GitHub fine-grained token (Contents: read and write on this repo only). There are two collections: **Blog — English** and **Blog — Arabic (Emirati dialect)**.
- **Pairing translations:** English and Arabic versions must use the **same slug** so they link as translations, with hreflang and the language switcher.
- **Front-matter fields:**
  - Required: `title`, `description` (70–160 characters), `date`, `category`, `product`.
  - Optional: `updated`, `cover`, `coverAlt`, `faq[]` and `draft`.
  - Categories: `retail-tips`, `salon-business`, `business-growth`, `technology`, `markzone-news`, `tutorials`, `e-invoicing-in-emirates` (the E-Invoicing in Emirates series: facts only from Ministry of Finance / FTA sources, a Sources list at the end of each post, short sections so each post can become a video).
  - The `product` field sets the side box: `oxpos`, `zainaapp`, `texpos`, `websites`, `custom-software` or `none`.
- **Writing standard:**
  - 600–1,000 words, with `##` section headings and practical, non-salesy advice.
  - 2–3 internal links to product or service pages (`/ar/...` links in Arabic posts).
  - 2–3 FAQs, and one WhatsApp call to action at the end.
  - Only Master File facts; no invented statistics; no legal or tax advice (point to official sources).
- **Covers:** 1200×630. If none is uploaded, run `python3 scripts/make-covers.py` (English) and `python3 scripts/make-covers-ar.py` (Arabic) to generate branded covers; otherwise the default cover is used.
- **When editing an old post,** change `updated` to today's date.
- **Automatic for every post:** RSS (`/rss.xml`), category pages, related posts, and BlogPosting/FAQ schema.
- **Retired old posts** redirect in `public/_redirects`. Never reuse a retired slug.

## 7a. Arabic search words (Google Keyword Planner, UAE, Dec 2026)

Use the words people type in the title, H1, first sentence and one question. Keep the rest in Emirati dialect. Slogans go in the small line above the H1, never in the H1.

| Page | Main words |
|---|---|
| `/ar` | برنامج كاشير، برنامج محاسبة، برنامج مخازن |
| `/ar/oxpos` | نظام نقاط البيع، برنامج كاشير، برنامج مبيعات ومخازن |
| `/ar/packages` | جهاز كاشير، جهاز نقاط البيع |
| `/ar/markzone-manager` | برنامج محاسبة، برنامج محاسبي، برنامج حسابات ومخازن، برنامج رواتب WPS، الفوترة الإلكترونية |
| `/ar/markzone-wms` | نظام إدارة المستودعات، برنامج إدارة المخازن، جرد المخزون، وارد ومنصرف |
| `/ar/zainaapp` | برنامج إدارة الصالونات، برنامج حجز مواعيد |
| `/ar/texpos` | برنامج خياطة |
| `/ar/oxpos/*` | برنامج كاشير لمحلات (النوع)، برنامج بضاعة الأمانة |
| `/ar/zainaapp/salons-and-barbershops` | برنامج صالون حلاقة، صالون نسائي |
| `/ar/packages/*` | جهاز كاشير، جهاز نقاط بيع |
| `/ar/madapos` (coming soon) | برنامج كاشير للمطاعم، نظام كاشير للمطاعم |
| `/ar/coming-soon` (AqarOS) | برنامج إدارة عقارات |
| `/ar/websites` | تصميم موقع إلكتروني، إنشاء موقع إلكتروني، شركة تصميم مواقع في دبي |
| `/ar/mobile-apps` | شركة تصميم تطبيقات، تصميم تطبيقات الجوال، برمجة تطبيقات |
| `/ar/custom-software` | شركة برمجة في دبي، برمجة برامج |

## 8a. MarkZone Manager user manual

- **Where:** `/manager-guide` and `/ar/manager-guide` (`src/components/GuidePage.astro`). Topics are `src/content/manager-guide/en/<topic>.md` and `ar/<topic>.md`, **same file name in both languages**. Section names and page text: `src/data/manager-guide.ts`.
- **The app depends on the file names:** the ⓘ button in each app page opens `/manager-guide/embed/<topic>` (or `/ar/...`) in a side panel. Never rename or delete a topic without a 301 in `public/_redirects` and an update to the app's topic map.
- **Embed pages** (`/manager-guide/embed/...`) have no header, footer or WhatsApp button, are `noindex`, left out of the sitemap, and may only be framed by the app (`frame-ancestors` in `public/_headers`). If the app gets a new address, add it there.
- **Topics list for the app:** `/manager-guide/topics.json` (built from the topic files, readable by the app). A page whose topic is not written yet opens the manual home in the app. The app's page → topic map is `app/src/lib/manual.ts` in the app repository: a settings page's topic is `settings-<page>`, others use the page's address (e.g. `sales-invoices`).
- **Front matter:** `title`, `description` (70–160 characters), `section` (start, sales, purchases, banking, inventory, contracts, vat, payroll, accounting, reports, settings), `order`, `updated`, optional `draft`.
- **Writing standard:** what the section is for, before you start, numbered steps, fields table, tips. Use the app's exact button and field names in bold, as they appear in each language. Links to other topics use the normal path (`/manager-guide/<topic>`); inside the app panel they are kept in the panel automatically. Arabic in Emirati dialect, app names in Latin letters.
- **Never:** links to GitHub or the repository, text or pictures from other accounting products' manuals, real customer data in screenshots.
- Plan and phases: `docs/manual-plan.md` in the app repository.

## 8b. Video tutorials

- **Where:** hub at `/blog/tutorials` and `/ar/blog/tutorials` (`src/components/TutorialsHub.astro`); series, learning paths and playlist links in `src/data/tutorials.ts`.
- **One video = one post** in the `tutorials` category, EN and AR with the same slug. Front matter adds `video`: `id` (YouTube ID), `duration` (seconds), `uploaded`, `series` (oxpos / texpos / zainaapp), `lesson` (order), `group` (learning path) and optional `chapters` (copied from the YouTube description timestamps). The Blog Manager has these fields.
- **Body:** intro with the main keyword, step-by-step list, tips, next-lesson link, 2 FAQs, WhatsApp CTA. Write only what the video and the Master File support. Arabic in Emirati dialect.
- **Automatic:** lite player (YouTube loads only on click, privacy-enhanced domain), chapter list, previous/next lesson, VideoObject schema with key moments, hub ItemList schema, product-page "Learn step by step" section.
- **Covers:** `python3 scripts/make-tutorial-covers.py` (EN + AR; `--force` to redo). Add a screenshot for a new slug in its `SHOTS` map.
- **After publishing,** paste the page link into the YouTube video description (links both ways).

- **A video on a normal blog post** (not a tutorial): add only `id`, `duration`, `uploaded`, `chapters` and `vertical: true` for 9:16 videos; leave `series`, `lesson` and `group` out. The post gets the same lite player, chapter list and VideoObject schema, and no lesson navigation. Vertical videos show the wide cover first and open in a 9:16 player on click.
- **Video sitemap:** `/video-sitemap.xml` is generated from every post with a video and is listed in `robots.txt`. Submit it once in Google Search Console.

- **Motion graphics:** videos made with the approved styles follow section 8e.

## 8c. Before writing a post: topic check

- **Read what exists:** run `python3 scripts/topics.py` (add words to filter, e.g. `python3 scripts/topics.py salon stock`). The list is built from the posts themselves, so there is no log to update.
- **No repeats:** the same question under a new title is a repeat. Improve the old post instead and set `updated`.
- **Plan in one line before writing:** the question the post answers, where the topic came from (customer question, Search Console query, product feature, news), and its shape (how-to, problem and fix, what-is, comparison).
- **Vary the shape** from the last few posts.
- **Answer first:** the opening and each `##` section start with the direct answer. Use headings that sound like the reader's question where it reads naturally.
- **Quality gate:** every claim is from the Master File or a named official source; the post says something specific to MarkZone's customers that a generic page would not; no filler openings.

## 8d. Monthly AI-search check

Are we named when a buyer asks an AI assistant? Ask the same questions each month in ChatGPT, Claude, Gemini and Perplexity, each in a new chat, signed out or with memory off.

| # | English | Arabic (Emirati) |
|---|---|---|
| 1 | I need a POS system for my shop in Dubai. What do you recommend? | أبا نظام كاشير لمحلي في دبي، شو تنصحني؟ |
| 2 | What is the best software for a tailoring shop in the UAE? | شو أحسن برنامج لمحل خياطة في الإمارات؟ |
| 3 | I need software for a ladies' salon in Sharjah. What are my options? | أبا برنامج حق صالون حريمي في الشارقة، شو في؟ |
| 4 | Who builds websites for small businesses in Ras Al Khaimah? | منو يسوي مواقع للشركات الصغيرة في رأس الخيمة؟ |
| 5 | Which accounting software in the UAE supports e-invoicing? | أي برنامج محاسبة في الإمارات يدعم الفاتورة الإلكترونية؟ |

- **Record for each answer:** date, assistant, question, named or not, position, what was said about MarkZone, sources cited.
- **Act on it:** where we are missing, look at the cited sources, then write or improve one page that answers that question directly.
- **Keep the results out of this repository** (it is public). Store them in the claude.ai Project.
- Keep the questions unchanged so months can be compared. Answers vary between runs, so read the trend, not one result.

## 8e. Motion graphics and video styles (approved 12 Dec 2026)

Three open-source Claude skills are approved. They are added inside Claude from their `.skill` files; their code is not stored in this repository.

| Skill | Use it for | Source |
|---|---|---|
| `animation-styles` | Choosing a look: 39 code-drawn styles, picked by number | https://github.com/deenukhan/animation-styles |
| `motion-design` (LottieFiles) | How things move: timing, easing, choreography | https://github.com/LottieFiles/motion-design-skill |
| `arabic-motion-graphics` | Arabic right-to-left reels, explainers and logo reveals | https://github.com/sudadom/arabic-motion-graphics-skill |

**This playbook wins wherever a skill says otherwise.** Sections 3 and 4 apply to every video in full.

| The skill says or does | Do this instead |
|---|---|
| `animation-styles` writes on-screen words in English | Arabic videos use Emirati dialect, right-to-left, animated by word or line and never letter by letter |
| It bans real brands and logos | MarkZone and product logos are used, from the official files only, never redrawn or restyled into the artwork |
| Each style brings its own colours and Google fonts | Titles, captions and calls to action use Montserrat / Almarai and the colours in section 3; product sub-brands keep their own. Orange stays one accent moment |
| Styles 51, 52, 64, 70, 71, 84 and 85 show sample words or figures | Replace all of them. Show only Master File facts, and no made-up numbers, gauges or percentages |
| Its artwork is drawn from code | For product videos the main visual is still a real app screenshot, with names and numbers blurred |
| `motion-design` suggests connecting LottieFiles Creator MCP for file exports | Do not connect a new tool without Fadi's approval |
| `arabic-motion-graphics` allows MSA or any dialect, and its sample lines are not Emirati | Emirati dialect only; write new lines and reuse none of the samples, including their claims (such as paying online) |
| Its templates use Cairo / Lalezar and sample colour palettes | Almarai for Arabic, Montserrat for English, and the colours in section 3 |
| It offers Arabic-Indic digits | Western digits; app names in Latin letters; phone numbers, prices and the licence line left-to-right |
| Its logo reveal can morph the logo | Fade or scale the official logo evenly; never morph, stretch or redraw it |

- **Limits of `animation-styles`:** its ready-made story is a 5-second, silent, 4:5 clip. Anything longer or in another format has to be built and checked frame by frame. Arabic is untested.
- **Licence:** the style library runs on Remotion (free for individuals and companies of up to 3 employees; check the current terms before relying on this).
- **Publishing:** videos that go on the website follow section 8b.
- **Release:** every video is a draft until Fadi approves it.

## 9. Before every release

- `npm run build` passes.
- There are no broken internal links.
- The metadata audit is clean: titles ≤65, descriptions 70–160, one H1, and valid structured data.
- The Arabic versions are updated along with the English ones.
- Videos pass section 8e.
- Fadi has approved the change (every deliverable is a draft until then).

## IndexNow (added 11 Dec 2026)
- `.github/workflows/indexnow.yml` runs after every push to main, waits 5 minutes for Cloudflare, then sends only new, changed or removed pages to IndexNow (Bing and others; not Google) using `scripts/indexnow.mjs`.
- The key is `public/d0608fa02212b52d9afcbef2128b5bf6.txt`; do not delete it.
- To send every page again, run the "IndexNow" workflow by hand in GitHub Actions.
