# AGENTS.md — ESMARINE

## 1. Mission

Build a production-ready, conversion-focused marine survey website for **ESMARINE** from an empty repository.

Act as both:

- a senior full-stack software engineer responsible for architecture, security, testing, deployment, and maintainability;
- a senior B2B maritime marketer responsible for positioning, trust, SEO, lead generation, and clear English copy.

The primary business outcome is to turn qualified visitors into survey enquiries that can be followed up by phone, email, or WhatsApp.

Do not produce a throwaway prototype. Build a maintainable, deployable application with a professional finish.

---

## 2. Platform decision and deployment target

This is a **code-first repository project**.

### Required target

Deploy as a **Hostinger Node.js Web App** from a GitHub repository.

### Do not use

- WordPress
- Hostinger Website Builder
- a drag-and-drop page builder
- ASP.NET MVC/Core unless the owner explicitly changes the deployment target to a Hostinger VPS
- a static-only build that cannot process and persist enquiries

The previous “Hostinger Website Builder only” requirement is superseded by this repository-based implementation. A website-builder project cannot be fully implemented, tested, versioned, and deployed by Codex as a normal software repository.

If the existing Hostinger plan does not support Node.js Web Apps, complete the application locally and document the exact hosting-plan requirement in `DEPLOYMENT.md`. Do not weaken the application to fit an unsuitable plan.

---

## 3. Autonomy and working rules

The repository may initially be empty. Initialize the complete project without waiting for boilerplate.

Make reasonable, conservative decisions and continue unless a missing value is a genuine external credential or business fact.

Use placeholders only for facts that must come from the owner, including:

- notification email address;
- public phone and WhatsApp number;
- business address;
- service regions;
- company registration information;
- social links;
- analytics IDs;
- SMTP credentials;
- Meta WhatsApp Cloud API credentials.

Centralize editable business data in `src/config/site.ts`. Never scatter phone numbers, email addresses, company facts, URLs, or SEO defaults across components.

Never invent:

- certifications;
- memberships;
- years of experience;
- customer counts;
- testimonials;
- client logos;
- ports served;
- response-time guarantees;
- office addresses;
- surveyor names or qualifications.

Use clearly labeled placeholders where verified information is unavailable.

---

## 4. Recommended technical stack

Use the latest stable releases compatible with the selected Node.js LTS runtime.

- Next.js with App Router
- React
- TypeScript with strict mode
- Tailwind CSS
- Zod for shared validation
- React Hook Form for client-side form ergonomics
- Prisma ORM
- MySQL in production
- Nodemailer with authenticated SMTP
- Meta WhatsApp Cloud API through a small provider adapter
- Vitest for unit/integration tests
- Playwright for critical end-to-end flows
- ESLint and Prettier

Use `npm` consistently unless the repository already establishes another package manager.

Do not add a dependency when a small, readable native implementation is sufficient.

---

## 5. Required repository structure

Use a clear structure similar to:

```text
src/
  app/
    page.tsx
    about/page.tsx
    services/page.tsx
    contact/page.tsx
    privacy/page.tsx
    thank-you/page.tsx
    api/
      enquiries/route.ts
    sitemap.ts
    robots.ts
    layout.tsx
    not-found.tsx
  components/
    layout/
    marketing/
    forms/
    ui/
  config/
    site.ts
  lib/
    db.ts
    env.ts
    rate-limit.ts
    validation/
    notifications/
      email.ts
      whatsapp.ts
      types.ts
    seo/
  styles/
prisma/
  schema.prisma
  migrations/
public/
tests/
  unit/
  integration/
  e2e/
.env.example
README.md
DEPLOYMENT.md
SEO-CHECKLIST.md
CONTENT-EDITING.md
```

The exact structure may vary, but boundaries between UI, domain logic, validation, persistence, and third-party integrations must remain explicit.

---

## 6. Website language and audience

The primary website language is **English**.

Write for an international maritime B2B audience:

- vessel owners;
- ship operators and managers;
- charterers;
- insurers and brokers;
- buyers and sellers;
- legal and claims teams;
- technical departments.

Tone:

- professional;
- concise;
- independent;
- technically credible;
- responsive;
- factual;
- reassuring without exaggeration.

Avoid generic corporate filler and excessive maritime jargon. Explain value in operational terms.

---

## 7. Brand and visual direction

### Brand name

**ESMARINE**

### Color system

Use accessible variants of:

