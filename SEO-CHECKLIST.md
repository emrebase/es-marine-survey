# SEO Checklist

## Pre-Launch

- Confirm `NEXT_PUBLIC_SITE_URL=https://esmarinesurvey.com`.
- Confirm every page has exactly one H1.
- Confirm unique titles and meta descriptions.
- Confirm `/sitemap.xml` renders.
- Confirm `/robots.txt` renders and blocks `/thank-you` and `/api/`.
- Confirm `/thank-you` has noindex metadata.
- Validate JSON-LD for Organization, ProfessionalService, WebSite, Service, BreadcrumbList, and FAQPage.
- Confirm Organization and ProfessionalService JSON-LD include only verified email, telephone, address, and LinkedIn data.
- Confirm JSON-LD does not include opening hours, service regions, WhatsApp contact points, ratings, reviews, prices, coordinates, or unsupported local targeting.
- Confirm Open Graph and Twitter metadata use `public/images/social/es-marine-og.svg` or the owner-approved replacement.
- Check internal links and CTA paths.
- Check image alt text and SVG accessibility.
- Confirm any replacement hero or inspection photography is locally hosted and owner-supplied or clearly licensed.
- Confirm the service list and scope wording with the owner before production publication.
- Run Lighthouse on Home, Services, and Contact.
- Confirm no unverifiable claims were added.

## Legacy WordPress Migration

- Crawl the existing WordPress site.
- Export current URLs, titles, descriptions, headings, and indexed pages.
- Identify pages with search traffic or backlinks.
- Map each old URL to the closest new URL.
- Preserve valuable content where it remains accurate and supportable.
- Add permanent redirects before launch.
- Test redirect status codes.
- Do not remove the old site until redirects, analytics, forms, and production smoke tests are confirmed.

## Launch Day

- Submit `/sitemap.xml` in Search Console.
- Confirm canonical URLs use the production domain.
- Confirm SSL and HTTP-to-HTTPS behavior.
- Submit test enquiries from Home and Contact.
- Verify database persistence.
- Verify email notifications.
- Keep WhatsApp disabled unless the owner has confirmed the WhatsApp number and Meta Cloud API setup.
- Check production logs for redacted, safe error output.
- Crawl the production site for broken links and 404s.

## Post-Launch

- Monitor Search Console coverage and indexing.
- Monitor 404s and add redirects where appropriate.
- Review rankings for core terms such as marine surveyor, vessel inspection, damage survey, and pre-purchase vessel survey.
- Review form conversion quality.
- Keep business facts, service regions, and privacy language current.
