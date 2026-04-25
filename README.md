# SaaS Boilerplate

A production-ready Next.js 16 SaaS starter template with authentication, database, payments, and more.

## Features

### Core Features
- **Authentication**: Supabase Auth with email/password
- **Database**: Prisma ORM with PostgreSQL (Supabase)
- **Dashboard**: Protected routes with sidebar navigation
- **Forms**: react-hook-form + Zod validation
- **State Management**: Zustand with localStorage persistence
- **UI Components**: Custom Radix-based primitives

### SaaS Features
- **Plan System**: FREE/PRO plans with feature limits
- **Rate Limiting**: In-memory rate limiter for API routes
- **Logging**: Structured JSON logging with Sentry integration
- **Soft Delete**: All models support soft delete pattern

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 16.2.4 |
| Language | TypeScript 5 |
| Database | PostgreSQL (Supabase) |
| ORM | Prisma 6 |
| Auth | Supabase Auth |
| State | Zustand 5 |
| Forms | react-hook-form 7 + Zod 4 |
| UI | Radix UI + Tailwind CSS v4 |

## Getting Started

### 1. Install

```bash
cd D:/Programacion/saas-boilerplate
npm install
```

### 2. Environment Variables

```bash
cp .env.example .env.local
# Edit .env.local with your Supabase credentials
```

### 3. Setup Database

```bash
npm run db:push      # Push schema
npm run db:seed      # Seed data (optional)
```

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── (auth)/           # Auth routes
│   │   ├── (dashboard)/     # Protected dashboard
│   │   └── api/              # API routes
│   ├── components/
│   │   ├── ui/               # Button, Input, Card, Dialog, etc.
│   │   └── layout/           # Sidebar, Header, Shell
│   └── lib/
│       ├── actions/          # Server actions
│       ├── auth/             # Auth utilities
│       ├── db/               # Prisma client
│       ├── plan/             # Plan limits
│       ├── rate-limit/       # Rate limiting
│       ├── store/            # Zustand stores
│       └── supabase/         # Supabase clients
├── prisma/
│   └── schema.prisma         # Database schema
└── modules/                  # Optional modules
    ├── payments/
    └── exports/
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Lint code |
| `npm run typecheck` | TypeScript check |
| `npm run db:push` | Push schema to database |
| `npm run db:seed` | Seed database |

## License

MIT