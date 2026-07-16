# Hostinger Deployment Values

Copy these values into Hostinger hPanel when creating the managed Node.js Web App. Do not commit real production secrets or create a production `.env` file in this repository.

## Repository

Repository:

```text
https://github.com/emrebase/es-marine-survey.git
```

Branch:

```text
main
```

Framework:

```text
Next.js
```

Package manager:

```text
npm
```

The repository includes `package-lock.json`, so use `npm ci` for repeatable production installs.

## Node.js

Node.js version:

```text
24.x
```

Package engine range:

```text
>=24 <25
```

npm engine range:

```text
>=11
```

Do not choose a runtime below Node.js 24 for this deployment. The current dependency set is compatible with Node.js 24, and the repository engine range intentionally pins production to Node 24.x.

## Commands

Install command:

```bash
npm ci
```

Build command:

```bash
npm run build
```

Production start command:

```bash
npm run start
```

Prisma generate command:

```bash
npm run db:generate
```

Prisma production migration command:

```bash
npm run db:deploy
```

Do not run Prisma production migrations automatically as part of every application startup.

## Output Directory

For a Hostinger managed Node.js Web App using `npm run start`, no separate static output directory is required.

If Hostinger asks for a build output directory, use:

```text
.next
```

This project must not be converted to a static export. The enquiry API, database persistence, rate limiting, and notification workflow require a Node.js server runtime.

Next.js standalone output is not currently enabled in `next.config.ts`, and it is not required for the current `next start` deployment path.

## Production Environment Template

Copy this template into Hostinger environment variables and replace only the placeholder values in hPanel. Do not write real passwords into Markdown, Git, or committed files.

```dotenv
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://esmarinesurvey.com
BUSINESS_TIMEZONE=America/New_York

DATABASE_URL=mysql://HOSTINGER_DB_USER:URL_ENCODED_PASSWORD@HOSTINGER_DB_HOST:3306/HOSTINGER_DB_NAME

SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=es@esmarinesurvey.com
SMTP_PASSWORD=REPLACE_IN_HOSTINGER_ONLY
SMTP_FROM_EMAIL=es@esmarinesurvey.com
SMTP_FROM_NAME=ESMARINE
ENQUIRY_NOTIFICATION_EMAIL=es@esmarinesurvey.com

WHATSAPP_ENABLED=false
TURNSTILE_ENABLED=false

RATE_LIMIT_WINDOW_SECONDS=900
RATE_LIMIT_MAX_REQUESTS=5
```

The `SMTP_HOST`, `SMTP_PORT`, and `SMTP_SECURE` values above apply only if `es@esmarinesurvey.com` uses Hostinger Email. If another mail provider hosts the mailbox, use that provider's authenticated SMTP host, port, and security settings instead.

Keep WhatsApp and Turnstile disabled until the owner supplies approved production credentials and the related setup has been tested.

## Database Deployment Plan

Preferred first-production-migration procedure:

1. Create the MySQL database in Hostinger hPanel.
2. Create a database user with a strong password.
3. Temporarily allow only the owner's current public IP through Hostinger Remote MySQL.
4. Do not enable Any Host or `%` access.
5. Open a fresh local PowerShell session.
6. Avoid saving the production database password in shell history where possible. For the current session, consider running:

```powershell
Set-PSReadLineOption -HistorySaveStyle SaveNothing
```

7. Set `DATABASE_URL` only in the local PowerShell session, using the Hostinger MySQL host, database, user, and URL-encoded password:

```powershell
$env:DATABASE_URL = "mysql://HOSTINGER_DB_USER:URL_ENCODED_PASSWORD@HOSTINGER_DB_HOST:3306/HOSTINGER_DB_NAME"
```

8. Apply committed Prisma migrations:

```powershell
npm.cmd run db:deploy
```

9. Verify migration status:

```powershell
npx.cmd prisma migrate status
```

10. Remove the Remote MySQL permission immediately after migrations are confirmed.
11. Close the PowerShell session so the temporary environment variable is cleared.

Do not write the production database password into `.env.local`, Markdown, Git, screenshots, tickets, chat logs, or committed files.

Fallback strategy, only with owner approval:

1. Configure production environment variables in Hostinger hPanel.
2. Deploy once to the temporary Hostinger domain.
3. Run `npm run db:deploy` from Hostinger's server-side terminal if available.
4. If no terminal is available, temporarily change the Hostinger build command for one deployment only to:

```bash
npm run db:deploy && npm run build
```

5. After the one-time migration succeeds, immediately restore the normal build command:

```bash
npm run build
```

Do not leave migrations attached to every build or every app start.

## Deployment Order

1. Confirm Hostinger Node.js Web App support.
2. Create Hostinger MySQL database.
3. Create or verify `es@esmarinesurvey.com` mailbox.
4. Prepare production environment variables.
5. Import the GitHub repository.
6. Choose `main` branch.
7. Deploy first to Hostinger temporary domain.
8. Apply Prisma migrations.
9. Verify public pages.
10. Submit a real controlled form test.
11. Verify database row.
12. Verify email notification.
13. Review runtime and deployment logs.
14. Only then connect `esmarinesurvey.com`.
15. Verify SSL.
16. Verify sitemap and robots.
17. Keep the old WordPress site recoverable during cutover.

## Production Test Checklist

Test these routes:

- `/`
- `/about`
- `/services`
- `/contact`
- `/privacy`
- `/thank-you`
- `/sitemap.xml`
- `/robots.txt`
- 404 route

Verify these production behaviors:

- Local images load from the deployed site.
- LinkedIn carousel displays correctly.
- Enquiry persistence creates a database row.
- SMTP delivery succeeds.
- Email notification uses the visitor email as the reply-to address.
- Form accepts optional phone submission behavior as designed.
- Form accepts optional port/location submission behavior as designed.
- Rate limiting protects repeated submissions.
- Mobile view is usable on narrow screens.
- Canonical URLs use `https://esmarinesurvey.com`.
- JSON-LD is present and valid.
- HTTPS is active.
- No mixed content is reported by the browser.

## Compatibility Notes

- `package.json` includes `engines.node` with `>=24 <25`.
- `package.json` includes `engines.npm` with `>=11`.
- `npm run build` runs `prisma generate && next build`.
- `npm run start` runs `next start`.
- `npm run db:deploy` runs `prisma migrate deploy`.
- `prisma.config.ts` reads `DATABASE_URL` from the environment for migrations.
- `src/lib/db.ts` reads `DATABASE_URL` from the environment for runtime database access.
- `src/lib/env.ts` requires production database and SMTP settings when `NODE_ENV=production`.
- `next.config.ts` does not enable static export or standalone output.
