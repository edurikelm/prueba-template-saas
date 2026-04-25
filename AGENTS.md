# AGENTS.md

## Project Overview

SaaS Boilerplate - A Next.js 16 SaaS starter template with Prisma 7, Supabase Auth, and modern React patterns.

### Tech Stack

- **Framework**: Next.js 16.2.4 (App Router)
- **Language**: TypeScript 5.x
- **Database**: PostgreSQL via Supabase
- **ORM**: Prisma 7
- **Auth**: Supabase Auth (@supabase/ssr)
- **State**: Zustand with persist
- **Forms**: react-hook-form + @hookform/resolvers
- **Validation**: Zod v4
- **UI**: Custom components based on Radix UI primitives
- **Styling**: Tailwind CSS v4 (CSS-first config)

---

## TypeScript

- Use `const`/`let`, never `var`
- No `any` types — use `unknown` and narrow, or define proper types
- Prefer `interface` for object shapes, `type` for unions/intersections
- All functions must have explicit return types when not immediately obvious
- Use named exports; avoid default exports except for Next.js pages/layouts

---

## React & Next.js

- Use functional components only
- Server Components are the default; add `'use client'` only when necessary (event handlers, hooks, browser APIs)
- Never use `middleware.ts` — use API routes for proxy logic
- Do not use `console.error` — use `logger` from `lib/logger.ts` (server-only)
- Do not import server-only modules in Client Components

---

## Server Actions (`lib/actions/*.ts`)

Every Server Action must follow this order:

1. `'use server'` at the top of the file
2. Validate input with Zod `.safeParse()` → return `{ error }` if validation fails
3. Auth: `createClient()` → `supabase.auth.getUser()` → return error if no user
4. Prisma queries must always include `deletedAt: null`
5. Return shape must be `{ success: true }` or `{ error: string }`
6. On caught errors: `logger.error(...)` + return generic message to client (never expose internals)

---

## API Routes (`app/api/**`)

- Auth: `createClient()` → `getUser()` → `NextResponse.json({ error }, { status: 401 })`
- On errors: `logger.error(...)` → return status 500 with generic message
- Rate limiting for critical routes (auth, iCal) via `lib/rate-limit.ts`

---

## Database

- **Money fields**: always `Decimal @db.Decimal(12,2)` in Prisma schema — never `Float`
- **Soft delete**: all main models must have `deletedAt DateTime?`; always filter with `deletedAt: null`
- **Queries**: centralized in `lib/db/queries.ts`; always include `take` in list queries
- Serialize `Decimal` → `number` with `serializeDecimal()` from `lib/utils.ts` before passing data to client components
- Check for date overlaps in reservation create/update: `startDate: { lt: endDate }, endDate: { gt: startDate }`

---

## Zod v4

- Never call `.partial()` on a schema that has `.refine()`
- Separate into:
  - `baseSchema` — plain fields, no refinements
  - `createSchema = baseSchema.refine(...)`
  - `updateSchema = baseSchema.partial().extend(...)`

---

## Cache

- Use `unstable_cache` for slow-changing queries; tags: `properties-{userId}`, `plan-{userId}`
- `revalidateTag(tag, 'default')` — always pass the second argument `'default'` in Next.js 16

---

## Security

- Security headers configured in `next.config.ts`
- HMAC webhook verification with `crypto.timingSafeEqual` — enabled when `WEBHOOK_SECRET` is defined
- Rate limiting via `lib/rate-limit.ts` (60s window) covers: auth, api, webhook, iCal
- Never expose stack traces or internal errors to API responses or client-side code
- Never hardcode secrets or credentials

---

## Logging & Observability

- Use `logger` from `lib/logger.ts` in all server actions and API routes
- Never use `console.error`, `console.warn`, or `console.log` in production code paths
- `logger.error()` automatically forwards to Sentry when `NEXT_PUBLIC_SENTRY_DSN` is set

---

## Environment Variables

```bash
DATABASE_URL=           # Prisma direct connection
DIRECT_URL=             # Prisma migration connection
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SENTRY_DSN= # Optional
```

---

## Database Commands

```bash
npm run db:push         # Push schema to DB
npm run db:migrate      # Run migrations
npm run db:seed         # Seed database
npm run db:studio       # Open Prisma Studio
```

---

## Available Scripts

```bash
npm run dev             # Start development
npm run build           # Build for production
npm run start           # Start production server
npm run lint            # Lint code
npm run typecheck       # TypeScript check
npm run test            # Run tests (Vitest)
```