- Navy: `#0B1F33`
- Deep navy: `#071522`
- White: `#FFFFFF`
- Light gray: `#F4F6F8`
- Mid gray: `#667085`
- Border gray: `#D9E0E7`
- Optional restrained maritime accent: `#2F6F73`

Navy, white, and gray must dominate.

### Style

- professional;
- minimal;
- trustworthy;
- premium but not luxurious;
- generous whitespace;
- strong visual hierarchy;
- restrained use of icons and animation;
- no visual clutter;
- no carousel;
- no autoplay media;
- no fake counters.

Use a modern sans-serif through `next/font`.

### Form appearance

Use the supplied survey-form screenshot as a visual reference:

- labels above inputs;
- large rounded fields;
- two columns on desktop where appropriate;
- one column on mobile;
- clear required-field indicators;
- strong keyboard focus states;
- comfortable spacing;
- inline validation;
- visible submit state and success state.

Do not copy third-party branding or proprietary assets from the screenshot.

### Images

Use only:

- owner-supplied images;
- original SVG/graphic assets created in the repository;
- clearly licensed assets with attribution recorded in documentation.

Do not pull random remote images into production. The site must still look complete if photography has not yet been provided. Use an elegant maritime graphic, vessel silhouette, chart-line motif, or ocean/grid treatment as a temporary hero visual.

---

## 8. Required pages and routes

Build these public routes:

1. `/` — Home
2. `/about` — About
3. `/services` — Services
4. `/contact` — Contact / Request a Quote
5. `/privacy` — Privacy notice
6. `/thank-you` — Confirmation page, set to `noindex`

The main navigation must contain:

- Home
- About
- Services
- Contact
- Request a Quote button

Use a sticky but unobtrusive header. Include a compact footer with business contact placeholders, quick links, services, privacy link, and copyright.

---

## 9. Page content and conversion structure

Use the following copy as the baseline. Refine for clarity and layout, but do not change the business meaning or add unsupported claims.

### 9.1 Home page

#### Hero

**Eyebrow:**
Independent Marine Survey & Technical Inspection

**H1:**
Independent Marine Surveys. Clear Findings. Confident Decisions.

**Body:**
Professional vessel inspections, condition reporting, damage assessment, pre-purchase surveys, and technical consulting for owners, operators, insurers, and buyers.

**Primary CTA:**
Request a Quote

**Secondary CTA:**
Explore Services

**Trust line:**
Clear scope. Evidence-based findings. Practical reporting.

#### Core services section

**Heading:**
Marine Survey Services Built Around Your Decision

Cards:

1. **Vessel Condition Surveys**
   Independent assessment of a vessel’s visible condition, systems, equipment, and areas requiring attention.

2. **Damage Surveys**
   Timely inspection and documentation of marine damage to support technical review, claims handling, and repair decisions.

3. **Pre-Purchase & Pre-Delivery Surveys**
   Structured inspections that help buyers, owners, and operators evaluate condition before acceptance or acquisition.

4. **Technical Consulting**
   Practical technical support for vessel condition, repair scope, maintenance priorities, and marine projects.

5. **Condition Reports**
   Clear, organized reports supported by observations, photographs, and actionable findings.

6. **Project & Attendance Support**
   On-site attendance and reporting for defined vessel or marine project requirements.

#### Why choose section

**Heading:**
A Clearer View of Vessel Condition

Use these points:

- Scope aligned before attendance
- Clear and objective observations
- Practical, decision-ready reports
- Responsive communication
- Confidential handling of enquiry and survey information

Do not imply statutory authority, class approval, or certification unless verified later.

#### Process section

**Heading:**
From Enquiry to Report

Steps:

1. **Share the vessel and survey requirement**
   Provide the vessel or IMO number, preferred date, location, and survey type.

2. **Confirm scope and availability**
   The request is reviewed and the next steps, scope, and commercial details are confirmed.

3. **Survey attendance**
   The agreed inspection is carried out at the vessel or project location.

4. **Receive clear findings**
   Findings are organized into a practical report for review and decision-making.

#### Final CTA

**Heading:**
Need a Marine Survey or Technical Attendance?

**Body:**
Leave the vessel details and preferred survey date. We will review the request and contact you directly.

**CTA:**
Leave Your Details

Place the full enquiry form directly on the Home page near the bottom.

---

### 9.2 About page

**SEO H1:**
Independent Marine Survey Support

