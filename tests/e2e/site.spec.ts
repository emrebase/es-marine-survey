import { expect, test, type Page } from "@playwright/test";

const approvedLinkedInPostUrls = [
  "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7477361962314637312-cN-I",
  "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7477361077748682753-35Rr",
  "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7473554070230958081-XFTS",
  "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7473555302651629568-fpYr",
  "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7467273039290728448-6yNY",
  "https://www.linkedin.com/posts/esmarine_prepurchase-marinesurvey-conditioninspection-activity-7465765082409381889-0GjW",
] as const;

const approvedLinkedInImagePaths = [
  "/images/linkedin/posts/7477361962314637312-cover.webp",
  "/images/linkedin/posts/7477361077748682753-cover.webp",
  "/images/linkedin/posts/7473554070230958081-cover.webp",
  "/images/linkedin/posts/7473555302651629568-cover.webp",
  "/images/linkedin/posts/7467273039290728448-cover.webp",
  "/images/linkedin/posts/7465765082409381889-cover.webp",
] as const;

const pageImagePaths = [
  "/images/hero/esmarine-hero-vessel.webp",
  "/images/about/esmarine-surveyor-deck.webp",
  "/images/services/esmarine-engine-room.webp",
] as const;

async function configureFastLinkedInCarousel(page: Page, intervalMs = 500) {
  await page.addInitScript((interval) => {
    window.sessionStorage.removeItem("esms-linkedin-carousel-autoplay");
    (
      window as Window & { __ESMS_LINKEDIN_CAROUSEL_INTERVAL_MS__?: number }
    ).__ESMS_LINKEDIN_CAROUSEL_INTERVAL_MS__ = interval;
  }, intervalMs);
}

async function getVisibleLinkedInSection(page: Page) {
  const section = page.locator('section[aria-labelledby="linkedin-highlights-title"]');
  await section.scrollIntoViewIfNeeded();
  await expect(
    section.getByRole("heading", { name: "Latest from ESMARINE on LinkedIn" }),
  ).toBeVisible();
  return section;
}

async function expectActiveLinkedInUpdate(page: Page, index: number) {
  const section = page.locator('section[aria-labelledby="linkedin-highlights-title"]');
  await expect(section.locator("[data-testid='linkedin-carousel']")).toHaveAttribute(
    "data-active-index",
    String(index),
  );
  await expect(section.getByText(`${index + 1} / 6`)).toBeVisible();
}

async function clearLinkedInCarouselInteractionPause(page: Page) {
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    const carousel = document.querySelector('[data-testid="linkedin-carousel"]');
    if (carousel) {
      const rect = carousel.getBoundingClientRect();
      window.scrollTo(0, Math.max(0, window.scrollY + rect.top - 140));
    }
  });
  await page.mouse.move(4, 4);
}

async function mockSuccessfulEnquiry(page: Page) {
  await page.route("**/api/enquiries", async (route) => {
    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        reference: "ESM-20260710-A1B2C3D4",
        redirectTo: "/thank-you?reference=ESM-20260710-A1B2C3D4",
      }),
    });
  });
}

async function fillForm(page: Page, options: { includeOptional?: boolean } = {}) {
  const includeOptional = options.includeOptional ?? true;
  const form = page.locator("form").first();

  await form.getByLabel(/Full name/).fill("Alex Surveyor");
  await form.getByLabel(/^Email/).fill("alex@example.com");
  await form.getByLabel(/Vessel name or IMO number/).fill("IMO 9074729");
  await form.getByLabel(/Preferred date of survey/).fill("2026-08-20");
  await form.getByLabel(/Type of survey/).selectOption("Damage & Casualty Survey");

  if (includeOptional) {
    await form.getByLabel(/^Company/).fill("Example Shipping");
    await form.getByLabel(/Phone/).fill("+44 20 7123 4567");
    await form.getByLabel(/Port or location/).fill("Istanbul");
    await form.getByLabel(/Vessel \/ project details/).fill("Visible damage to review.");
    await form.getByLabel(/Additional message/).fill("Please confirm availability.");
  }

  await form.getByLabel(/I agree/).check();
}

