# ESMARINE

Production-ready website and enquiry workflow for ESMARINE. The site is built as a code-first Node.js application for deployment to a Hostinger Node.js Web App from GitHub.

## Stack

- Next.js App Router, React, TypeScript strict mode
- Tailwind CSS
- Zod and React Hook Form
- Prisma ORM with MySQL
- Nodemailer SMTP notifications
- Optional Meta WhatsApp Cloud API notifications
- Vitest and Playwright
- ESLint and Prettier

## Local Setup

1. Install Node.js LTS compatible with the project engines. This repository was created against Node `v24.18.0`.
2. Install dependencies:

```bash
npm install
```

3. Copy `.env.example` to `.env` and fill the local values. A valid MySQL `DATABASE_URL` is needed for real enquiry persistence. For local-only testing, `NEXT_PUBLIC_SITE_URL` may be temporarily set to `http://localhost:3000`.
4. Generate Prisma client:

```bash
npm run db:generate
```

5. Apply local migrations:

```bash
npm run db:migrate
```

6. Start the development server:

```bash
npm run dev
```

## Verified Public Business Values

The public website values are centralized in `src/config/site.ts`:

- Production domain: `https://esmarinesurvey.com`
- Brand name: `ESMARINE`
- Descriptor: `Marine Consultants & Surveys`
- Public business name: `ESMARINE`
- Public email: `es@esmarinesurvey.com`
- Public phone: `+1 571-432-6615`
- Telephone link: `tel:+15714326615`
- Business address: `13412 Matthews Vista Dr`, `Centreville, VA 20120`, `USA`
- Business timezone: `America/New_York`
- LinkedIn: `https://www.linkedin.com/company/esmarine/`

The public phone number is not treated as a WhatsApp number.

## Environment Variables

Business and integration values are configured through environment variables and editable public facts in `src/config/site.ts`.

Production requires:

- `NEXT_PUBLIC_SITE_URL`
- `BUSINESS_TIMEZONE`
- `DATABASE_URL`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASSWORD`
- `SMTP_FROM_EMAIL`
- `SMTP_FROM_NAME`
- `ENQUIRY_NOTIFICATION_EMAIL`

Email responsibilities are separate:

- Public email: displayed on the website and in public structured data.
- Enquiry recipient: `ENQUIRY_NOTIFICATION_EMAIL`, used by the backend notification workflow.
- Authenticated SMTP sender: `SMTP_FROM_EMAIL`, used by the SMTP provider.

Optional integrations:

- WhatsApp: keep `WHATSAPP_ENABLED=false` until the business WhatsApp number and Meta Cloud API template are confirmed.
- Turnstile: set `TURNSTILE_ENABLED=true` and provide both public and secret keys.
- Analytics: set `NEXT_PUBLIC_GA_MEASUREMENT_ID` only after consent requirements are confirmed.

## Commands

```bash
npm run dev
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
npm run start
npm run db:generate
npm run db:migrate
npm run db:deploy
```

## Architecture

- `src/app` contains public routes, SEO metadata routes, and the enquiry API.
- `src/components` contains layout, marketing, form, SEO, and UI components.
- `src/config/site.ts` centralizes editable business data, CTAs, service names, and SEO defaults.
- `src/content/site-content.ts` centralizes editable Home, About, Services, Contact, FAQ, and service-group copy.
- `src/content/site-images.ts` centralizes local image paths, alt text, dimensions, fallbacks, and placement purpose.
- `src/lib/validation` contains shared client/server validation.
- `src/lib/enquiries` contains the submission workflow and repository boundary.
- `src/lib/notifications` contains email and WhatsApp provider adapters.
- `prisma` contains the MySQL data model and migration.
- `tests` contains unit, integration, and Playwright E2E coverage.

## Enquiry Flow

1. Visitor submits the shared form on Home or Contact.
2. Client-side validation improves ergonomics; server-side validation remains authoritative.
3. The API checks origin, body size, rate limit, honeypot, optional Turnstile, duplicate rapid submissions, and schema validity.
4. The enquiry is saved to MySQL with a readable reference.
5. Email notification is sent when SMTP is configured.
6. WhatsApp notification is attempted only when enabled and fully configured.
7. Each notification outcome is recorded separately.
8. The visitor is redirected to `/thank-you?reference=...`.

The enquiry form requires full name, email, vessel name or IMO number, preferred survey date, survey type, and privacy consent. Company, phone or WhatsApp, port or location, vessel/project details, and additional message are optional. When phone or location are absent, email notifications show `Not provided` and WhatsApp notifications omit the empty values.

## Owner Values Still Needed

- WhatsApp business number, if WhatsApp public contact or notifications should be enabled
- Final confirmation of the service list and scope wording before production publication
- Ownership or license confirmation for any vessel or marine inspection photography
- Business hours
- Service regions
- Legal company name or registration details, if they should be displayed
- SMTP mailbox credentials
- Meta WhatsApp Cloud API credentials and approved template
- Analytics and Search Console IDs
- Final privacy/legal review
