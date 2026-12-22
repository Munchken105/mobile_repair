import assert from "node:assert/strict";
import { test } from "node:test";
import { openDemo } from "./demo.ts";

test("CR-05 / CR-04: private draft stays hidden until submission, then calendar requires review", async (t) => {
  const { page, url, click, button } = await openDemo(t);
  const main = page.getByRole("main");
  await page.goto(url + "#schedule");
  await click("Tuesday", "Add a parking note", "Owner", "Needs a quote");
  await page.waitForURL("**/#job");
  await main.getByRole("heading", { name: "No requests yet" }).waitFor();
  assert.doesNotMatch(
    await main.innerText(),
    /Screen damage|side driveway|Sample Lane|#1042/i,
  );

  await page.goto(url + "#schedule");
  await click(
    "Review request",
    "Send sample request",
    "Demo: review as owner",
    "#1042",
  );
  await main.getByText("Private note: Use the side driveway").waitFor();
  await click("Calendar");
  await main.getByText("Van calendar").waitFor();
  assert.equal(await button("Hold & send").count(), 0);
  await click("Review revised quote", "Approve quote", "Assign Alex");
  await main.getByText("Van calendar").waitFor();
  assert.match(await main.innerText(), /Proposed · not held/);
  await click("Hold & send");
  await main.getByText("Your updated offer").waitFor();
});

test("CR-06: released visits clear both travel blocks without removing the next stop", async (t) => {
  const { page, url, click } = await openDemo(t);
  const main = page.getByRole("main");
  const paths = [
    [
      "Confirmed appointment",
      "Cancel before dispatch",
      "Cancel visit and request refund",
    ],
    ["Open sample offer", "Demo: expire this hold"],
    [
      "Open sample offer",
      "Review terms",
      "Accept sample quote",
      "Open sample checkout",
      "Simulate $151.34",
      "Demo: payment after expiry",
    ],
  ] as const;
  for (const [sample, ...release] of paths) {
    await page.goto(url + "#account");
    await click(sample, /^Owner$/, "Calendar");
    await main.getByText("Travel to Flushing").waitFor();
    await click("Demo: customer account", ...release);
    if (release.at(-1) === "Demo: payment after expiry") {
      await click("View payment receipt");
      await main.getByRole("heading", { name: "Payment receipt" }).waitFor();
      assert.match(
        await main.innerText(),
        /under review.*no visit booked/i,
        "CR-10: a late receipt must not imply a booking",
      );
    }
    await click(/^Owner$/, "Calendar");
    await main.getByText("Van calendar").waitFor();
    const calendar = await main.innerText();
    assert.doesNotMatch(
      calendar,
      /#1042|Travel to Flushing|Travel buffer/,
      release.join(" → "),
    );
    assert.match(calendar, /Available/);
    assert.match(calendar, /#1044/);
    await click("Reset demo");
    await page.waitForURL("**/#home");
  }
});
