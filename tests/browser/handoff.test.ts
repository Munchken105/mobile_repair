import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright-core";
import { createServer } from "vite";

// A second physical click can target a freshly rendered check. Replaying the
// original reducer action alone cannot reproduce that interaction.
test("CR-01 / CR-03 / CR-09: direct links and repeated clicks cannot skip technician steps", async (t) => {
  const server = await createServer({ server: { host: "127.0.0.1", port: 0 } });
  t.after(() => server.close());
  await server.listen();
  const url = server.resolvedUrls?.local[0];
  assert.ok(url);
  const browser = await chromium.launch({
    channel:
      process.env.BROWSER_CHANNEL ??
      (process.platform === "win32" ? "msedge" : "chrome"),
  });
  t.after(() => browser.close());
  const page = await browser.newPage();
  page.setDefaultTimeout(8000);
  const button = (name: string) => page.getByRole("button", { name });
  await page.goto(url + "#account");
  for (const name of [
    "Confirmed appointment",
    "Demo: assigned technician",
    "Start sample trip",
    "Mark arrived",
    "Demo: customer view",
  ]) {
    await button(name).click();
  }
  await page.getByText("Repair in progress").waitFor();
  await page.goto(url + "#part");
  const heading = page.getByRole("heading", { level: 1 });
  await page.getByText(/Device intake|Verify the part/).waitFor();
  assert.equal(await heading.innerText(), "Device intake");
  // A second click can hit the quarantine button that replaces the intake form.
  await button("Record intake and continue").dblclick();
  assert.equal(await heading.innerText(), "Verify the part");
  await button("Record installed screen").click();
  await button("Passed").dblclick();
  assert.equal(await heading.innerText(), "Brightness and colors");
});
