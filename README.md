# Meko Denim Mills — B2B website

Next.js 16 (App Router, Cache Components) · Tailwind CSS 4 · Motion · Prisma 7 · Supabase Postgres.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and fill in:
   - `DATABASE_URL` — Supabase pooled connection (port 6543, `?pgbouncer=true&connection_limit=1`)
   - `DIRECT_URL` — Supabase session/direct connection (port 5432), used by migrations
   - `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` — for `/admin`
   - optional `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM` — email on every new submission
3. `npx prisma migrate deploy` — creates the `Inquiry` and `ContactMessage` tables (with RLS on, so Supabase's public API keys cannot read them)
4. `npm run dev` → http://localhost:3000

## What's where

| Path                             | Purpose                                                                                                                         |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/*`                      | Pages: home, catalog, category, product, capabilities, certifications, sustainability, insights, about, contact, inquiry, admin |
| `src/app/actions/submissions.ts` | Server actions for the inquiry and contact forms (zod validation, honeypot, rate limit, email notice)                           |
| `src/app/actions/admin.ts`       | Admin sign-in (signed httpOnly cookie) and status updates                                                                       |
| `src/data/*`                     | Site content: company, categories, products, certificates, insights                                                             |
| `src/components/site/*`          | Header, footer, page banner, request list (stored in the browser), cards                                                        |
| `src/components/forms/*`         | Contact form and 3-step inquiry form                                                                                            |
| `prisma/schema.prisma`           | Database schema                                                                                                                 |

## Managing the catalog

Sign in at `/admin`, then open the **Catalog** tab (`/admin/catalog`).

- **Add product**: name, code, category, summary, description, typical use, specification rows (drag to reorder) and a photo (JPG, PNG, WebP or AVIF, up to 4 MB, uploaded to Supabase Storage).
- **Live / Draft**: drafts are hidden from the site. The eye button in the list switches a product between the two.
- **Star**: featured products fill the home page selection (up to six, alternating categories).
- **Position**: lower numbers come first in the catalog.
- Saving updates the site immediately; no redeploy is needed.

Categories (Denim Fabric, Denim Garments, Knitwear) are fixed in `src/data/company.ts`. `src/data/products.ts` holds the launch catalog, which the `20261212120000_catalog` migration seeds and the site falls back to if the database is not connected.

## Content still to verify with MDM

Certificate records, sustainability figures and product specifications are demo values and are labelled as such on the site. Imagery is illustrative.

## Deploy

Works on Vercel or any Node host: `npm run build && npm start`. Set the same environment variables there, and set `NEXT_PUBLIC_SITE_URL` to the live domain.

The previous TanStack/Base44 version is preserved on the `legacy-tanstack` branch.
