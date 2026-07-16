# Asset Sources

Production images must be stored locally under `public/images/` and referenced through typed content/config. Do not hotlink remote image URLs.

## Adopted Production Images

| Local file                                         | Used in                     | Original source                                                                                                              | License/source note                                                                                                                                                                                                           | Replacement priority                                                                             |
| -------------------------------------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `public/images/hero/esmarine-hero-vessel.webp`     | Home hero                   | Owner-approved top-down container vessel image copied to `artifacts/source-images/esmarine-hero-vessel-source.jpg` from the local exported ESMARINE site files | Converted from the owner-supplied local JPEG to WebP quality 86 at the original `1920x1027` dimensions. Used as the approved primary Home hero image.                                                                         | Confirm final ownership/license details before production switch if this originated from an old-site asset bundle. |
| `public/images/about/esmarine-surveyor-deck.webp`  | About page hero visual      | Owner-supplied approved WebP file `esmarine-surveyor-deck.webp`                                                              | Copied as-is on 2026-07-16. Final approved About image, `606x424`, showing a marine surveyor carrying out an inspection on a vessel deck.                                                                                    | Installed and confirmed.                                                                        |
| `public/images/services/esmarine-engine-room.webp` | Services page hero visual   | Owner-supplied approved WebP file `esmarine-engine-room.webp`                                                               | Copied as-is on 2026-07-16. Final approved Services image, `1000x666`, showing marine technical inspection inside a vessel engine room. The visible LR mark is retained without generative editing, blur, or distortion.     | Installed; final visual appearance remains for owner approval.                                  |
| `public/images/hero/home-hero-vessel.webp`         | Retained fallback only      | <https://commons.wikimedia.org/wiki/File:Ship_MSC_Emma_(1).jpg>                                                              | Wikimedia Commons file by Tvabutzku1234, published under Creative Commons CC0 1.0 Universal Public Domain Dedication. Retained as a generic commercial-vessel fallback; no affiliation with the vessel owner or operator is implied. | Prefer owner-approved ESMARINE vessel or attendance photography.                                 |

## Final Owner Asset Installation

Search and installation date: 2026-07-16

The requested final owner images were first searched locally before Git initialization and later supplied as owner-approved WebP files. They are now installed in the production image slots:

- About target: `public/images/about/esmarine-surveyor-deck.webp`, `606x424`.
- Services target: `public/images/services/esmarine-engine-room.webp`, `1000x666`.
- Home hero remains unchanged at `public/images/hero/esmarine-hero-vessel.webp` and remains the approved primary Home visual.

Installed owner-supplied filenames:

- `esmarine-surveyor-deck.webp`
- `esmarine-engine-room.webp`
Configuration status:

- `src/content/site-images.ts` uses `/images/about/esmarine-surveyor-deck.webp` with alt text `Marine surveyor carrying out an inspection on a vessel deck`.
- `src/content/site-images.ts` uses `/images/services/esmarine-engine-room.webp` with alt text `Marine technical inspection inside a vessel engine room`.
- The Services image includes a visible LR mark. It is displayed with normal image cropping only; no generative editing, logo removal, blur, or distortion has been applied.

## LinkedIn Post Media

The owner confirmed these six ESMARINE company LinkedIn posts and authorized their media for use on the company website. The local files below were retrieved from the public LinkedIn post media, converted to WebP quality 84, and stored without cookies, private URLs, credentials, or hotlinked CDN references.

