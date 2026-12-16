# kindtc.com — Site Audit & Next.js Rebuild Plan

_Audited 2026-12-14 by crawling every URL in the live sitemap (27 URLs + probes)._

---

## 1. What the site is today

| Item | Current value |
|---|---|
| CMS | WordPress 7.2 on PHP 8.1, LiteSpeed server (shared hosting) |
| Theme | Neve 4.2.21 (installed through the Astra Starter Sites plugin) |
| Plugins seen on the front end | Max Mega Menu, Otter Blocks (slider, animations), Ultimate Blocks, Smart Slider 3, WPForms Lite, Yoast SEO 28.6, Site Kit by Google |
| Front-end JS | jQuery 3.7 + jQuery Migrate, hoverIntent, mega menu, Glide slider, Otter animations, plus an **Astra onboarding preview script that should not be on a live site** |
| Font | Roboto Serif from Google Fonts |
| Business | Three linked companies: **Besufikad Solomon General Contractor** (construction, Ethiopia), **Abujuwan Trading One Member PLC** (local import and supply), **Kind Trading FZ-LLC** (UAE export: coffee and gemstones) |

---

## 2. Page inventory

### Navigation (header mega menu)

```
About Us ─┬ Our Story              → /story/
          ├ Legal & Compliance     → /legal-compliance/
          └ Testimonials           → /testimonials/
Construction ─┬ Construction services                → /construction/
              ├ Real Estate Agent Service            → /bcd31-portfolio-single/   ⚠ template slug
              ├ Consulting Architects and Engineers  → /sample-page/             ⚠ WP default slug
              └ Maintenance works                    → /maintenance-plans/
Trading ─┬ Import                              → /import/
         ├ Export                              → /export/
         └ Home & Office Material Distribution → /houhold-and-office/        ⚠ typo in slug
News       → /news/
Contact Us → /contact-us/
```
Footer links: Home, Blog (→ /news/), About (→ /story/), Contact. The "Developed by yohans kasie | All rights reserved" credit also links to /story/.

### Pages and their content

| URL | Content | State |
|---|---|---|
| `/` Home | Intro on the 3-company group, "Why Choose Us" (3 cards), "Our Products" slider, "Our Main Customers" logos (Elsewedy, BMET, Belayab, EEC, …), sister-company logos | Main H1 reads just **"Home"**; the slider images are 1.7–2 MB PNGs |
| `/story/` | Founded 2015, Vision/Mission/Values, CEO bio, Construction team (3), Trading team (3) | Good content; team photos are 1.5–1.8 MB PNGs each |
| `/legal-compliance/` | Licence and certificate scans (≈16 images): construction, import/export, VAT, TIN, ICO, coffee CoC, certificates of competence | Images only: no titles, captions or lightbox labels. Scans of TIN/VAT/personal licence are public (check this is intended) |
| `/testimonials/` | Heading plus ~10 images (presumably reference letters) | **No text at all**, so search engines and screen readers see nothing |
| `/construction/` | Services paragraph plus 6 completed projects (Dukem Store, Muhaba Shemsu, Gazebo Square, Kalkidan Lakew, Besufikad, Samuel Bekele) | Project data is plain text with "-PROJECT:" dashes; all projects date from 2018–2019, so nothing recent is shown |
| `/bcd31-portfolio-single/` | Real Estate Agent Service: 2 short paragraphs | Thin page with a template slug |
| `/sample-page/` | Consulting Architects & Engineers: 1 paragraph | Thin page with the WP default slug |
| `/maintenance-plans/` | Maintenance works: 2 paragraphs | Thin page; references a broken image |
| `/import/` | 4 cards: Cars, Household & Office Appliances, Raw Materials, Construction Materials | No detail pages, no product list, and no call to action per card |
| `/export/` | Specialty coffee (4 pillars) and gemstones (Opal, Emerald, Sapphire) with an "Our Collections" gallery | Strongest page, but it has a broken banner image and no "request samples / quote" action |
| `/houhold-and-office/` | 1 paragraph | Thin page; broken image |
| `/news/` (2 pages) | 12 posts: 1 real news post (Dika General Trading launch), 10 **products posted as blog posts** (Audi Q5 e-tron, sofa, chairs, umbrella, bed, air bed, washer, fountain pump) | Products and news are mixed together. Post titles and slugs don't match (`/water-pressure/` = "Ford Electric Washer", `/table/` = Coffee Table) |
| `/contact-us/` | Address (Bole Matemiya, Kalakebay Bldg, Addis Ababa), UAE and ETH phones, email, WPForms form | See the form issues below |
| `/category/*`, `/author/kindtrading/` | Auto-generated WP archives | Duplicate content with no value |

