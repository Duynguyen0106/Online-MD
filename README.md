# Online MD

Content-first MD curriculum platform (Next.js App Router, TypeScript, Tailwind, Supabase-ready, Cloudflare Workers via OpenNext).

Students complete lessons and pass mastery checks before USMLE Qbank unlocks. Qbank is an assessment layer, not primary instruction.

## Locked product decisions

- Single institution / one program
- Email/password auth; faculty & admin invite-only
- Student-facing AI tutor + clinical case feedback (Zod-validated)
- External media URLs only
- Student + faculty + admin surfaces in the MVP build track

## Curriculum model

The seeded curriculum follows the structure common to leading US MD programs:

1. **Phase 1 — Foundations (organ systems):** cell/molecular mechanisms, then CV, pulmonary, renal, GI/hepatology, endocrine, hematology, neurosciences, MSK/rheum, host defense/ID.
2. **Phase 2 — Core clerkships:** Internal Medicine, Surgery, Pediatrics, OB/GYN, Psychiatry, Family Medicine.

Content is **original educational writing** aligned to public USMLE Content Outline domains (not copied from any school LMS, First Aid, UWorld, or other copyrighted banks). External media uses public YouTube URLs.

## Quick start (demo mode)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Progress persists in `.data/`. Switch student/faculty/admin in the header.

```bash
npm test
npm run mastery   # Cell module → Qbank unlock path
npm run build
curl -s http://localhost:3000/api/health | jq
```

Auth routes: `/signup` + `/login` (students), `/invite/[token]` (faculty/admin). Admin: `/admin/invites`, `/admin/users`, `/admin/unlock-rules`.

Supabase wiring is ready in `lib/supabase/*` and `supabase/migrations/` — set `NEXT_PUBLIC_SUPABASE_URL` plus `NEXT_PUBLIC_SUPABASE_ANON_KEY` or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Demo mode continues without them.

## Faculty AI

`lib/ai/medical-educator.ts` uses a board-level medical educator system prompt. Responses are validated with Zod.

- Offline (default): structured expert scaffolding without an API key
- Live: set `AI_ENABLED=true`, `AI_API_KEY`, optional `AI_BASE_URL` / `AI_MODEL`

## Supabase

Schema + RLS sketch: [`supabase/migrations/00001_init.sql`](supabase/migrations/00001_init.sql).

1. Copy `.env.example` → `.env.local`
2. Set `NEXT_PUBLIC_SUPABASE_URL` and either `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (new) or `NEXT_PUBLIC_SUPABASE_ANON_KEY` (classic JWT)
3. Apply the migration in the Supabase SQL editor or CLI
4. Add `SUPABASE_SERVICE_ROLE_KEY` for invite provisioning (server-only — never `NEXT_PUBLIC_`)

Demo file store (`.data/`) remains active while `DEMO_MODE=true`. Health check: `GET /api/health` reports `supabaseConfigured`, `supabaseReachable`, and `hasServiceRole`.

## Deploy (Cloudflare Workers)

Uses [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare) + Wrangler.

```bash
# Local preview (builds OpenNext worker bundle)
npm run preview

# Production deploy
export CLOUDFLARE_API_TOKEN=…   # Account API token with Workers edit
export CLOUDFLARE_ACCOUNT_ID=…  # optional if only one account
npm run deploy
```

Config: `wrangler.jsonc`, `open-next.config.ts`. Do not commit `.dev.vars` or API tokens.

### Workers plan note (error 1102)

Cloudflare **Free** Workers allow only ~10ms CPU per request. This app’s curriculum catalog is large, so dynamic routes (`/qbank`, faculty review, competency, etc.) can return **`error code: 1102` (Worker exceeded resource limits)** on Free. Use **Workers Paid** for production (dashboard → Workers → Plans). Code caches the expanded curriculum per isolate to reduce repeat work after cold start.


## Docs

- [Implementation plan](docs/IMPLEMENTATION_PLAN.md)
- [Curriculum notes](docs/CURRICULUM.md)
- [Medical-tutor.vn structure comparison](docs/COMPARISON_MEDICAL_TUTOR_VN.md)
- [MT.vn capability prototype priorities](docs/MT_VN_CAPABILITY_PROTOTYPE_PRIORITIES.md)
