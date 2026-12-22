import assert from "node:assert/strict";
import type { TestContext } from "node:test";
import { chromium } from "playwright-core";
import { createServer } from "vite";

export async function openDemo(t: TestContext) {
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
  const button = (name: string | RegExp) => page.getByRole("button", { name });
  const click = async (...names: (string | RegExp)[]) => {
    for (const name of names) await button(name).click();
  };
  return { page, url, button, click };
}