### Functionality inventory

1. **Mega menu** with dropdowns (Max Mega Menu + jQuery) and a mobile menu (Neve).
2. **Site search** (`/?s=`): WordPress search across pages and posts.
3. **Sliders/carousels**: Otter/Glide on Home, Smart Slider 3 on some pages.
4. **Contact form** (WPForms Lite, AJAX, form id 2346): First and last name, "Are You Message" (sic), services checkboxes (Construction / Trading / Consulting / Real Estate), Email, Message.
5. **Social links**: WhatsApp click-to-chat, Telegram, Instagram, Facebook, LinkedIn (a personal `/in/` profile, not a company page), TikTok.
6. **Blog/news**: posts, categories (Marketing, Uncategorized), author archive, pagination, breadcrumbs.
7. **SEO**: Yoast (sitemaps, OG tags, WebSite/WebPage/Breadcrumb JSON-LD).
8. Scroll-to-top button and entrance animations.
9. Site Kit is installed but **no Google Analytics tag was found** on the page (only a DNS prefetch).

---

## 3. Problems found (what to fix in the rebuild)

### 3.1 Broken things
- **3 broken images (404)**: `2026/05/gemstone-banner-2.png`, `2026/02/kind-logo.jpeg`, `2025/08/ds.jpg`. They are referenced on Export, Home & Office and Maintenance.
- `/blog/` and `/about/` return 404. People will guess these URLs, and the footer labels say "Blog" and "About".
- Duplicated footer markup: the credit and the Home/Blog/About/Contact links render twice.
- The footer developer credit links to "Our Story" instead of the developer.

### 3.2 Performance (the biggest problem)
- **Time to first byte is about 1.4–1.9 s on every page.** LiteSpeed Cache is not active, so every request runs PHP.
- **Total image weight is about 26 MB.** Approximate image weight per page: Home **8.9 MB**, Story 6.7 MB, Export 6.3 MB, Construction 5.0 MB, Legal 3.4 MB.
- Hero and team images are 1.5–2.1 MB **PNG photos**. They should be AVIF/WebP at about 100–200 KB, served in responsive sizes.
- Above-the-fold images are not prioritised, and some below-the-fold images are not lazy-loaded.
- 11 JS files (jQuery stack) and 8 CSS files load on every page, including an onboarding script left over from setup.
- Two slider libraries are loaded (Otter Glide and Smart Slider 3).

### 3.3 SEO
- On the homepage the H1 is "Home". The real headline is an H3. The site tagline is an **H4 on every page**.
- **Meta descriptions are duplicated**: the same generic sentence appears on Home, Story, Contact, Import and News. Export, Legal and posts have none and fall back to auto excerpts.
- Bad slugs: `/sample-page/`, `/bcd31-portfolio-single/`, `/houhold-and-office/`, `/maintenance-plans/` (the page is titled "Maintenance works"), `/water-pressure/`, `/table/`.
- Titles are not capitalised consistently ("construction services").
- There is no `Organization` / `LocalBusiness` JSON-LD (address, phones, logo, sameAs links to social profiles). This matters for Google Maps and knowledge panels.
- The same `og:image` is reused, and some are huge PNGs.
- Thin pages (1–2 paragraphs): Consulting, Real Estate, Maintenance, Home & Office.
- Category and author archives create duplicate, low-value pages.
- No `hreflang` or multi-language versions, even though the site targets Ethiopia, the UAE and Canada.

### 3.4 Accessibility
- **All 78 images have empty `alt`**, including the certificates, team photos, project photos and client logos.
- Heading order is broken: it jumps from h1 to h3/h4/h5, and the h4 tagline sits above the h1.
- Contact form: the label "Are You Message" makes no sense, and the name hint ("note: we only want your first and last name") is odd.
- Information is only in images: testimonials and certificates have no text alternative.

