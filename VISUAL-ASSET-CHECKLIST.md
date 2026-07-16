# Visual Asset Checklist

This checklist prepares ESMARINE for owner-supplied production imagery without using unlicensed stock photography or old-site photos. All configured paths must stay centralized in `src/content/site-images.ts`.

## Current Visual Audit

- Home: The hero uses `public/images/hero/esmarine-hero-vessel.webp`, the approved top-down container-vessel image, unchanged in this final owner-image pass.
- About: The intro visual now uses the exact owner-supplied deck-surveyor image at `public/images/about/esmarine-surveyor-deck.webp`.
- Services: The hero now uses the exact owner-supplied engine-room inspection image at `public/images/services/esmarine-engine-room.webp`; the visible LR mark is retained without generative editing, blur, or distortion.
- Contact: The contact layout is intentionally text/form-led. No generic contact-symbol stock image is needed.
- Header and footer: The optimized ESMARINE logo renders locally and remains sharp; replace later with a transparent SVG or PNG if provided.
- Enquiry form: Alignment and spacing remain production-ready across mobile and desktop. No form behavior was changed in this pass.
- Mobile navigation: Navigation remains compact, keyboard-accessible, and visually consistent.

## Required And Recommended Assets

| Asset                           | Page     | Section                                | Purpose                                           | Recommended subject                                                                               |                                      Minimum dimensions | Preferred ratio                      | Type                               | Alt-text guidance                                                                                            | Current fallback                                                                         | Status                                                  |
| ------------------------------- | -------- | -------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------: | ------------------------------------ | ---------------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Header logo                     | Global   | Header                                 | Brand identification                              | Official ESMARINE logo, preferably transparent SVG or PNG                                         |                                512x512 source or vector | Original logo ratio                  | Informative                        | `ESMARINE — Marine Consultants & Surveys`                                                                    | `public/images/brand/es-marine-logo.webp`                                                | Available                                               |
| Footer logo                     | Global   | Footer                                 | Brand reinforcement                               | Same official logo as header                                                                      |                                512x512 source or vector | Original logo ratio                  | Informative                        | `ESMARINE — Marine Consultants & Surveys`                                                                    | `public/images/brand/es-marine-logo.webp`                                                | Available                                               |
| Home hero image                 | Home     | Hero                                   | First-viewport credibility and maritime context   | Aerial or three-quarter view of commercial vessel, port approach, or survey-relevant vessel scene | 1920x1027 current, 2400x1500 preferred future replacement | 16:9 current, 16:10 or 3:2 preferred | Informative                        | Describe the top-down container vessel scene without keyword stuffing                                       | `public/images/hero/esmarine-hero-vessel.webp`                                           | Available                                               |
| About inspection image          | About    | Intro visual                           | Show real survey/inspection activity              | Marine surveyor inspecting deck, hatch cover, machinery-space item, or vessel condition           |                                                606x424 | 3:2 source                           | Informative                        | `Marine surveyor carrying out an inspection on a vessel deck`                                                | `public/images/about/esmarine-surveyor-deck.webp`                                        | Owner-supplied exact image installed                   |
| Vessel condition service image  | Services | Vessel Condition & Transaction Surveys | Support condition/pre-purchase context            | Vessel deck, hull, accommodation, equipment, or inspection checklist detail                       |                                               1600x1000 | 16:10 or 3:2                         | Informative                        | Describe the visible condition-survey subject                                                                | Not rendered; configured fallback is `public/images/shared/marine-technical-graphic.svg` | Owner required                                          |
| Damage survey image             | Services | Damage & Casualty Surveys              | Support damage documentation context              | Close but non-sensitive view of vessel damage, repair attendance, or survey documentation         |                                               1600x1000 | 16:10 or 3:2                         | Informative                        | Describe observed damage or repair attendance without implying causation                                     | Not rendered; configured fallback is `public/images/shared/marine-technical-graphic.svg` | Owner required                                          |
| Bunker/on-off-hire image        | Services | On/Off-Hire & Bunker Surveys           | Support bunker and hire-transition work           | Bunker hose/manifold, sounding/measurement activity, vessel transfer context, or deck operation   |                                               1600x1000 | 16:10 or 3:2                         | Informative                        | Describe the bunker or hire survey context shown                                                             | Not rendered; configured fallback is `public/images/shared/marine-technical-graphic.svg` | Owner required                                          |
| Technical inspection image      | Services | Technical Inspection & Consulting      | Support engineering and technical inspection work | Machinery-space inspection, hatch cover testing, or technical review activity                     |                                               1000x666 | 3:2 source                           | Informative                        | `Marine technical inspection inside a vessel engine room`                                                    | `public/images/services/esmarine-engine-room.webp`                                       | Owner-supplied exact image installed                   |
| Open Graph social-sharing image | Metadata | Social previews                        | Branded preview for shared URLs                   | Branded navy/white ESMARINE graphic, no third-party photography                                   |                                                1200x630 | 1.91:1                               | Informative                        | `ESMARINE — Marine Consultants & Surveys`                                                                    | `public/images/social/es-marine-og.svg`                                                  | Available                                               |
| LinkedIn highlight image        | Home     | Latest from ESMARINE on LinkedIn       | Support curated LinkedIn fallback cards           | Generic maritime scene if exact post images are unavailable                                      |                                                 960x640 | 3:2                                  | Informative                        | Describe the image without implying a real LinkedIn post photo                                               | `public/images/linkedin/company-updates.webp`                                            | Available fallback                                      |

## File Slots

Use these local paths when owner assets are supplied:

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

## Final Owner Asset Installation

On 2026-07-16, the exact requested About and Services owner images were supplied, validated as WebP files, and installed into the configured production paths.

Installed final images:

- About: `public/images/about/esmarine-surveyor-deck.webp`, `606x424`, alt text `Marine surveyor carrying out an inspection on a vessel deck`.
- Services: `public/images/services/esmarine-engine-room.webp`, `1000x666`, alt text `Marine technical inspection inside a vessel engine room`.
- Home: `public/images/hero/esmarine-hero-vessel.webp` remains unchanged and approved.

The Services image includes a visible LR mark. Keep the file unedited unless the owner supplies a revised source image; do not use generative editing, artificial logo removal, blur, or distortion.

## Licensing Rules

- Use owner-supplied files or assets with documented rights.
- Do not hotlink old-site URLs.
- Do not assume a Hostinger/Zyro stock image license transfers to this coded site.
- Do not use random stock photography.
- Avoid compass, generic office, laptop, generic contact-symbol, blank spacer, and unrelated decorative imagery.
- Record adopted internet-sourced assets in `ASSET-SOURCES.md`.

## Acceptance Checks

- Image file exists under `public/images/`.
- Image dimensions match the configured width and height.
- Informative images have meaningful alt text.
- Decorative images use empty alt text.
- Raster production photos are optimized to WebP, AVIF, or optimized PNG/JPEG.
- Hero image stays readable under the navy overlay at mobile and desktop widths.
- No image causes horizontal overflow or layout shift.
- Open Graph image remains 1200x630 or equivalent 1.91:1 output.