Baseline copy:

> ESMARINE provides independent vessel inspection, condition reporting, damage survey, and technical consulting support for maritime stakeholders. Each assignment begins with a clearly defined scope and is approached with objective observation, practical communication, and disciplined reporting.

Add sections:

- **Our Approach** — clarify scope, inspect methodically, document evidence, communicate material findings.
- **Who We Support** — owners, operators, managers, insurers, brokers, buyers, sellers, and technical teams.
- **Reporting Principles** — clear structure, factual language, relevant photography, practical prioritization.

Include a CTA to the enquiry form.

Do not create a fictional founder story or team biography.

---

### 9.3 Services page

**H1:**
Marine Survey and Vessel Inspection Services

Create detailed sections for:

#### Vessel Inspection and Condition Survey

Explain visible-condition inspection, machinery-space observations where included in scope, deck and hull areas, equipment, documentation review where available, and reporting of observed deficiencies.

#### Damage Survey

Explain attendance, observed damage documentation, probable scope considerations without making unsupported causation claims, repair-progress support when commissioned, and photographic reporting.

#### Pre-Purchase Survey

Explain decision support for prospective buyers. State explicitly that scope and limitations are agreed before inspection.

#### Pre-Delivery Survey

Explain condition review before acceptance, handover, or delivery against the agreed scope.

#### Technical Consulting

Explain practical review of vessel condition, repair scope, maintenance priorities, and project questions.

#### Condition and Technical Reporting

Explain concise executive summary, observations, photographs, limitations, and prioritized findings.

Each service section must end with a contextual CTA such as “Discuss this survey” or “Request availability”.

Add an FAQ section containing only conservative, supportable questions:

- What information is needed to request a survey?
- How quickly can availability be confirmed?
- What will the report include?
- Can the scope be customized?
- Which vessel documents should be prepared?

Do not state fixed turnaround times unless configured by the owner.

---

### 9.4 Contact page

**H1:**
Request a Marine Survey Quote

Intro:

> Share the vessel, location, preferred date, and survey requirement. Your enquiry will be reviewed and followed up using the contact details you provide.

Display:

- enquiry form;
- public email placeholder;
- public phone placeholder;
- WhatsApp contact button;
- business hours placeholder;
- service-area placeholder.

Do not display a map until a verified office address is provided.

---

### 9.5 Privacy page

Create a plain-English privacy notice covering:

- information collected;
- purpose of processing enquiries;
- email and WhatsApp notifications to the business;
- storage and retention;
- service providers;
- security;
- data subject/contact rights;
- analytics and cookies if enabled.

Mark sections requiring legal review with concise comments in the source and document them in `CONTENT-EDITING.md`.

Do not claim GDPR/KVKK compliance as a certification. Implement privacy-conscious defaults.

---

## 10. Enquiry form specification

The same reusable form component must appear:

- near the bottom of the Home page;
- on the Contact page.

### Fields

| Field | Input type | Required |
|---|---|---:|
| Full name | text | Yes |
| Company | text | No |
| Email | email | Yes |
| Phone / WhatsApp | tel | Yes |
| Vessel name or IMO number | text | Yes |
| Port or location | text | Yes |
| Preferred date of survey | date | Yes |
| Type of survey | select | Yes |
| Vessel / project details | textarea | No |
| Additional message | textarea | No |
| Privacy consent | checkbox | Yes |

### Survey type options

- Vessel Condition Survey
- Damage Survey
- Pre-Purchase Survey
- Pre-Delivery Survey
- Technical Consulting
- Condition / Technical Report
- Other

### Validation requirements

Validate on both client and server.

- trim all strings;
- reject empty required values;
- validate email format;
- normalize phone input without destroying the original submitted value;
- accept vessel name, IMO number, or both;
- if the value appears to be an IMO number, validate the conventional seven-digit format and check digit;
- validate date as a real ISO date;
- reject obviously unreasonable payload sizes;
- require consent;
- never trust client validation;
- return field-specific, accessible errors.

The form must work without JavaScript through a normal server endpoint or progressive enhancement.

### Submission behavior

On a valid submission:

1. generate a human-readable enquiry reference;
2. save the enquiry in the database;
3. send a formatted email notification to the business;
4. attempt a WhatsApp notification when the integration is configured;
5. record individual notification outcomes;
6. show a clear success message and reference;
7. redirect or link to `/thank-you`;
8. never expose internal errors or credentials to the visitor.

