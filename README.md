# ΓΚΙΩΚΑ CONSTRUCTION

Premium corporate website for ΓΚΙΩΚΑ CONSTRUCTION — construction, renovation, insulation, interiors, flooring, painting, concrete, scaffolding and plumbing.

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

Open [http://localhost:3000](http://localhost:3000).

Without `DATABASE_URL`, quotation requests persist in an in-memory PGlite database for local development.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build + migrate |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run migrate` | Apply SQL migrations (requires `DATABASE_URL`) |

## Environment

See `.env.example`:

- `RESEND_API_KEY`, `GKIWKA_EMAIL`, `EMAIL_FROM` — email notifications
- `NEXT_PUBLIC_COMPANY_PHONE`, `NEXT_PUBLIC_COMPANY_EMAIL`, `NEXT_PUBLIC_COMPANY_ADDRESS` — contact overrides
- `NEXT_PUBLIC_SITE_URL` — canonical / SEO base URL
- `DATABASE_URL` — set automatically on Cursor publish when a database is provisioned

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
