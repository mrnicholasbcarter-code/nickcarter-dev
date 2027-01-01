import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const docsPaths = ["/docs", "/docs/verdict", ...["overview", "architecture", "model-selection", "context-intelligence", "autonomous-workflow", "routing-receipts", "evidence", "decisions"].map((slug) => `/docs/verdict/${slug}`)];
for (const path of ["/", "/resume", "/resume/data-ai", "/resume/full-stack", "/resume/general", ...docsPaths]) {
  test(`${path} renders without serious accessibility violations`, async ({ page }) => {
    const response = await page.goto(path); expect(response?.ok()).toBeTruthy();
    await expect(page.locator("h1")).toBeVisible();
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBeTruthy();
  });
}
test("docs are reachable from primary navigation and the Verdict project card", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Docs" }).click();
  await expect(page).toHaveURL(/\/docs$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("How the work is built.");
  await page.goto("/");
  await page.locator('#work a[href="/docs/verdict"]').click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Verdict.");
});

test("docs articles have one h1, labeled status, metadata, and working pager", async ({ page }) => {
  await page.goto("/docs/verdict/architecture");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText("Architecture: harness, Core, and gateway");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://nickcarter.dev/docs/verdict/architecture");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /Architecture/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /nickcarter\.dev\/opengraph-image/);
  await expect(page.getByText("Fig. 01")).toBeVisible();
  await expect(page.getByText("Fig. 02")).toBeVisible();
  await expect(page.locator(".docs-sidebar a[aria-current=page]")).toHaveText("Architecture");
  await page.locator('.docs-pager a[rel="next"]').click();
  await expect(page).toHaveURL(/\/docs\/verdict\/model-selection$/);
});

test("Independent semantic review is labeled shipped on the workflow page", async ({ page }) => {
  await page.goto("/docs/verdict/autonomous-workflow");
  const item = page.locator(".status-list li", { hasText: "Independent semantic review" });
  await expect(item.locator(".status-label")).toContainText("Shipped");
});

test("sitemap lists every docs route", async ({ request }) => {
  const body = await (await request.get("/sitemap.xml")).text();
  for (const path of docsPaths) expect(body).toContain(`<loc>https://nickcarter.dev${path}</loc>`);
});

test("skip link reaches main content", async ({ page }) => { await page.goto("/"); await page.keyboard.press("Tab"); await expect(page.getByText("Skip to content")).toBeFocused(); });

test("resume downloads and launch metadata are available", async ({ page, request }) => {
  await page.goto("/resume");
  for (const slug of ["general", "data-ai", "full-stack"]) {
    const link = page.locator(`a[href="/resumes/nicholas-carter-${slug}-resume.pdf"]`).first();
    await expect(link).toBeVisible();
    const response = await request.get(`/resumes/nicholas-carter-${slug}-resume.pdf`);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("application/pdf");
  }
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://nickcarter.dev/resume");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /nickcarter\.dev\/opengraph-image/);
});

test("profile and project links target the verified URLs", async ({ page }) => {
  await page.goto("/");
  for (const href of [
    "https://github.com/mrnicholasbcarter-code",
    "https://www.linkedin.com/in/nicholas-carter-dev",
    "https://github.com/mrnicholasbcarter-code/verdict-core",
    "https://github.com/mrnicholasbcarter-code/prediction-market-sdk",
    "https://github.com/mrnicholasbcarter-code/verdict-risk",
    "https://github.com/mrnicholasbcarter-code/verdict-node",
  ]) await expect(page.locator(`a[href="${href}"]`).first()).toBeVisible();
});


test("career experience is visible on the homepage and every resume", async ({ page }) => {
  for (const path of ["/", "/resume", "/resume/general", "/resume/full-stack", "/resume/data-ai"]) {
    await page.goto(path);
    await expect(page.locator("main").getByText(/15\+? years/).first()).toBeVisible();
    for (const company of ["AgileThought", "Mad Mobile", "Blue Cross Blue Shield of Michigan"]) {
      await expect(page.getByRole("heading", { name: new RegExp(company) }).first()).toBeVisible();
    }
    if (path !== "/") {
      await expect(page.getByRole("heading", { name: /Compuware/ }).first()).toBeVisible();
      await expect(page.getByText(/Lakeland High School/).first()).toBeVisible();
    }
  }
});


test("homepage leads with engineering identity, contact, and attributed career work", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Senior engineer.");
  await expect(page.getByRole("link", { name: "Discuss a role" })).toHaveAttribute("href", "mailto:nick@nickcarter.dev");
  const career = page.locator("#experience");
  for (const text of ["Deloitte", "Bankers Surety", "VF Corp", "Blue Cross Blue Shield of Michigan"]) await expect(career).toContainText(text);
});

test("homepage shows the client map and the Verdict demo run", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("img", { name: /GM\/OnStar, Deloitte Symphony/ })).toBeVisible();
  const run = page.getByRole("region", { name: "Verdict · demo run" });
  await expect(run).toContainText("Tamper-evident receipt written");
  await expect(run).toContainText("fixtures, not live providers");
});

test("motion is off for visitors who ask for reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/reveal-ready/);
  const animation = await page.locator(".map-link").first().evaluate((el) => getComputedStyle(el).animationName);
  expect(animation).toBe("none");
});

for (const width of [320, 360, 393, 768, 1280]) {
  test(`header and intro background hold together at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    const middle = (el: Element) => { const box = el.getBoundingClientRect(); return Math.round(box.top + box.height / 2); };
    const navRows = await page.locator(".site-header nav a").evaluateAll((links) => new Set(links.map((link) => Math.round(link.getBoundingClientRect().top))).size);
    expect(navRows).toBe(1);
    expect(Math.abs((await page.locator(".brand").evaluate(middle)) - (await page.locator(".nav-status").evaluate(middle)))).toBeLessThanOrEqual(2);
    for (const layer of ["::before", "::after"]) {
      const layerWidth = await page.locator(".intro").evaluate((el, pseudo) => parseFloat(getComputedStyle(el, pseudo).width), layer);
      expect(layerWidth).toBe(await page.evaluate(() => document.documentElement.clientWidth));
    }
    const footerOverhang = await page.locator(".site-footer").evaluate((footer) => Math.max(...[...footer.querySelectorAll("*")].map((el) => el.getBoundingClientRect().right)) - footer.getBoundingClientRect().right);
    expect(footerOverhang).toBeLessThanOrEqual(0.5);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBeTruthy();
  });
}

test("shared link rows and project drawings keep their styles", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".capabilities .actions").first()).toHaveCSS("display", "flex");
  await expect(page.locator(".project-docs-link").first()).toHaveCSS("display", "inline-flex");
  expect(await page.locator(".drawing-line").first().evaluate((el) => getComputedStyle(el).stroke)).not.toBe("none");
  expect(await page.locator(".system-drawing text").first().evaluate((el) => getComputedStyle(el).fill)).not.toBe("rgb(0, 0, 0)");
});
