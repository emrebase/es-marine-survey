# Content Editing

Most editable business facts live in `src/config/site.ts`. Most editable marketing copy lives in `src/content/site-content.ts`. Keep verified business data in config so phone numbers, email addresses, addresses, social links, CTAs, and SEO defaults do not become scattered across components.

## Brand

Use the official public brand consistently:

- Brand name: `ESMARINE`
- Descriptor: `Marine Consultants & Surveys`
- Domain: `https://esmarinesurvey.com`
- Public email: `es@esmarinesurvey.com`

Do not add a legal company name unless the owner provides a verified legal entity name.

## Contact Details

Edit verified public business facts in `src/config/site.ts`:

```ts
siteConfig.publicEmail;
siteConfig.publicPhoneDisplay;
siteConfig.publicPhoneE164;
siteConfig.address;
siteConfig.socialLinks;
siteConfig.businessHours;
siteConfig.serviceRegions;
siteConfig.whatsAppNumber;
```

Current verified public values:

- Email: `es@esmarinesurvey.com`
- Phone: `+1 571-432-6615`
- Phone link: `tel:+15714326615`
- Address: `13412 Matthews Vista Dr`, `Centreville, VA 20120`, `USA`
- LinkedIn: `https://www.linkedin.com/company/esmarine/`

Only enable a WhatsApp public contact link after the owner confirms the business WhatsApp number. The public phone number must not be used for `wa.me` links until it is confirmed as the WhatsApp number.

## Page Copy

Edit centralized page copy in `src/content/site-content.ts`:

- Home hero, services intro, process, and final CTA: `siteContent.home`
- About intro, approach, audiences, reporting principles, and CTA: `siteContent.about`
- Services page intro and FAQ: `siteContent.services`
- Contact page heading and intro: `siteContent.contact`
- Grouped service names and descriptions: `serviceGroups`

Example:

```ts
siteContent.home.hero.title = "Independent Marine Surveys for Clearer Decisions";
```

Do not add unverified claims about certifications, class authority, memberships, years of experience, ports served, client counts, testimonials, guaranteed response times, or service regions.

## LinkedIn Highlights

The Home page LinkedIn carousel is rendered from:

```text
src/content/linkedin-posts.ts
src/lib/linkedin/get-linkedin-posts.ts
src/components/marketing/linkedin-highlights.tsx
src/components/marketing/linkedin-carousel.tsx
```

Current cards use six approved ESMARINE LinkedIn post URLs:

```text
https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7477361962314637312-cN-I
https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7477361077748682753-35Rr
https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7473554070230958081-XFTS
https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7473555302651629568-fpYr
https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7467273039290728448-6yNY
https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7465765082409381889-0GjW
```

Each carousel item uses this object shape:

```ts
{
  id: "pre-purchase-survey-7477361962314637312",
  activityId: "7477361962314637312",
  title: "Pre-Purchase Marine Survey",
  excerpt:
    "A recent ESMARINE field update focused on pre-purchase vessel inspection and condition assessment. View the original post for the complete survey update.",
  postUrl:
    "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7477361962314637312-cN-I",
  publishedLabel: "Latest update",
  image: "/images/linkedin/posts/7477361962314637312-cover.webp",
  imageAlt: "ESMARINE pre-purchase marine survey field update",
  mediaKind: "image",
  mediaBadge: "Multiple photos",
  featured: true,
}
```

To add the newest LinkedIn post to the front and remove the oldest one:

1. Confirm the owner approves the exact ESMARINE LinkedIn post and its media for website use.
2. Copy the canonical public LinkedIn post URL and remove any query string or tracking parameters.
3. Download or export the first/main post image or legitimate video poster without cookies, private sessions, downloader services, or hidden APIs.
4. Save the optimized file under `public/images/linkedin/posts/{activityId}-cover.webp`.
5. Add the new object as the first item in `linkedinPosts`.
6. Remove the last object if the carousel should remain at six cards.
7. Update tests that assert the approved activity IDs, canonical URLs, and local image paths.
8. Record the asset in `ASSET-SOURCES.md`, including original dimensions, generated dimensions, media type, and optimization.
9. Mark important cards with `featured: true` only when the label is useful to visitors.
10. Keep the top section CTA pointed at `https://www.linkedin.com/company/esmarine/`.
11. Do not add engagement numbers, copied post text, vessel names, ports, clients, findings, or results unless the business confirms the details.