### 3.5 Content and UX
- **Products are blog posts.** There is no product catalogue, no specs table, no categories (Cars / Furniture / Appliances / Raw materials) and no "Request a quote" button.
- **The 3-company structure is confusing.** The home intro names three legal entities in one long sentence. Each company deserves a clear card or page and its own logo.
- Inconsistent contact details:
  - Home footer: ETH `+251 92 732 2222 / +251 94 548 8488`, UAE `+971 56 960 9348`.
  - Contact page: UAE `+971569609348 / +971501642748` (a second UAE number), ETH only `+251927322222`.
  - Emails: a Gmail address (`kindtrading2727@gmail.com`) next to a domain email. Use domain emails only (e.g. `info@`, `export@`).
- The Contact page has **no map** and **no office hours**, and each phone number is plain text instead of a `tel:` link.
- No calls to action on the service pages ("Get a quote", "Request coffee samples", "Ask about a car import").
- Testimonials are images only. There are no quotes, names or companies.
- The Construction portfolio is a text dump. It needs project cards with a gallery, filters (residential / commercial / infrastructure) and detail pages.
- The news section is effectively unused (1 real post).
- Typos: "equipment's", "Are You Message", "elctric", "rockerylandscaping", "your products arrives".
- AI-generated stock images (`Gemini_Generated_Image_*`) appear on the homepage. Real project photos build more trust.

### 3.6 Security and hygiene
- Response headers expose `x-powered-by: PHP/8.1.34`. PHP 8.1 is end-of-life (Dec 2025).
- No security headers (HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy).
- `/readme.html` and `/wp-login.php` are public, and `X-Pingback` is advertised.
- No visible honeypot or CAPTCHA was found on the contact form, so check the spam protection.
- The site blocks plain non-browser requests (406 via mod_security). This is fine for bots, but check that it does not block social-media link previews.

---

## 4. Proposed Next.js architecture

### 4.1 Stack (recommended defaults, to be confirmed)
- **Next.js (App Router) + TypeScript**, mostly statically generated (SSG/ISR).
- **Tailwind CSS** and a small component kit (e.g. shadcn/ui) instead of jQuery plugins.
- `next/image` for automatic AVIF/WebP and responsive images. Re-export the source images at a sensible resolution.
- `next/font` to self-host the font.
- Content: see open question Q1 (MDX in repo vs headless CMS such as Sanity or Payload vs headless WordPress).
- Forms: a Server Action plus email (e.g. Resend), protected by Cloudflare Turnstile and a honeypot.
- Analytics: GA4 or Plausible. Add Search Console verification.
- Hosting: Vercel, or a Node/Docker VPS. The current shared LiteSpeed host can only serve a fully static export (`output: 'export'`), which rules out Server Actions and ISR.

### 4.2 New sitemap (with 301 redirects from old URLs)

| New route | Replaces | Notes |
|---|---|---|
| `/` | `/` | Real H1, group overview, 3 company cards, key numbers, featured projects, clients, CTA |
| `/about` | `/story/` | Story, vision/mission/values, team |
| `/about/legal-compliance` | `/legal-compliance/` | Certificate grid with titles, a lightbox, optional PDF download |
| `/about/testimonials` | `/testimonials/` | Text quotes and the letter images |
| `/construction` | `/construction/` | Service overview |
| `/construction/projects` and `/construction/projects/[slug]` | (text list) | Project cards, gallery, specs table, filters |
| `/construction/real-estate` | `/bcd31-portfolio-single/` | |
| `/construction/consulting` | `/sample-page/` | |
| `/construction/maintenance` | `/maintenance-plans/` | |
| `/trading/import` | `/import/` | Links into the product catalogue |
| `/trading/export/coffee` and `/trading/export/gemstones` | `/export/` | Split into two focused pages, each with a sample or quote request |
| `/trading/home-office` | `/houhold-and-office/` | |
| `/products` and `/products/[category]/[slug]` | the 10 product posts | Catalogue with a specs table and a "Request quote" button (WhatsApp and form) |
| `/news` and `/news/[slug]` | `/news/`, `/dika-general-trading/` | Real news only |
| `/contact` | `/contact-us/` | Form, map, all offices, `tel:`/`mailto:` links, hours |
| `/blog` → `/news`, `/category/*` and `/author/*` → `/news` | | 301 redirects |

All old product slugs (`/table/`, `/water-pressure/`, `/audi-q5-2024-e-tron/` …) get 301 redirects to their new product URLs in `next.config` `redirects()`.

