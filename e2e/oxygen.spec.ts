import { expect, test } from "@playwright/test";

test("Oxygen slice renders and supports core interactions", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Oxygen" })).toBeVisible();
  await expect(page.getByRole("button", { name: /Select Oxygen/i })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await expect(page.getByText("You breathe Oxygen every minute.")).toBeVisible();
  const legend = page.getByLabel("Atom model legend");
  await expect(legend).toBeVisible();
  await expect(legend.getByText("Proton", { exact: true })).toBeVisible();
  await expect(legend.getByText("Orbital cloud")).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(1);

  const canvasBox = await page.locator("canvas").boundingBox();
  expect(canvasBox?.width).toBeGreaterThan(300);
  expect(canvasBox?.height).toBeGreaterThan(300);

  await page.getByRole("button", { name: /Orbital/i }).click();
  await expect(page.getByRole("button", { name: /Orbital/i })).toHaveClass(/active/);

  await page.getByRole("button", { name: /Animate/i }).click();
  await expect(page.getByText("2H2 + O2 -> 2H2O")).toBeVisible();
});

test("desktop atom frame excludes the selected element side panel", async ({ page }) => {
  await page.goto("/");
  await page.setViewportSize({ width: 1280, height: 800 });

  const canvasBox = await page.locator("canvas").boundingBox();
  const panelBox = await page.getByLabel("Oxygen facts").boundingBox();

  expect(canvasBox).not.toBeNull();
  expect(panelBox).not.toBeNull();
  expect(Math.round(canvasBox!.x + canvasBox!.width)).toBeLessThanOrEqual(
    Math.round(panelBox!.x) + 1
  );
  expect(Math.round(canvasBox!.width)).toBeLessThanOrEqual(901);
});

test("periodic elements are selectable with complete atom counts", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: /Select Helium/i }).click();
  await expect(page.getByRole("heading", { name: "Helium" })).toBeVisible();
  await expect(page.getByLabel("Animated Helium atom")).toBeVisible();
  await expect(page.getByLabel("Helium atom counts")).toContainText("2 protons");
  await expect(page.getByLabel("Helium atom counts")).toContainText("2 neutrons");
  await expect(page.getByLabel("Helium atom counts")).toContainText("2 electrons");

  await page.getByRole("button", { name: /Select Carbon/i }).click();
  await expect(page.getByRole("heading", { name: "Carbon" })).toBeVisible();
  await expect(page.getByLabel("Animated Carbon atom")).toBeVisible();
  await expect(page.getByLabel("Carbon atom counts")).toContainText("6 protons");
  await expect(page.getByLabel("Carbon atom counts")).toContainText("6 neutrons");
  await expect(page.getByLabel("Carbon atom counts")).toContainText("6 electrons");
});