test("main navigation links between key pages", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Independent Marine Surveys/ })).toBeVisible();

  await page.getByRole("link", { name: "Services" }).first().click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(
    page.getByRole("heading", { name: /Marine Survey and Technical Inspection Services/ }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Contact" }).first().click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(
    page.getByRole("heading", { level: 1, name: /Request a Marine Survey/ }),
  ).toBeVisible();
});

test("mobile menu opens and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "About" })
    .click();

  await expect(page).toHaveURL(/\/about$/);
  await expect(
    page.getByRole("heading", { name: /Independent Marine Survey Support/ }),
  ).toBeVisible();
});

test("home page enquiry form redirects to thank-you on success", async ({ page }) => {
  await mockSuccessfulEnquiry(page);
  await page.goto("/");

  await fillForm(page);
  await page.getByRole("button", { name: /Request a Survey/ }).click();

  await expect(page).toHaveURL(/\/thank-you\?reference=ESM-20260710-A1B2C3D4/);
  await expect(page.getByText("Enquiry reference: ESM-20260710-A1B2C3D4")).toBeVisible();
});

test("contact page enquiry form redirects to thank-you on success", async ({ page }) => {
  await mockSuccessfulEnquiry(page);
  await page.goto("/contact");

  await fillForm(page);
  await page.getByRole("button", { name: /Request a Survey/ }).click();

  await expect(page).toHaveURL(/\/thank-you\?reference=ESM-20260710-A1B2C3D4/);
});

test("contact page enquiry form submits without optional phone and location", async ({ page }) => {
  await mockSuccessfulEnquiry(page);
  await page.goto("/contact");

  await fillForm(page, { includeOptional: false });
  await page.getByRole("button", { name: /Request a Survey/ }).click();

  await expect(page).toHaveURL(/\/thank-you\?reference=ESM-20260710-A1B2C3D4/);
});

test("form shows accessible validation errors", async ({ page }) => {
  await page.goto("/contact");

  await page.getByRole("button", { name: /Request a Survey/ }).click();

  await expect(page.locator("form [role='alert']")).toContainText(
    "Please review the highlighted fields.",
  );
  await expect(page.locator("#contact-fullName-error")).toBeVisible();
  await expect(page.locator("#contact-email-error")).toBeVisible();
  await expect(page.locator("#contact-vesselOrImo-error")).toBeVisible();
  await expect(page.locator("#contact-surveyDate-error")).toBeVisible();
  await expect(page.locator("#contact-privacyConsent-error")).toBeVisible();
  await expect(page.locator("#contact-phone-error")).toHaveCount(0);
  await expect(page.locator("#contact-portLocation-error")).toHaveCount(0);
});

test("verified contact details render without unconfirmed channels", async ({ page }) => {
  await page.goto("/contact");

  const phoneLink = page.getByRole("link", { name: "Call ESMARINE at +1 571-432-6615" }).first();
  await expect(phoneLink).toBeVisible();
  await expect(phoneLink).toHaveAttribute("href", "tel:+15714326615");

  const emailLink = page
    .getByRole("link", { name: "Email ESMARINE at es@esmarinesurvey.com" })
    .first();
  await expect(emailLink).toBeVisible();
  await expect(emailLink).toHaveAttribute("href", "mailto:es@esmarinesurvey.com");

  await expect(page.getByText("13412 Matthews Vista Dr").first()).toBeVisible();
  await expect(page.getByText("Centreville, VA 20120").first()).toBeVisible();
  await expect(page.getByText("USA").first()).toBeVisible();

  const linkedIn = page.getByRole("link", { name: "ESMARINE on LinkedIn" }).first();
  await expect(linkedIn).toBeVisible();
  await expect(linkedIn).toHaveAttribute("href", "https://www.linkedin.com/company/esmarine/");
  await expect(linkedIn).toHaveAttribute("target", "_blank");
  await expect(linkedIn).toHaveAttribute("rel", /noopener/);
  await expect(linkedIn).toHaveAttribute("rel", /noreferrer/);

  await expect(page.locator('a[href*="wa.me"], a[href^="whatsapp:"]')).toHaveCount(0);
  await expect(page.getByText("Business Hours")).toHaveCount(0);
  await expect(page.getByText("Service Area")).toHaveCount(0);
});