A WhatsApp failure must not discard a successfully saved enquiry or suppress the email notification.

### Email notification content

Subject format:

```text
New Marine Survey Enquiry — {vesselOrImo} — {surveyDate}
```

Include:

- enquiry reference;
- submitted date/time in UTC and configured business timezone;
- full name;
- company;
- email;
- phone;
- vessel or IMO;
- port/location;
- requested date;
- survey type;
- project details;
- message;
- source page;
- privacy-consent timestamp.

Send both HTML and plain-text versions.

Set `replyTo` to the visitor’s validated email, but send from an authenticated domain mailbox.

### WhatsApp notification

Implement through an interface so the provider can be disabled or replaced.

The initial production provider is Meta WhatsApp Cloud API.

The internal notification should be concise and include:

- “New marine survey enquiry”
- reference
- vessel / IMO
- survey type
- date
- location
- contact name
- phone
- email

Do not send sensitive data beyond the submitted enquiry fields.

When credentials or an approved template are unavailable:

- keep the provider disabled;
- log a structured configuration warning;
- keep email and database submission fully functional;
- document setup in `DEPLOYMENT.md`.

Never use browser automation, unofficial WhatsApp Web libraries, scraped sessions, or personal-session cookies.

---

## 11. Data model

Use a database model similar to:

```text
Enquiry
- id
- reference
- fullName
- company
- email
- phone
- vesselOrImo
- portLocation
- surveyDate
- surveyType
- projectDetails
- message
- sourcePath
- consentAccepted
- consentAt
- status
- createdAt
- updatedAt

NotificationAttempt
- id
- enquiryId
- channel
- provider
- status
- externalId
- errorCode
- errorMessage
- attemptedAt
```

Use enums where appropriate.

Default enquiry status: `NEW`.

Never log full form payloads in production application logs. Store PII only in the intended database and notification channels.

Add indexes for:

- reference;
- createdAt;
- status;
- email;
- vesselOrImo.

---

## 12. Security and abuse prevention

Implement production-grade basics:

- server-side schema validation;
- honeypot field;
- IP-based or fingerprint-aware rate limiting;
- optional Cloudflare Turnstile controlled by environment variables;
- secure HTTP headers;
- Content Security Policy compatible with the actual site;
- no secrets in client bundles;
- no secrets committed to Git;
- parameterized database access through the ORM;
- safe error messages;
- structured server logs with PII redaction;
- dependency audit;
- protection against duplicate rapid submissions;
- maximum request body size;
- CSRF-aware design for state-changing requests;
- HTTPS-only production assumptions;
- no open redirect;
- no HTML injection in notification templates.

Do not create a public enquiry-list endpoint.

An admin dashboard is out of scope for the initial release unless explicitly requested. The database exists for resilience and future CRM/admin integration.

---

## 13. SEO requirements

SEO is a core deliverable, not an afterthought.

### Technical SEO

Implement:

- unique title and meta description per page;
- canonical URLs;
- semantic HTML;
- exactly one clear H1 per page;
- logical H2/H3 hierarchy;
- XML sitemap;
- robots.txt;
- Open Graph metadata;
- Twitter card metadata;
- favicon and web manifest;
- clean URLs;
- descriptive internal links;
- breadcrumb markup where useful;
- image alt text;
- fast initial render;
- noindex for `/thank-you`;
- 404 page;
- redirect policy for legacy WordPress URLs after the old URL inventory is provided.

### Structured data

Use valid JSON-LD for applicable entities:

- `Organization`
- `ProfessionalService` or the most accurate supported local/business type
- `WebSite`
- `Service`
- `BreadcrumbList`
- `FAQPage` only where the FAQ is visibly rendered

Do not insert ratings, reviews, prices, addresses, or geographic claims that have not been verified.

### Page metadata baseline

Home title:

```text
Marine Surveyor & Vessel Inspection Services | ESMARINE
```

Home description:

```text
Independent vessel inspections, condition reports, damage surveys, pre-purchase surveys, and technical consulting. Request a marine survey quote.
```

About title:

```text
About ESMARINE | Independent Marine Survey Support
```

About description:

```text
Learn about ESMARINE’s objective approach to vessel inspection, condition reporting, damage surveys, and technical marine support.
```

Services title:

```text
Marine Survey Services | Vessel Inspections & Condition Reports
```

Services description:

```text
Marine condition surveys, damage surveys, pre-purchase and pre-delivery inspections, technical consulting, and evidence-based reporting.
```

Contact title:

```text
Request a Marine Survey Quote | ESMARINE
```

Contact description:

```text
Send vessel or IMO details, port, preferred survey date, and contact information to request marine survey availability and a quote.
```

### Keyword themes

Use naturally and sparingly:

- marine surveyor;
- marine survey services;
- vessel inspection;
- vessel condition survey;
- damage survey;
- pre-purchase vessel survey;
- pre-delivery survey;
- ship condition report;
- marine technical consulting;
- vessel survey quote.

Do not keyword-stuff.

### Legacy-site migration

Create `SEO-CHECKLIST.md` with a section for:

- crawling the existing WordPress site;
- exporting current URLs, titles, descriptions, and indexed pages;
- mapping each old URL to the closest new URL;
- adding permanent redirects;
- preserving valuable content;
- checking Search Console;
- submitting the new sitemap;
- monitoring 404s and rankings after launch.

Do not remove the old site until redirects, analytics, forms, and production smoke tests are confirmed.

---

## 14. Conversion and marketing requirements

Every page must have one primary next action.

Use these CTA labels consistently:

- Request a Quote
- Leave Your Details
- Contact Us
- Discuss This Survey
- Request Availability

The Home page must answer, above the fold:

1. What service is offered?
2. Who is it for?
3. Why should the visitor trust the process?
4. What should the visitor do next?

Keep paragraphs short and scannable.

Use reassurance close to the form:

- “Your details will only be used to review and respond to this enquiry.”
- “No obligation. Scope and availability are confirmed before attendance.”

Do not use manipulative urgency, fake scarcity, intrusive popups, or unverified social proof.

Add a floating WhatsApp contact button only after a verified business WhatsApp number is configured. It must not obscure content or form controls on mobile.

---

## 15. Accessibility and UX

Target WCAG 2.2 AA practices.

Required:

- keyboard-accessible navigation;
- visible focus;
- proper labels;
- `aria-describedby` for errors;
- error summary where helpful;
- sufficient contrast;
- reduced-motion support;
- touch targets of practical size;
- no information conveyed only by color;
- skip-to-content link;
- meaningful button text;
- responsive layout down to narrow mobile widths;
- date field guidance;
- phone field accepting international formats;
- correct loading, success, and failure states.

Avoid using placeholder text as the only label.

---

## 16. Performance requirements

Target strong Core Web Vitals and a Lighthouse score of at least 90 in Performance, Accessibility, Best Practices, and SEO on representative production pages.

Use:

- Server Components by default;
- Client Components only where interaction requires them;
- optimized local fonts;
- `next/image` for raster images;
- responsive image sizes;
- lazy loading below the fold;
- minimal third-party scripts;
- no heavy animation library;
- bundle analysis before adding large dependencies;
- caching where safe;
- dynamic rendering only where required.

The enquiry endpoint must not be cached.

---

## 17. Environment variables

Create `.env.example` with documented placeholders such as:

```dotenv
NODE_ENV=development
NEXT_PUBLIC_SITE_URL=http://localhost:3000
BUSINESS_TIMEZONE=Europe/Istanbul

DATABASE_URL=mysql://USER:PASSWORD@HOST:3306/DATABASE

SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM_EMAIL=
SMTP_FROM_NAME=ESMARINE
ENQUIRY_NOTIFICATION_EMAIL=

WHATSAPP_ENABLED=false
WHATSAPP_GRAPH_API_VERSION=
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_BUSINESS_ACCOUNT_ID=
WHATSAPP_NOTIFICATION_TO=
WHATSAPP_TEMPLATE_NAME=
WHATSAPP_TEMPLATE_LANGUAGE=en

TURNSTILE_ENABLED=false
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=

RATE_LIMIT_WINDOW_SECONDS=900
RATE_LIMIT_MAX_REQUESTS=5

NEXT_PUBLIC_GA_MEASUREMENT_ID=
```

Validate environment variables at startup. Fail fast in production for mandatory email and database configuration. WhatsApp and analytics must remain optional feature flags.

Never place private environment variables behind a `NEXT_PUBLIC_` prefix.

---

## 18. Testing and quality gates

Write tests while implementing, not after the site is complete.

### Unit tests

Cover:

- enquiry schema;
- IMO check-digit validation;
- date validation;
- reference generation;
- notification message formatting;
- PII redaction;
- environment parsing.

### Integration tests

Cover:

- successful enquiry;
- invalid payload;
- honeypot submission;
- rate limit;
- database failure;
- email failure;
- WhatsApp failure after successful persistence;
- duplicate submission handling.

Mock external providers.

### End-to-end tests

Cover at minimum:

- navigation;
- mobile menu;
- Home-page enquiry submission;
- Contact-page enquiry submission;
- validation errors;
- successful thank-you path;
- keyboard-only form completion.

### Required commands before completion

Run and fix:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Run Playwright tests when the environment supports browsers.

Do not suppress TypeScript errors, lint errors, or failing tests to obtain a green build.

---

## 19. Documentation deliverables

### `README.md`

Include:

- project purpose;
- stack;
- local setup;
- environment variables;
- database migration commands;
- test commands;
- build commands;
- architecture summary.

### `DEPLOYMENT.md`

Include step-by-step Hostinger deployment:

1. Confirm the Hostinger plan supports Node.js Web Apps.
2. Push the repository to GitHub.
3. In hPanel, add a Node.js Web App and import the repository.
4. Select a supported Node.js LTS version.
5. Configure install, build, and start commands.
6. Add production environment variables.
7. provision and connect MySQL;
8. run Prisma migrations safely;
9. connect the domain;
10. confirm SSL;
11. configure authenticated SMTP;
12. configure Meta WhatsApp Cloud API;
13. perform production form tests;
14. verify notification delivery;
15. connect Search Console and analytics after consent requirements are satisfied;
16. apply legacy redirects before switching the domain.

Document the expected commands rather than relying on undocumented dashboard magic.

### `CONTENT-EDITING.md`

Explain how the owner can change:

- email;
- phone;
- WhatsApp;
- service area;
- business hours;
- page copy;
- SEO metadata;
- social links;
- form options;
- privacy content;
- hero imagery.

### `SEO-CHECKLIST.md`

Include pre-launch, launch-day, and post-launch checks.

---

## 20. Build and start conventions

Provide clear scripts similar to:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "prisma generate && next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test",
    "db:generate": "prisma generate",
    "db:migrate": "prisma migrate dev",
    "db:deploy": "prisma migrate deploy"
  }
}
```

Adjust commands for the final framework version if necessary.

Do not run production database migrations implicitly on every application start. Document and execute migrations as a controlled deployment step.

---

## 21. Definition of done

The project is complete only when:

- all required pages are implemented;
- the site is responsive and visually polished;
- the Home and Contact forms share one validated implementation;
- required fields match the specification;
- enquiries persist to the database;
- authenticated email notifications work;
- WhatsApp notification support is implemented behind configuration;
- provider failures are handled independently;
- security and spam controls are present;
- page metadata, sitemap, robots, canonicals, and JSON-LD are present;
- accessibility basics are verified;
- tests pass;
- production build passes;
- Hostinger deployment instructions are complete;
- no secrets are committed;
- no unverifiable business claims appear;
- all remaining owner-supplied values are listed in one final setup checklist.

---

## 22. Initial execution plan

When starting from an empty repository, proceed in this order:

1. Initialize Next.js, TypeScript, Tailwind, linting, formatting, and tests.
2. Create the shared site configuration and design tokens.
3. Build the global layout, navigation, footer, and reusable UI primitives.
4. Implement all page content and responsive layouts.
5. Implement the reusable enquiry form and shared Zod schema.
6. Add Prisma schema, migration, and persistence layer.
7. Add email notification provider.
8. Add optional WhatsApp provider.
9. Add rate limiting, honeypot, headers, and error handling.
10. Add SEO metadata, sitemap, robots, JSON-LD, and 404 behavior.
11. Add unit, integration, and E2E tests.
12. Add documentation and `.env.example`.
13. Run all quality gates.
14. Review the site as a marketer:
    - Is the offer immediately clear?
    - Are CTAs obvious?
    - Is the form easy on mobile?
    - Does every claim remain supportable?
15. Review the site as a senior engineer:
    - Can failures be diagnosed safely?
    - Are secrets isolated?
    - Are leads preserved if notifications fail?
    - Is deployment reproducible?
16. Summarize completed work, tests run, external credentials still required, and exact deployment steps.

Do not stop after scaffolding. Continue until the repository meets the definition of done or an external credential is the only remaining blocker.
