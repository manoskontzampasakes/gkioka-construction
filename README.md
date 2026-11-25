# ΓΚΙΟΚΑ Ε. Construction

Corporate website for ΓΚΙΟΚΑ Ε. Construction — primarily renovations (ανακαινίσεις), with related works such as insulation, interiors, flooring, painting, concrete, scaffolding and plumbing.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Postgres via Cursor Apps Database (`pg` + local PGlite fallback)
- Resend for quotation email notifications (optional)

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Dev server: [http://localhost:4317](http://localhost:4317).

Without `DATABASE_URL`, quotation requests persist in an in-memory PGlite database for local development.

## Deploy to Vercel

1. Create a token at https://vercel.com/account/tokens  
2. Put it in `.env.local`:

```env
VERCEL_TOKEN=your_token_here
VERCEL_PROJECT_NAME=gkiokaconstructiongr
```

3. Run:

```bash
npm run deploy:vercel
```

Full steps (domain + env vars): see `DEPLOY-VERCEL.md`.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Development server (port 4317) |
| `npm run build` | Production build + migrate |
| `npm run start` | Start production server |
| `npm run lint` | Typecheck |
| `npm run typecheck` | TypeScript check |
| `npm run migrate` | Apply SQL migrations (requires `DATABASE_URL`) |
| `npm run deploy:vercel` | Production deploy using `VERCEL_TOKEN` from `.env.local` |
| `npm run env:init` | Create `.env.local` from `.env.example` if missing |

## Environment

See `.env.example` / `.env.local`:

- `VERCEL_TOKEN`, `VERCEL_PROJECT_NAME`, `VERCEL_SCOPE` — CLI deploy
- `RESEND_API_KEY`, `GKIWKA_EMAIL`, `EMAIL_FROM` — email notifications
- `NEXT_PUBLIC_COMPANY_PHONE`, `NEXT_PUBLIC_COMPANY_EMAIL`, `NEXT_PUBLIC_COMPANY_ADDRESS` — contact overrides
- `NEXT_PUBLIC_SITE_URL` — canonical / SEO base URL
- `DATABASE_URL` — set on Vercel/Cursor when a database is provisioned

If email credentials are missing, quotation requests are still saved and marked `email_status = NOT_CONFIGURED`.

## Company configuration

Central config lives in `src/data/company.ts`. Services and demo projects live in `src/data/services.ts` and `src/data/projects.ts`.

## Pages

- `/` Homepage
- `/ypiresies` Services overview
- `/ypiresies/thermomonoseis` Thermal insulation
- `/ypiresies/gypsosanides` Partitions & ceilings
- `/ypiresies/dapeda-ependiseis` Flooring & wall coverings
- `/ypiresies/chromatismoi` Painting
- `/ypiresies/skyrodema-ikriomata` Concrete & scaffolding
- `/ypiresies/ydravlikes-egkatastaseis` Plumbing
- `/erga` Project portfolio (demo content)
- `/erga/[slug]` Project detail
- `/etaireia` About
- `/epikoinonia` Contact & quotation form

## Notes

- Project portfolio entries are explicitly marked as **demo** content.
- Do not invent certifications, years of experience, or real project claims.
- Quotation attachments store metadata only (name/type/size); files are validated but not persisted as blobs in v1.
