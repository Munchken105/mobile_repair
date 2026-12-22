import assert from "node:assert/strict";
import { test } from "node:test";
import { openDemo } from "./demo.ts";

test("CR-07: leaving a reschedule keeps the offer; submitting uses the selected alternative", async (t) => {
  const { page, url, click, button } = await openDemo(t);
  await page.goto(url + "#account");
  await click("Open sample offer", "Request another time");
  assert.ok(await button("Send new preference").isDisabled());
  await click("Thursday", "My account");
  await page.getByText("Your updated offer").waitFor();
  await click("Request another time", "Thursday", "Send new preference");
  await page.getByText(/Thursday.*is a preference/).waitFor();
});

test("CR-08: protect a booked visit and keep its record when starting another sample after completion", async (t) => {
  const { page, url, click, button } = await openDemo(t);
  await page.goto(url + "#account");
  await click("Service history", "All services");
  await button("Get an estimate").first().click();
  await page.waitForURL(/#(account|area)$/);
  assert.equal(new URL(page.url()).hash, "#area");
  await click("Continue to phone details", "Remove", /^Customer$/);
  await click(/Previous repair.*1042/);
  await page.getByText(/Repair complete/).waitFor();
  await click("Start a repair", "Continue to phone details");
  await button("Add a sample photo").waitFor();
  await click(
    "Reset demo",
    "My account",
    "Confirmed appointment",
    "All services",
  );
  await button("View current repair").first().click();
  await page.getByText("Visit confirmed").waitFor();
});