| Activity ID           | LinkedIn canonical post URL                                                                                              | Local file                                                    | Source description                                  | Retrieved | Media used  | Original dimensions | Generated dimensions | Optimization performed                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------- | --------------------------------------------------- | --------- | ----------- | ------------------- | -------------------- | ------------------------------------------------------------------------------- |
| `7477361962314637312` | <https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7477361962314637312-cN-I> | `public/images/linkedin/posts/7477361962314637312-cover.webp` | Owner-approved ESMARINE company LinkedIn post media | yes       | first image | `1024x768`          | `1024x768`           | Rotated from metadata and converted from JPEG to WebP quality 84.               |
| `7477361077748682753` | <https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7477361077748682753-35Rr> | `public/images/linkedin/posts/7477361077748682753-cover.webp` | Owner-approved ESMARINE company LinkedIn post media | yes       | first image | `1024x768`          | `1024x768`           | Rotated from metadata and converted from JPEG to WebP quality 84.               |
| `7473554070230958081` | <https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7473554070230958081-XFTS> | `public/images/linkedin/posts/7473554070230958081-cover.webp` | Owner-approved ESMARINE company LinkedIn post media | yes       | first image | `1024x768`          | `1024x768`           | Rotated from metadata and converted from JPEG to WebP quality 84.               |
| `7473555302651629568` | <https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7473555302651629568-fpYr> | `public/images/linkedin/posts/7473555302651629568-cover.webp` | Owner-approved ESMARINE company LinkedIn post media | yes       | first image | `1024x768`          | `1024x768`           | Rotated from metadata and converted from JPEG to WebP quality 84.               |
| `7467273039290728448` | <https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7467273039290728448-6yNY> | `public/images/linkedin/posts/7467273039290728448-cover.webp` | Owner-approved ESMARINE company LinkedIn post media | yes       | first image | `800x600`           | `800x600`            | Rotated from metadata and converted from JPEG to WebP quality 84; not enlarged. |
| `7465765082409381889` | <https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7465765082409381889-0GjW> | `public/images/linkedin/posts/7465765082409381889-cover.webp` | Owner-approved ESMARINE company LinkedIn post media | yes       | first image | `1024x768`          | `1024x768`           | Rotated from metadata and converted from JPEG to WebP quality 84.               |

## Retained Fallback Assets

| Local file                                                        | Used in                | Original source                | License/source note                                                                                                                                          | Replacement priority                                            |
| ----------------------------------------------------------------- | ---------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- |
| `public/images/linkedin/company-updates.webp`                     | LinkedIn fallback only | Wikimedia Commons source above | Cropped derivative of the CC0 Wikimedia image above. Retained only as a generic fallback if approved post media becomes unavailable.                         | Prefer exact owner-approved LinkedIn post media.                |
| `public/images/linkedin/es-marine-linkedin-condition.svg`         | LinkedIn fallback only | Original repository asset      | Branded ESMARINE fallback graphic created for the coded site. Generic vessel-condition visual only; not a LinkedIn screenshot and not a real project image.  | Use only when exact post media cannot be provided or retrieved. |
| `public/images/linkedin/es-marine-linkedin-survey.svg`            | LinkedIn fallback only | Original repository asset      | Branded ESMARINE fallback graphic created for the coded site. Generic marine survey visual only; not a LinkedIn screenshot and not a real project image.     | Use only when exact post media cannot be provided or retrieved. |
| `public/images/linkedin/es-marine-linkedin-inspection.svg`        | LinkedIn fallback only | Original repository asset      | Branded ESMARINE fallback graphic created for the coded site. Generic vessel inspection visual only; not a LinkedIn screenshot and not a real project image. | Use only when exact post media cannot be provided or retrieved. |
| `public/images/linkedin/es-marine-linkedin-project-highlight.svg` | LinkedIn fallback only | Original repository asset      | Branded ESMARINE fallback graphic created for the coded site. Generic project-highlight visual only; not a LinkedIn screenshot and not a real project image. | Use only when exact post media cannot be provided or retrieved. |

## Reviewed But Not Used

| Candidate                                                      | Source                                                | Reason not used                                                                                                                                                                                                              |
| -------------------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Full-frame U.S. Coast Guard engine-room inspection photography | Wikimedia Commons public-domain government-work files | Previously reviewed as a temporary Services candidate, but not used in the final installed Services hero after the owner supplied `esmarine-engine-room.webp`. |

## Owner-Supplied Replacement Notes

- Preferred hero imagery: ESMARINE attendance, vessel inspection, deck/engine-room inspection, or commercial vessel photography owned or licensed by the business.
- Preferred LinkedIn imagery: exact image from a business-approved LinkedIn post, or no image if the post does not need one.
- Keep all replacement files local, update `src/content/site-images.ts`, and document the source/license in this file.
- The approved top-down Home hero source was recovered from the local exported ESMARINE site files rather than the Codex attachment folder.
