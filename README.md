# kindtc.com: Next.js website

The new website for **Kind Trading & Construction**, built around the group's three businesses:
**Import · Export · Construction**. It replaces the WordPress site; see [docs/SITE-AUDIT.md](docs/SITE-AUDIT.md)
for the audit that drove the rebuild.

**Stack:** Next.js 16 (App Router, Cache Components / Partial Prerendering) · React 19 · TypeScript ·
Tailwind CSS 4 · Sanity CMS (optional, embedded at `/studio`) · Resend for contact-form email · Vercel hosting.

## Getting started

```bash
pnpm install
cp .env.example .env.local   # everything is optional for local development
pnpm dev                     # http://localhost:3000
```

With no environment variables set:
- content comes from the bundled files in `src/content/`
- contact-form enquiries are printed to the server console instead of emailed

| Script | What it does |
|---|---|
| `pnpm dev` / `build` / `start` | Develop, build and serve |
| `pnpm lint` / `typecheck` | ESLint and TypeScript checks |
| `pnpm images:registry` | Regenerate `src/assets/registry.ts` after adding files to `src/assets/images/` |
| `pnpm images:import` | Re-run the one-off image migration from the old WordPress site |
| `pnpm seed:sanity` | Copy all bundled content and images into Sanity (see below) |

## Project layout

```
src/
  app/
    (site)/            public pages: import/, export/, construction/, about/, news/, contact/
    studio/            embedded Sanity Studio (/studio)
    api/revalidate/    Sanity webhook → refreshes cached content
    sitemap.ts, robots.ts, opengraph-image.tsx, icon.png
  components/          header, footer, cards, hero, lightbox, …
  content/             bundled content (products, projects, team, licences, news, service copy)
  lib/
    site.ts            company details, phones, emails, socials, navigation  ← edit contact info here
    content.ts         data layer: Sanity when configured, otherwise src/content
  sanity/schemaTypes/  CMS schemas
  assets/images/       optimised WebP images (+ generated registry.ts)
scripts/               image import, registry generator, Sanity seed
```

## Setting up the CMS (Sanity)

Staff edit **import products, construction projects, news, team, licences, testimonials and reference letters** in the CMS.
Service-page copy and company contact details stay in code (`src/content/services.ts`, `src/lib/site.ts`).

1. Create a free project at [sanity.io/manage](https://www.sanity.io/manage) (dataset `production`).
2. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` in `.env.local` and on Vercel.
3. In the Sanity project's **API → CORS origins**, add `http://localhost:3000` and the production URL
   (allow credentials).
4. Create an **Editor** token, put it in `SANITY_WRITE_TOKEN`, and run `pnpm seed:sanity` to import the current
   content. You can delete the token afterwards.
5. Add a webhook under **API → Webhooks**: `POST https://kindtc.com/api/revalidate` on create/update/delete. Its
   secret goes in `SANITY_REVALIDATE_SECRET`. Published changes then show on the site within seconds. Without the
   webhook, pages refresh at least hourly.
6. Invite staff in **Members**. They sign in at `https://kindtc.com/studio`.

## Brand colours

All colours are theme tokens in `src/app/globals.css`. They were measured from the logo files in
`src/assets/images/brand/`:

| Token | Hex | Source | Used for |
|---|---|---|---|
| `brand` | `#084aa4` | Kind Trading & Construction logo | buttons, links, Import, CTA band |
| `brand-sky` | `#3b7cea` | Kind Trading FZ-LLC / Abujuwan marks | accents on dark backgrounds |
| `gold` | `#e3ad63` | Besufikad Solomon GC swoosh | primary buttons, Export, highlights on dark |
| `coral` | `#df3f2b` | Kind Trading FZ-LLC triangle | Construction accents |
| `ink` | `#0a1a33` | deep navy of the same blue hue | dark sections, header, footer |

Where the exact logo colour isn't readable as text, the same hue is adjusted to meet WCAG AA contrast:
`brand-300` and `coral-300` on dark backgrounds, `gold-700` and `coral-700` on light backgrounds.
The `Eyebrow` and `SectionHeading` components pick the right variant through their `dark` prop.

## Contact form

The form is a Server Action with zod validation, a honeypot field and a minimum fill time to filter bots.
To deliver by email, create a [Resend](https://resend.com) account, verify the `kindtc.com` domain, and set
`RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`.

Product and service pages link to `/contact?interest=…&subject=…`, which pre-fills the form. Each of those pages
also has a WhatsApp button with a pre-written message.

## Deploying to Vercel

1. Push the repo to GitHub and import it in Vercel. The app lives in the `kind-website/` subfolder, so set **Root Directory** to `kind-website` (framework: Next.js; no other build settings needed).
2. Add the environment variables from `.env.example`.
3. Add the `kindtc.com` domain in Vercel and point DNS at it. Keep the WordPress site running until then.
4. After cutover, submit `https://kindtc.com/sitemap.xml` in Google Search Console.

Old WordPress URLs (`/story/`, `/contact-us/`, `/sample-page/`, product posts, …) permanently redirect to their new
pages. See `next.config.ts`.

## Still needed from the owner

See section 6 of [docs/SITE-AUDIT.md](docs/SITE-AUDIT.md). Items marked `TODO(owner)` in the code:

- confirm the official phone numbers and emails (`src/lib/site.ts`)
- decide whether the TIN/VAT/personal licence scans stay public (`src/content/company.ts`)
- replace the sample testimonials with real, approved client quotes (CMS → Testimonials). Samples are marked `sample: true` and are hidden on the production deployment, so they can't go live by accident
- provide newer project photos and a vector logo
