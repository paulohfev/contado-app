# Contado

A personal financial tracker built with Next.js and Supabase.

## Running locally

### Prerequisites

- Node.js 20.9 or later, with npm
- Docker, to run Supabase locally

### Setup

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Start Supabase. The first run downloads its Docker images and applies the migrations.

   ```bash
   npx supabase start
   ```

3. Create your environment file:

   ```bash
   cp .env.example .env.local
   ```

   Run `npx supabase status -o env` and copy the values into `.env.local`:

   | `.env.local` variable | Value from Supabase |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | `API_URL` |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `ANON_KEY` |
   | `SUPABASE_SERVICE_ROLE_KEY` | `SERVICE_ROLE_KEY` |

4. Create a user. The app has no sign-up page, so open Supabase Studio at [http://127.0.0.1:54323](http://127.0.0.1:54323), go to **Authentication**, and add a user with an email and password.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) and sign in.

To stop Supabase, run `npx supabase stop`.

### Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Generate route types and check TypeScript |
| `npm test` | Run the Jest tests (Supabase does not need to be running) |

## Directories

```
.
├── .github/workflows/   CI checks and deployment of the develop branch
├── app/                 Application code (Next.js App Router)
│   ├── api/             Backend API routes, services, etc.
│   ├── components/      Components shared across pages
│   │   └── ui/          Local wrappers around Material UI components
│   ├── dashboard/       Components, sample data and styles for the dashboard
│   ├── lib/             Shared logic
│   │   ├── api/         Client-side requests to the app's API
│   │   ├── supabase/    Supabase clients, session handling and route protection
│   │   └── validation/  Input validation schemas
│   ├── login/           Login page and form
│   ├── providers/       React context providers (TanStack Query)
│   └── theme/           Material UI theme and theme provider
├── public/              Static assets
└── supabase/            Local Supabase configuration and database migrations
```

The dashboard page itself is `app/page.tsx`, and `proxy.ts` in the project root redirects signed-out visitors to the login page.

Unit tests live in a `__tests__` folder next to the code they cover.