### 4.3 Features to build
1. Header with an accessible dropdown or mega menu, a mobile drawer, and a language switcher if the site goes multilingual.
2. Floating WhatsApp/Telegram button. Product pages pre-fill the message (e.g. "Hi, I'm interested in Audi Q5 e-tron").
3. Contact and quote forms with validation (zod), spam protection, email notification and an auto-reply.
4. Product catalogue: categories, specs table, image gallery, quote request.
5. Project portfolio with filters and a lightbox gallery.
6. Certificate gallery with a lightbox.
7. Site search: a client-side index (Pagefind or Fuse.js) over pages, products and news.
8. SEO: a `generateMetadata` per page, `sitemap.ts`, `robots.ts`, Organization/LocalBusiness/Product/Article JSON-LD, dynamic OG images.
9. Accessibility: semantic headings, real alt text, keyboard navigation, focus states. Target WCAG 2.2 AA.
10. Performance targets: Lighthouse ≥ 95 on mobile, LCP < 2.0 s, total homepage weight < 1 MB.
11. Security headers in `next.config` / middleware.
12. Analytics and Search Console. After launch, resubmit the sitemap.

### 4.4 Migration checklist
- [ ] Export all text (list above) and original images from WP Media (`/wp-content/uploads/`).
- [ ] Recover or replace the 3 broken images.
- [ ] Unify the contact details (phones, emails, address) into one config file.
- [ ] Write alt text for every image and captions for certificates.
- [ ] Write the missing copy: Consulting, Real Estate, Maintenance, Home & Office, testimonial quotes.
- [ ] Build the redirect map (section 4.2) and test every old URL.
- [ ] Keep the WP site running until DNS cutover. Afterwards, archive it.
- [ ] After launch: Search Console, sitemap submission, and a 404 monitor for the first weeks.

---

## 5. Decisions made (2026-12-14)

- **Content editing:** non-developer staff, through a headless CMS (choose between Sanity and Payload).
- **Hosting:** Vercel.
- **Design:** full modern redesign that keeps the brand colours and logo.
- **Languages:** English only for now.

## 6. Open questions for the owner

1. **Brand assets:** Is there a brand guide, or a logo in vector format (SVG/AI)?
2. **CMS:** Sanity (hosted, generous free tier) or Payload (self-hosted inside the Next.js app, needs a database)?
3. **Domain email:** Can we use domain addresses (e.g. `info@kindtc.com`) instead of Gmail?
4. **Arabic and Amharic:** Should the site be built i18n-ready now so these languages can be added later at low cost?
5. **Products:** Should the catalogue only collect quote requests, or show prices too? Who maintains it?
6. **Companies:** Should Besufikad Solomon GC, Abujuwan Trading and Kind Trading FZ-LLC each get their own page or sub-brand? What about Dika General Trading?
7. **Contact data:** Which phone numbers and emails are official? Where should form submissions go (one inbox, or per department)?
8. **Sensitive documents:** Should the TIN/VAT/personal licence scans stay public, or be watermarked or turned into "available on request"?
9. **Content assets:** Are there newer project photos (post-2019), real client testimonials, and company profile PDFs?
10. **Analytics:** Is there an existing GA4 property or Search Console account to keep?

---

## 7. Rebuild status (2026-12-14)

The Next.js site is built in this repo. See README.md for setup, the CMS and deployment.

Fixed from the audit:
- **Performance:** the 26 MB of PNGs is now 4.5 MB of source WebP, and next/image serves AVIF/WebP at the right size. Pages are prerendered static HTML, with a homepage of about 37 KB gzipped HTML.
- **Broken items:** the 3 missing images are gone, the duplicated footer is fixed, and `/blog` and `/about` now resolve.
- **Structure:** clean URLs, with 308 redirects from every old WordPress URL. Products moved out of the blog into an import catalogue with specs tables and quote/WhatsApp buttons.
- **SEO:** a unique title and description on every page, one real H1 per page, a sitemap, robots.txt, Organization/LocalBusiness, Product, Breadcrumb and NewsArticle JSON-LD, and a generated OG image.
- **Accessibility:** every image has alt text (required in the CMS), heading order is semantic, there is a skip link, form errors are labelled, menus are keyboard-accessible, and reduced-motion preferences are respected.
- **Security:** HSTS, X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy headers. No PHP or WordPress attack surface. The form is protected by a honeypot and a timing check.
- **Content:** typos are fixed, contact details are unified in one file, and phone and email are click-to-call and click-to-mail links. The contact page has a map.

Still open: the owner questions in section 6, real testimonial text, newer project photos, and the CMS and Resend accounts.
