import { expect, test } from "@playwright/test";

test("device-local task persists through reload and remains absent in another browser profile", async ({ page, browser }) => {
  await page.goto("/");
  await expect(page.getByText("No tasks yet.")).toBeVisible();
  await page.getByRole("textbox", { name: "Task" }).fill("Browser fixture");
  await page.getByRole("button", { name: "Add", exact: true }).click();
  await page.getByRole("button", { name: "Complete Browser fixture" }).click();
  await expect(page.getByRole("button", { name: "Reopen Browser fixture" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Reopen Browser fixture" })).toBeEnabled();
  await page.reload();
  await expect(page.getByRole("button", { name: "Reopen Browser fixture" })).toHaveAttribute("aria-pressed", "true");
  const other = await browser.newContext();
  try {
    const second = await other.newPage();
    await second.goto("/");
    await expect(second.getByText("No tasks yet.")).toBeVisible();
    await expect(second.getByText("Browser fixture")).toHaveCount(0);
  } finally { await other.close(); }
});
