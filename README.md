# Jeevanantham Portfolio V2

Fast, modern personal portfolio built with Astro: services, projects, blog, contact form, and admin dashboard. Inspired by [reem.dev](https://reem.dev).

## Tech stack

| Category  | Tool / Service           |
| --------- | ------------------------ |
| Frontend  | Astro (static + islands) |
| Styling   | Tailwind CSS             |
| DB        | Supabase (Postgres)      |
| Email     | Resend                   |
| Hosting   | Vercel                   |
| Analytics | Plausible                |
| Errors    | Sentry                   |
| Push      | FCM / Web Push           |
| Tests     | Vitest, Playwright, k6   |

## Project structure

```
.
├── astro.config.mjs
├── package.json
├── public/
├── src/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── styles/
│   ├── content/          # Markdown blog (content collection)
│   ├── content.config.ts
│   ├── data/
│   ├── lib/
│   └── services/api/     # Supabase, Resend, rate limit
├── tests/
│   ├── unit/
│   ├── e2e/
│   └── load/
└── README.md
```

## Commands

| Command             | Action                            |
| ------------------- | --------------------------------- |
| `npm install`       | Install dependencies              |
| `npm run dev`       | Start dev server (localhost:4321) |
| `npm run build`     | Build for production              |
| `npm run preview`   | Preview production build          |
| `npm run test`      | Run Vitest (unit)                 |
| `npm run test:unit` | Vitest run once                   |
| `npm run test:e2e`  | Playwright E2E (starts preview)   |
| `npm run test:load` | k6 load test for `/api/contact`   |

## Environment variables

Copy `.env.example` to `.env` and fill in values.

| Variable                    | Required                              | Description                                             |
| --------------------------- | ------------------------------------- | ------------------------------------------------------- |
| `SUPABASE_URL`              | Yes (for contact/admin)               | Supabase project URL                                    |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes (for contact API, admin contacts) | Service role key                                        |
| `SUPABASE_ANON_KEY`         | Yes (for admin login)                 | Anon/public key                                         |
| `RESEND_API_KEY`            | Yes (for contact emails)              | Resend API key                                          |
| `FROM_EMAIL`                | No                                    | Sender email (default Resend onboarding)                |
| `ADMIN_EMAIL`               | No                                    | Receives contact form copies                            |
| `SENTRY_DSN`                | No                                    | Sentry project DSN                                      |
| `PUBLIC_BOOKING_EMBED_URL`  | No                                    | Calendly/TidyCal embed URL for pricing page             |
| `PUBLIC_VAPID_PUBLIC_KEY`   | No                                    | Web Push VAPID public key for blog subscribe            |
| `NOTIFY_PUSH_SECRET`        | No                                    | Secret for `/api/notify-push` (trigger push on publish) |

## Integrations

### Supabase

- Create a project at [supabase.com](https://supabase.com).
- **contacts** table: `id` (uuid, default gen_random_uuid()), `name` (text), `email` (text), `message` (text), `created_at` (timestamptz, default now()).
- **push_subscriptions** (optional): `id` (uuid), `endpoint` (text, unique), `keys_p256dh` (text), `keys_auth` (text), `user_agent` (text), `created_at` (timestamptz). For FCM / Web Push subscribe.
- Enable Auth and create an admin user for `/admin` login.

### Resend

- Sign up at [resend.com](https://resend.com), verify your domain, add `RESEND_API_KEY` and `FROM_EMAIL`.

### Plausible

- Add your site at [plausible.io](https://plausible.io). The script is included in the layout when `import.meta.env.PROD` is true (domain: jeevanantham.site).

### Sentry

- Create a project and set `SENTRY_DSN`. The Astro integration is enabled when `SENTRY_DSN` is set.

### Rate limiting

- Contact API is limited to 5 requests per IP per hour (in-memory; use Upstash Redis or similar for multi-instance consistency).

### Optional: Cloudflare Turnstile

- Add Turnstile to the contact form and verify the token in `/api/contact` before inserting/emailing. See Cloudflare docs.

## Deployment (Vercel)

1. Connect the GitHub repo to Vercel.
2. Set all environment variables in the Vercel project.
3. Build command: `npm run build` (or default). Output: `dist`.
4. Add custom domain (e.g. jeevanantham.site), DNS, and SSL.
5. Enable Vercel Analytics and 404 monitoring if desired.

## Admin panel

- **Login:** `/admin/login` (Supabase Auth email/password).
- **Dashboard:** `/admin` (protected). Lists contact submissions from Supabase.
- Blog posts are markdown in `src/content/blog/`. To notify subscribers when you publish, call `POST /api/notify-push` with header `x-notify-secret: NOTIFY_PUSH_SECRET` and body `{ "title": "Post title", "url": "/blog/slug" }`. Implement sending via FCM Admin SDK or web-push using the `push_subscriptions` table.

## k6 load test

```bash
k6 run tests/load/contactForm.js
# Against production:
k6 run -e BASE_URL=https://jeevanantham.site tests/load/contactForm.js
```

## License

Private / All rights reserved.
