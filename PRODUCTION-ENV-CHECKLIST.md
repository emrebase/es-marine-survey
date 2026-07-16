# Production Environment Checklist

Use this checklist when configuring Hostinger or another production Node.js environment. Do not commit a real `.env` file.

## Verified Non-Secret Values

Brand name: `ESMARINE`

Descriptor: `Marine Consultants & Surveys`

```dotenv
NEXT_PUBLIC_SITE_URL=https://esmarinesurvey.com
BUSINESS_TIMEZONE=America/New_York
ENQUIRY_NOTIFICATION_EMAIL=es@esmarinesurvey.com
SMTP_FROM_NAME=ESMARINE
WHATSAPP_ENABLED=false
```

## Provider Values Still Required

```dotenv
DATABASE_URL=mysql://USER:PASSWORD@HOST:3306/DATABASE
SMTP_HOST=
SMTP_PORT=
SMTP_SECURE=
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM_EMAIL=
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_BUSINESS_ACCOUNT_ID=
WHATSAPP_NOTIFICATION_TO=
WHATSAPP_TEMPLATE_NAME=
WHATSAPP_TEMPLATE_LANGUAGE=en
NEXT_PUBLIC_GA_MEASUREMENT_ID=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
```

## Email Responsibilities

Public email: `es@esmarinesurvey.com`

This is displayed on the website and used in public structured data.

Enquiry recipient: `ENQUIRY_NOTIFICATION_EMAIL`

This controls where backend enquiry notifications are delivered. For production, set it to `es@esmarinesurvey.com` unless the owner supplies a different recipient mailbox.

Authenticated SMTP sender: `SMTP_FROM_EMAIL`

This must be a mailbox authenticated with the SMTP provider. It may later be the same mailbox as the public email, but the application treats it as a separate configuration responsibility.

## WhatsApp Status

WhatsApp public contact links and floating buttons remain disabled. Activate WhatsApp only after the owner confirms the business WhatsApp number and Meta WhatsApp Cloud API template details.