The section is a local-data carousel with a 5500ms default autoplay interval, manual Previous/Next controls, a Play/Pause control, and reduced-motion safeguards. It does not scrape LinkedIn at runtime, hotlink LinkedIn CDN images, use personal-session cookies, or use unofficial embeds or APIs. Do not copy post copy, images, or media automatically without explicit business authorization.

Future dynamic integration should replace `getLinkedInPosts()` with a CMS, API, or database adapter that returns the same `LinkedInPost` shape. Do not claim live LinkedIn integration until a supported, approved source is actually connected.

## Service Names Requiring Owner Confirmation

The current grouped service list is based on the public ESMARINE site and should be confirmed before production publication:

- Vessel Condition & Transaction Surveys
- On/Off-Hire & Bunker Surveys
- Damage & Casualty Surveys
- Vetting & Compliance Support
- Technical Inspection & Consulting

Confirm that each listed service is still offered and that the wording accurately reflects the intended scope. Do not imply that ESMARINE issues statutory, class, flag, or certification approvals.

## CTA Text

Edit CTA labels in `src/config/site.ts`:

```ts
siteConfig.ctas.requestQuote;
siteConfig.ctas.leaveDetails;
siteConfig.ctas.contactUs;
siteConfig.ctas.discussSurvey;
siteConfig.ctas.requestAvailability;
```

The current primary CTA is `Request a Survey`. Do not call a quote "free" unless the owner explicitly confirms that all quotations are free.

## Form Fields

The shared form is implemented in `src/components/forms/enquiry-form.tsx` and validated in `src/lib/validation/enquiry.ts`.

Required fields:

- Full name
- Email
- Vessel name or IMO number
- Preferred date of survey
- Type of survey
- Privacy consent

Optional fields:

- Company
- Phone / WhatsApp
- Port or location
- Vessel / project details
- Additional message

Survey type options are in `siteConfig.surveyTypes`. If a new option is added, confirm server validation, notification formatting, and reporting workflow still make sense.

## Images

Image metadata is centralized in `src/content/site-images.ts`. Each image entry includes local path, alt text, dimensions, priority, fallback, object position, accessibility role, status, and placement purpose.

Local image folders:

```text
public/images/brand/
public/images/hero/
public/images/about/
public/images/services/
public/images/linkedin/
public/images/social/
public/images/shared/
```

The current company logo files are:

```text
public/images/brand/es-marine-logo.webp
public/images/brand/es-marine-logo-source.jpg
```

The source JPG has a white background. Replace it later with a transparent owner-supplied PNG or SVG if available, but do not use automatic background removal unless the result is reviewed.

The current page photography files are:

```text
public/images/hero/esmarine-hero-vessel.webp
public/images/about/esmarine-surveyor-deck.webp
public/images/services/esmarine-engine-room.webp
```

`esmarine-hero-vessel.webp` is the owner-approved top-down container vessel image from the local exported ESMARINE site files and remains unchanged.

`esmarine-surveyor-deck.webp` is the exact owner-supplied About image installed on 2026-07-16. It uses the approved alt text `Marine surveyor carrying out an inspection on a vessel deck`.

`esmarine-engine-room.webp` is the exact owner-supplied Services image installed on 2026-07-16. It uses the approved alt text `Marine technical inspection inside a vessel engine room`. The image includes a visible LR mark and is displayed without generative editing, artificial logo removal, blur, or distortion.

The current fallback maritime graphic is:

```text
public/images/shared/marine-technical-graphic.svg
```

The current Open Graph social-sharing graphic is:

```text
public/images/social/es-marine-og.svg
```

Use owner-supplied or clearly licensed marine survey photographs only. Do not hotlink old-site images, do not assume Hostinger/Zyro stock licenses transfer to this coded site, and do not use compass, generic office, laptop, generic contact-symbol, blank spacer, or unrelated stock images.

Current adopted licensed image source notes are in `ASSET-SOURCES.md`.

Recommended production filenames:

```text
public/images/brand/es-marine-logo.svg
public/images/hero/esmarine-hero-vessel.webp
public/images/about/esmarine-surveyor-deck.webp
public/images/services/vessel-condition.webp
public/images/services/damage-survey.webp
public/images/services/bunker-survey.webp
public/images/services/esmarine-engine-room.webp
public/images/linkedin/company-updates.webp
public/images/social/es-marine-og.png
```

Recommended dimensions:

- Logo: vector SVG preferred, or at least `512x512` source.
- Home hero: at least `2400x1500`, preferred `16:10` or `3:2`.
- About inspection image: installed exact owner image is `606x424`; future replacements should be at least `1800x1000`, preferred `16:9`.
- Service images: installed exact Services hero image is `1000x666`; future replacements should be at least `1600x1000`, preferred `16:10` or `3:2`.
- Open Graph image: `1200x630`, preferred PNG or SVG.

Permitted formats:

- SVG for logos and generated brand graphics.
- WebP or AVIF for production photography.
- Optimized PNG or JPEG only when WebP/AVIF is not practical.

To replace the Home hero image:

1. Add the optimized image to `public/images/hero/esmarine-hero-vessel.webp`.
2. Update `siteImages.heroGraphic.src`, dimensions, `objectPosition`, and `status` in `src/content/site-images.ts`.
3. Use informative alt text when the selected image is a meaningful approved vessel image, or keep `role: "decorative"` and `alt: ""` when the image is purely atmospheric and the hero text carries the meaning.
4. Record the ownership or license note in this file.

To replace the About image:

1. Add the optimized image to `public/images/about/esmarine-surveyor-deck.webp`.
2. Update `siteImages.aboutInspection`.
3. Use the approved alt text `Marine surveyor carrying out an inspection on a vessel deck`.

To replace service images:

1. Add optimized files to `public/images/services/`.
2. Update the matching service slot in `src/content/site-images.ts`.
3. Keep alt text factual and specific to the image. Do not imply causation, certification, class authority, or a service region.
4. Only render service images in page components after the owner confirms the images and their license.
5. For the engine-room image, review the crop so any third-party logo or mark is not the focal point.

For the final Services hero image, use `public/images/services/esmarine-engine-room.webp` and the approved alt text `Marine technical inspection inside a vessel engine room`. If the owner later supplies a revised engine-room source, review the crop so any third-party logo or mark is not made more prominent than necessary.

To replace the logo:

1. Add `public/images/brand/es-marine-logo.svg` or a transparent PNG.
2. Update `siteImages.logo.src`, dimensions, and fallback.
3. Keep the alt text `ESMARINE — Marine Consultants & Surveys`.
4. Confirm the header and footer logo are not stretched at mobile and desktop widths.

To update the Open Graph image:

1. Add `public/images/social/es-marine-og.png` at `1200x630`.
2. Update `siteImages.openGraph`.
3. Run `npm run build` and inspect the page metadata.

To update LinkedIn card images:

1. Add optimized images to `public/images/linkedin/`.
2. Update the matching `image` object in `src/content/linkedin-posts.ts`.
3. Keep alt text factual and avoid implying the image is from a real post unless it is.
4. Record the source/license in `ASSET-SOURCES.md`.

Preview mobile and desktop layouts after any image change:

```bash
npm run dev
npx playwright screenshot --browser=chromium --viewport-size=375,812 http://127.0.0.1:3000/ artifacts/hero-mobile-check.png
npx playwright screenshot --browser=chromium --viewport-size=1440,900 http://127.0.0.1:3000/ artifacts/hero-desktop-check.png
```

## SEO Metadata

SEO title and description defaults are in:

```ts
siteConfig.seo;
```

Each route imports those values through `createPageMetadata`. Keep keywords natural and avoid Virginia-specific targeting unless service-area targeting is confirmed by the owner.

## Notification Email

Notification delivery is controlled by environment variables, not source code:

- `SMTP_*`
- `ENQUIRY_NOTIFICATION_EMAIL`

Public email, enquiry recipient, and authenticated SMTP sender are separate:

- Public email: `siteConfig.publicEmail`, displayed on the site.
- Enquiry recipient: `ENQUIRY_NOTIFICATION_EMAIL`, used by the backend workflow.
- Authenticated SMTP sender: `SMTP_FROM_EMAIL`, supplied by the SMTP provider.

Do not commit SMTP credentials.

## Privacy Content

The privacy notice is in `src/app/privacy/page.tsx`.

Items requiring legal review before production:

- Governing law and controller identity
- Retention periods
- Data-subject request process
- Cookie and analytics consent requirements
- Any country-specific privacy language

Do not claim GDPR, KVKK, or other legal compliance as a certification.

## Local Preview

Use the helper scripts when running the local preview from PowerShell:

```powershell
powershell.exe -ExecutionPolicy Bypass -File .\scripts\start-local.ps1
powershell.exe -ExecutionPolicy Bypass -File .\scripts\stop-local.ps1
```

Or use the standard Next.js command:

```bash
npm run dev
```