test("home page LinkedIn highlights render with safe external links", async ({ page }) => {
  await page.goto("/");

  const section = await getVisibleLinkedInSection(page);
  await expect(
    section.getByText(
      "Explore recent pre-purchase survey, vessel condition inspection, and marine field updates shared through the official ESMARINE LinkedIn page.",
    ),
  ).toBeVisible();
  await expect(
    section.getByTestId("linkedin-carousel-card").filter({ hasText: "Pre-Purchase Marine Survey" }),
  ).toBeVisible();
  await expect(section.getByRole("button", { name: "Previous LinkedIn update" })).toBeVisible();
  await expect(section.getByRole("button", { name: "Pause LinkedIn updates" })).toBeVisible();
  await expect(section.getByRole("button", { name: "Next LinkedIn update" })).toBeVisible();
  await expect(section.getByTestId("linkedin-carousel-card")).toHaveCount(6);
  await expect(section.getByTestId("linkedin-carousel-card-clone")).toHaveCount(6);
  await expect(section.getByText("1 / 6")).toBeVisible();

  const companyLink = section.getByRole("link", { name: "Follow ESMARINE on LinkedIn" });
  await expect(companyLink).toHaveAttribute("href", "https://www.linkedin.com/company/esmarine/");
  await expect(companyLink).toHaveAttribute("target", "_blank");
  await expect(companyLink).toHaveAttribute("rel", /noopener/);
  await expect(companyLink).toHaveAttribute("rel", /noreferrer/);

  const postLinks = section.getByRole("link", { name: "View ESMARINE post on LinkedIn" });
  await expect(postLinks).toHaveCount(6);

  for (const [index, postUrl] of approvedLinkedInPostUrls.entries()) {
    await expect(postLinks.nth(index)).toHaveAttribute("href", postUrl);
  }

  for (const link of await postLinks.all()) {
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
    await expect(link).toHaveAttribute("rel", /noreferrer/);
  }

  for (const cloneLink of await section.locator('li[aria-hidden="true"] a').all()) {
    await expect(cloneLink).toHaveAttribute("tabindex", "-1");
  }
});

test("LinkedIn carousel controls move between updates", async ({ page }) => {
  await page.goto("/");

  const section = await getVisibleLinkedInSection(page);
  const track = section.getByTestId("linkedin-carousel-track");
  await expect(track).toBeVisible();

  const initialScroll = await track.evaluate((element) => element.scrollLeft);
  await section.getByRole("button", { name: "Next LinkedIn update" }).click();
  await expect
    .poll(() => track.evaluate((element) => element.scrollLeft))
    .toBeGreaterThan(initialScroll);
  await expectActiveLinkedInUpdate(page, 1);

  await section.getByRole("button", { name: "Previous LinkedIn update" }).click();
  await expectActiveLinkedInUpdate(page, 0);

  await track.focus();
  await page.keyboard.press("End");
  await expectActiveLinkedInUpdate(page, 5);
  await expect(
    section
      .getByTestId("linkedin-carousel-card")
      .filter({ hasText: "Condition Survey Highlights" }),
  ).toBeVisible();

  await page.keyboard.press("Home");
  await expectActiveLinkedInUpdate(page, 0);
  await expect(
    section.getByTestId("linkedin-carousel-card").filter({ hasText: "Pre-Purchase Marine Survey" }),
  ).toBeVisible();
});

test("LinkedIn carousel uses a single-card mobile layout", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const section = await getVisibleLinkedInSection(page);
  const track = section.getByTestId("linkedin-carousel-track");
  const firstCard = section.getByTestId("linkedin-carousel-card").first();

  const [trackBox, cardBox] = await Promise.all([track.boundingBox(), firstCard.boundingBox()]);
  expect(trackBox).not.toBeNull();
  expect(cardBox).not.toBeNull();
  expect(cardBox!.width / trackBox!.width).toBeGreaterThan(0.8);
});

