# Hostinger Deployment

This project is intended for a Hostinger Node.js Web App connected to a GitHub repository. Do not deploy it as a static-only site because the enquiry form must persist submissions and send notifications.

Public brand: `ESMARINE`

Descriptor: `Marine Consultants & Surveys`

## 1. Confirm Hosting Plan

Confirm that the Hostinger plan supports Node.js Web Apps and MySQL. If the current plan does not support Node.js Web Apps, upgrade to a plan that does before launch.

Recommended runtime: Node.js LTS `24.x` if Hostinger offers it. If Hostinger has not added Node 24 yet, use the latest supported active LTS and test `npm run build` on that runtime before switching traffic.

## 2. Push to GitHub

```bash
git init
git add .
git commit -m "Build ESMARINE website"
git branch -M main
git remote add origin git@github.com:OWNER/es-marine-survey.git
git push -u origin main
```

## 3. Create the Node.js Web App

In Hostinger hPanel:

1. Open Websites.
2. Select the domain or hosting account.
3. Add a Node.js Web App.
4. Import the GitHub repository.
5. Select the supported Node.js LTS version.
6. Set the application root to the repository root.

## 4. Configure Commands

Install command:

```bash
npm ci
```

Build command:

```bash
npm run build
```

Start command:

```bash
npm run start
```

Do not run migrations automatically on every start.

## 5. Configure Environment Variables

Add production values in Hostinger before building. See `PRODUCTION-ENV-CHECKLIST.md` for the current checklist.

```dotenv
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://esmarinesurvey.com
BUSINESS_TIMEZONE=America/New_York
DATABASE_URL=mysql://USER:PASSWORD@HOST:3306/DATABASE
SMTP_HOST=
SMTP_PORT=
SMTP_SECURE=
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM_EMAIL=
SMTP_FROM_NAME=ESMARINE
ENQUIRY_NOTIFICATION_EMAIL=es@esmarinesurvey.com
WHATSAPP_ENABLED=false
TURNSTILE_ENABLED=false
RATE_LIMIT_WINDOW_SECONDS=900
RATE_LIMIT_MAX_REQUESTS=5
```

Keep `NEXT_PUBLIC_SITE_URL`, `BUSINESS_TIMEZONE`, `SMTP_FROM_NAME`, `ENQUIRY_NOTIFICATION_EMAIL`, and `WHATSAPP_ENABLED` as shown unless the owner provides a later change. Fill database and SMTP provider values in Hostinger only.

Email responsibilities are separate:

- Public email: `es@esmarinesurvey.com`, displayed on the website and in structured data.
- Enquiry recipient: `ENQUIRY_NOTIFICATION_EMAIL`, used by the backend notification workflow.
- Authenticated SMTP sender: `SMTP_FROM_EMAIL`, supplied by the SMTP provider.

## 6. Provision MySQL

1. Create a MySQL database in hPanel.
2. Create a database user with a strong password.
3. Restrict access where Hostinger allows it.
4. Build the `DATABASE_URL` using the exact Hostinger host, port, database, user, and password.

## 7. Run Prisma Migrations

After environment variables are configured and dependencies are installed:

```bash
npm run db:deploy
```

Run this as a controlled deployment step. Do not run `prisma migrate dev` in production.

The current migration set includes making enquiry `phone` and `portLocation` nullable. Confirm `npm run db:deploy` completes before testing the updated form in production.

## 8. Domain and SSL

1. Connect the production domain.
2. Confirm SSL is active.
3. Set `NEXT_PUBLIC_SITE_URL` to the final `https://` URL.
4. Rebuild after changing the public site URL.

## 9. SMTP Setup

Use an authenticated mailbox on a domain the business controls. Configure SPF, DKIM, and DMARC for the sending domain where available.

The application sends from `SMTP_FROM_EMAIL`, replies to the visitor email, and sends notifications to `ENQUIRY_NOTIFICATION_EMAIL`. The public email is `es@esmarinesurvey.com`; the authenticated SMTP sender may use that mailbox later, but it still must be configured through `SMTP_FROM_EMAIL`.

## 10. Meta WhatsApp Cloud API

WhatsApp is disabled because the public phone number has not been confirmed as a WhatsApp number. To enable later:

1. Create or use a Meta Business account.
2. Configure WhatsApp Cloud API.
3. Confirm the business WhatsApp number with the owner.
4. Create and approve a notification template.
5. Set:

```dotenv
WHATSAPP_ENABLED=true
WHATSAPP_GRAPH_API_VERSION=vXX.0
WHATSAPP_ACCESS_TOKEN=REPLACE_WITH_SECRET
WHATSAPP_PHONE_NUMBER_ID=REPLACE_WITH_ID
WHATSAPP_BUSINESS_ACCOUNT_ID=REPLACE_WITH_ID
WHATSAPP_NOTIFICATION_TO=REPLACE_WITH_E164_NUMBER
WHATSAPP_TEMPLATE_NAME=REPLACE_WITH_APPROVED_TEMPLATE
WHATSAPP_TEMPLATE_LANGUAGE=en
```

Do not use WhatsApp Web automation, personal-session cookies, or unofficial libraries.

## 11. Optional Turnstile

To enable Cloudflare Turnstile:

```dotenv
TURNSTILE_ENABLED=true
NEXT_PUBLIC_TURNSTILE_SITE_KEY=REPLACE_WITH_PUBLIC_KEY
TURNSTILE_SECRET_KEY=REPLACE_WITH_SECRET
```

Rebuild after setting the public site key.

## 12. Production Smoke Test

Before switching traffic:

1. Open `/`, `/about`, `/services`, `/contact`, `/privacy`, and `/thank-you`.
2. Submit a test enquiry from Home.
3. Submit a test enquiry from Contact.
4. Submit a test enquiry without phone or port/location.
5. Confirm the database rows are created.
6. Confirm email delivery, including `Not provided` for missing optional phone and location.
7. Confirm WhatsApp delivery if enabled and confirm missing optional values are omitted.
8. Confirm failures are recorded in `NotificationAttempt`.
9. Confirm `/sitemap.xml` and `/robots.txt`.
10. Confirm `/thank-you` is noindex.
11. Run Lighthouse on Home and Contact.

Before publishing, confirm the service list and any replacement vessel or inspection photographs with the owner. Do not use old-site stock photography unless ownership or license transfer is confirmed.

## 13. Search Console and Analytics

Connect Search Console after the final domain is live. Add analytics only after consent and privacy requirements are confirmed. Submit `/sitemap.xml` after launch.

## 14. Legacy Redirects

Before replacing an old WordPress site:

1. Crawl and export the old URL inventory.
2. Map old URLs to the closest new URLs.
3. Add permanent redirects in Hostinger or application middleware.
4. Test redirects before changing DNS.
5. Monitor 404s and Search Console after launch.
