# Sanity setup

The project includes an embedded Sanity Studio at `/studio`, live Preview/Presentation mode, `next-sanity` live queries, webhook revalidation, and schema TypeGen.

## Environment

Copy `.env.example` to `.env.local` (for local dev) or `.env` (for Docker/production) and set:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-08-21
NEXT_PUBLIC_SANITY_STUDIO_PREVIEW_URL=https://YOUR_DOMAIN
SANITY_API_READ_TOKEN=
SANITY_REVALIDATE_SECRET=
```

`SANITY_API_READ_TOKEN` must be a server-only Viewer token. Never prefix it with `NEXT_PUBLIC_`.

## Content structure

- Singletons: `siteSettings`, `homePage`, `careersPage`, `contactPage`
- Managed static marketing pages: `marketingPage` (select canonical `routePath` such as `/about`, `/partners`, `/products/*`, `/services/*`, `/solutions/*`, `/privacy-policy`, `/terms-and-conditions` for SEO overrides, hero copy, and News & Blogs feed overrides)
- Collections: `siteTranslation`, `post`, `author`, `category`, `service`, `company`, `industry`, `project`, `job`

## Install

```bash
npm install
npm run sanity:typegen
npm run dev
```

Studio: `http://localhost:3000/studio` (blocked from indexing via `/robots.txt` and `X-Robots-Tag: noindex, nofollow, noarchive`).

## CORS

For embedded Studio / Presentation:

```bash
npx sanity cors add http://localhost:3000 --credentials
npx sanity cors add https://YOUR_DOMAIN --credentials
```

## Webhook

Endpoint:

```text
POST https://YOUR_DOMAIN/api/webhooks/sanity
```

Secret: set the same value as `SANITY_REVALIDATE_SECRET`.

The handler verifies Sanity's signature and accepts either Sanity's native document payload (`_type`, `slug`, `routePath`) or an explicit `{ "paths": [...] }` projection:

- Automatically expands unlocalized paths (for example `/` and `/news-and-blogs/slug`) to `/en/...` and `/mr/...`
- Revalidates layouts and clears `siteTranslation` immediately via `revalidateTag("siteTranslation", { expire: 0 })` when `siteSettings` or `siteTranslation` changes
- Revalidates `/sitemap.xml` when `post`, `service`, or `marketingPage` documents change

Recommended optional webhook projection:

```groq
{
  "_type": _type,
  "routePath": routePath,
  "slug": slug.current,
  "paths": array::compact([
    "/",
    routePath,
    select(
      _type == "post" => "/news-and-blogs",
      _type == "job" || _type == "careersPage" => "/careers",
      _type == "contactPage" => "/contact",
      _type == "marketingPage" && _id == "about" => "/about",
      null
    ),
    select(_type == "service" && defined(slug.current) => "/services/" + slug.current, null),
    select(_type == "post" && defined(slug.current) => "/news-and-blogs/" + slug.current, null),
    "/sitemap.xml"
  ])
}
```

Do not add future `project`, `job`, or `industry` detail paths until dedicated detail routes exist. `/companies` permanently redirects to `/about`.

## Draft preview

The Presentation Tool is configured in `src/sanity/presentation/resolve.ts` for localized `/en/...` and `/mr/...` routes with Draft Mode endpoints:

- `/api/draft-mode/enable`
- `/api/draft-mode/disable`

## TypeGen

```bash
npm run sanity:typegen
```

Generates schema & query TypeScript definitions into `src/sanity/sanity.types.ts`.

## Validation & Backup

```bash
npm run sanity:validate
sh infrastructure/scripts/check-sanity.sh
npm run sanity:backup
```

See `production-setup.md` for the full production deployment checklist.