test("LinkedIn carousel uses two-card tablet and three-card desktop layouts", async ({ browser }) => {
  for (const viewport of [
    { width: 768, height: 1024, minRatio: 0.45, maxRatio: 0.55 },
    { width: 1440, height: 900, minRatio: 0.3, maxRatio: 0.36 },
  ]) {
    const page = await browser.newPage({
      viewport: { width: viewport.width, height: viewport.height },
    });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const section = await getVisibleLinkedInSection(page);
    const track = section.getByTestId("linkedin-carousel-track");
    const firstCard = section.getByTestId("linkedin-carousel-card").first();
    const [trackBox, cardBox] = await Promise.all([track.boundingBox(), firstCard.boundingBox()]);
    expect(trackBox).not.toBeNull();
    expect(cardBox).not.toBeNull();
    const ratio = cardBox!.width / trackBox!.width;
    expect(ratio).toBeGreaterThan(viewport.minRatio);
    expect(ratio).toBeLessThan(viewport.maxRatio);
    await page.close();
  }
});

test("LinkedIn carousel autoplays, loops, and exposes a test-safe production default", async ({
  page,
}) => {
  await configureFastLinkedInCarousel(page, 900);
  await page.goto("/");

  const section = await getVisibleLinkedInSection(page);
  const carousel = section.locator("[data-testid='linkedin-carousel']");
  await carousel.scrollIntoViewIfNeeded();
  await clearLinkedInCarouselInteractionPause(page);
  await expect(section.locator("[data-testid='linkedin-carousel']")).toHaveAttribute(
    "data-autoplay-interval",
    "5500",
  );
  await expect(carousel).toHaveAttribute("data-autoplay-active", "true");
  await expectActiveLinkedInUpdate(page, 0);
  await expectActiveLinkedInUpdate(page, 1);

  await section.getByTestId("linkedin-carousel-track").focus();
  await page.keyboard.press("End");
  await expectActiveLinkedInUpdate(page, 5);
  await clearLinkedInCarouselInteractionPause(page);
  await expect(carousel).toHaveAttribute("data-autoplay-active", "true");
  await expect.poll(() => carousel.getAttribute("data-active-index"), { timeout: 3000 }).toBe("0");
});

test("LinkedIn carousel pauses on hover, focus, and explicit Pause", async ({ page }) => {
  await configureFastLinkedInCarousel(page, 1500);
  await page.goto("/");

  const section = await getVisibleLinkedInSection(page);
  const carousel = section.locator("[data-testid='linkedin-carousel']");
  await carousel.scrollIntoViewIfNeeded();
  await clearLinkedInCarouselInteractionPause(page);
  await expect(carousel).toHaveAttribute("data-autoplay-active", "true");

  await section.hover();
  await expect(carousel).toHaveAttribute("data-autoplay-active", "false");
  const hoveredIndex = await carousel.getAttribute("data-active-index");
  await page.waitForTimeout(750);
  await expect(carousel).toHaveAttribute("data-active-index", hoveredIndex ?? "0");

  await clearLinkedInCarouselInteractionPause(page);
  await expect(carousel).toHaveAttribute("data-autoplay-active", "true");

  await section.getByTestId("linkedin-carousel-track").focus();
  await expect(carousel).toHaveAttribute("data-autoplay-active", "false");

  await section.getByRole("button", { name: "Pause LinkedIn updates" }).click();
  await expect(section.getByRole("button", { name: "Play LinkedIn updates" })).toBeVisible();
  const pausedIndex = await carousel.getAttribute("data-active-index");
  await page.waitForTimeout(750);
  await expect(carousel).toHaveAttribute("data-active-index", pausedIndex ?? "0");

  await section.getByRole("button", { name: "Play LinkedIn updates" }).click();
  await expect(section.getByRole("button", { name: "Pause LinkedIn updates" })).toBeVisible();
});

test("LinkedIn carousel manual navigation resets the autoplay interval", async ({ page }) => {
  await configureFastLinkedInCarousel(page, 1500);
  await page.goto("/");

  const section = await getVisibleLinkedInSection(page);
  const carousel = section.locator("[data-testid='linkedin-carousel']");
  await clearLinkedInCarouselInteractionPause(page);
  await expectActiveLinkedInUpdate(page, 0);
  await section.getByRole("button", { name: "Next LinkedIn update" }).click();
  await expectActiveLinkedInUpdate(page, 1);
  await clearLinkedInCarouselInteractionPause(page);
  await expect(carousel).toHaveAttribute("data-autoplay-active", "true");
  await page.waitForTimeout(900);
  await expect(carousel).toHaveAttribute("data-active-index", "1");
  await expect.poll(() => carousel.getAttribute("data-active-index"), { timeout: 3000 }).toBe("2");
});

test("LinkedIn carousel controls work with reduced motion enabled", async ({ page }) => {
  await configureFastLinkedInCarousel(page, 250);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const section = await getVisibleLinkedInSection(page);
  const carousel = section.locator("[data-testid='linkedin-carousel']");
  await expect(carousel).toHaveAttribute("data-autoplay-active", "false");
  await expect(section.getByRole("button", { name: "Play LinkedIn updates" })).toBeDisabled();
  await page.waitForTimeout(650);
  await expectActiveLinkedInUpdate(page, 0);
  await section.getByRole("button", { name: "Next LinkedIn update" }).click();
  await expectActiveLinkedInUpdate(page, 1);
});

test("LinkedIn carousel hides its visual scrollbar and serves local post images", async ({
  page,
}) => {
  await page.goto("/");

  const section = await getVisibleLinkedInSection(page);
  const track = section.getByTestId("linkedin-carousel-track");
  await expect
    .poll(() => track.evaluate((element) => getComputedStyle(element).scrollbarWidth))
    .toBe("none");

  for (const imagePath of approvedLinkedInImagePaths) {
    const response = await page.request.get(imagePath);
    expect(response.status(), `${imagePath} should be served locally`).toBe(200);
  }
});

test("premium page imagery is served from local configured files", async ({ page }) => {
  for (const imagePath of pageImagePaths) {
    const response = await page.request.get(imagePath);
    expect(response.status(), `${imagePath} should be served locally`).toBe(200);
  }
});

test("LinkedIn carousel mobile swipe/scroll keeps all real posts reachable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const section = await getVisibleLinkedInSection(page);
  const track = section.getByTestId("linkedin-carousel-track");

  await track.evaluate((element) => {
    element.scrollBy({ left: element.clientWidth, behavior: "auto" });
  });
  await expectActiveLinkedInUpdate(page, 1);

  for (const expectedIndex of [2, 3, 4, 5]) {
    await track.evaluate((element, index) => {
      const target = element.querySelector<HTMLElement>(
        `[data-testid="linkedin-carousel-card"][data-logical-index="${index}"]`,
      );

      if (!target) {
        throw new Error(`LinkedIn post ${index} was not rendered as a real carousel card.`);
      }

      element.scrollTo({ left: target.offsetLeft, behavior: "auto" });
    }, expectedIndex);
    await expectActiveLinkedInUpdate(page, expectedIndex);
  }
});

test("form validates IMO numbers and shows submit loading state", async ({ page }) => {
  let resolveRequest: () => void;
  const requestGate = new Promise<void>((resolve) => {
    resolveRequest = resolve;
  });

  await page.route("**/api/enquiries", async (route) => {
    await requestGate;
    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        reference: "ESM-20260710-A1B2C3D4",
        redirectTo: "/thank-you?reference=ESM-20260710-A1B2C3D4",
      }),
    });
  });

  await page.goto("/contact");
  await fillForm(page);
  await page.getByLabel(/Vessel name or IMO number/).fill("IMO 9074728");
  await page.getByRole("button", { name: /Request a Survey/ }).click();

  await expect(page.locator("#contact-vesselOrImo-error")).toContainText("valid check digit");

  await page.getByLabel(/Vessel name or IMO number/).fill("IMO 9074729");
  const submit = page.getByRole("button", { name: /Request a Survey/ });
  await submit.click();
  await expect(page.getByRole("button", { name: /Sending/ })).toBeVisible();
  resolveRequest!();
  await expect(page).toHaveURL(/\/thank-you\?reference=ESM-20260710-A1B2C3D4/);
});

test("form can be completed from the keyboard", async ({ page }) => {
  await mockSuccessfulEnquiry(page);
  await page.goto("/contact");

  await page.getByLabel(/Full name/).focus();
  await page.keyboard.type("Alex Surveyor");
  await page.keyboard.press("Tab");
  await page.keyboard.type("Example Shipping");
  await page.keyboard.press("Tab");
  await page.keyboard.type("alex@example.com");
  await page.keyboard.press("Tab");
  await page.keyboard.type("+44 20 7123 4567");
  await page.keyboard.press("Tab");
  await page.keyboard.type("IMO 9074729");
  await page.keyboard.press("Tab");
  await page.keyboard.type("Istanbul");
  await page.keyboard.press("Tab");
  await page.locator("#contact-surveyDate").fill("2026-08-20");
  await expect(page.locator("#contact-surveyDate")).toHaveValue("2026-08-20");
  await page.locator("#contact-surveyType").selectOption("Damage & Casualty Survey");
  await expect(page.locator("#contact-surveyType")).toHaveValue("Damage & Casualty Survey");
  await page.locator("#contact-projectDetails").fill("Visible damage to review.");
  await page.locator("#contact-message").fill("Please confirm availability.");
  await page.getByLabel(/I agree/).check();
  await page.getByRole("button", { name: /Request a Survey/ }).focus();
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/thank-you/);
});

for (const route of ["/", "/about", "/services", "/contact"]) {
  test(`content quality and images on ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.waitForLoadState("networkidle");

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByAltText("ESMARINE — Marine Consultants & Surveys")).toHaveCount(2);
    await expect(
      page.getByAltText("ESMARINE — Marine Consultants & Surveys").first(),
    ).toBeVisible();
    await page.locator("footer").scrollIntoViewIfNeeded();
    await page.evaluate(async () => {
      const imagesNearViewport = [...document.images].filter((image) => {
        const rect = image.getBoundingClientRect();
        return image.loading !== "lazy" || rect.top < window.innerHeight * 2;
      });

      await Promise.race([
        Promise.all(
          imagesNearViewport.map((image) => {
            if (image.complete) {
              return undefined;
            }

            return new Promise<void>((resolve) => {
              image.addEventListener("load", () => resolve(), { once: true });
              image.addEventListener("error", () => resolve(), { once: true });
            });
          }),
        ),
        new Promise<void>((resolve) => {
          window.setTimeout(resolve, 3000);
        }),
      ]);
    });

    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toMatch(
      /leading firm|respected name|best service|expert teams|free quate|free quote|never hesitate|best quote/i,
    );

    const brokenImages = await page
      .locator("img")
      .evaluateAll((images) =>
        images
          .filter(
            (image) =>
              image.getAttribute("src") &&
              (image as HTMLImageElement).complete &&
              (image as HTMLImageElement).naturalWidth === 0,
          )
          .map((image) => image.getAttribute("alt") ?? image.getAttribute("src")),
      );
    expect(brokenImages).toEqual([]);

    if (route === "/") {
      await expect(page.locator('img[src*="esmarine-hero-vessel"]').first()).toBeVisible();
    }

    if (route === "/about") {
      await expect(
        page.getByAltText("Marine surveyor carrying out an inspection on a vessel deck"),
      ).toBeVisible();
    }

    if (route === "/services") {
      await expect(
        page.getByAltText("Marine technical inspection inside a vessel engine room"),
      ).toBeVisible();
    }
  });
}

for (const route of ["/", "/about", "/services", "/contact"]) {
  test(`does not introduce horizontal overflow on ${route}`, async ({ page }) => {
    for (const viewport of [
      { width: 375, height: 812 },
      { width: 768, height: 1024 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    }
  });
}
