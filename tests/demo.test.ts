import { test } from "node:test";
import assert from "node:assert/strict";
import {
  checks,
  demo,
  initial,
  inventory,
  canDispatch,
  windows,
} from "../src/mocks/demo.ts";
import type { Job, Phase } from "../src/mocks/demo.ts";
const move = (j: Job, phase: Phase) => demo.update(j, { type: "move", phase });
const booked = demo.update(initial, { type: "preview", phase: "booked" });
test("CR-04: each submitted request needs quote approval then assignment before a hold", () => {
  const request = demo.update(initial, { type: "preview", phase: "requested" });
  assert.equal(move(request, "offered"), request, "unreviewed quote");
  assert.equal(demo.update(request, { type: "assignAlex" }), request);
  const approved = demo.update(request, { type: "approveQuote" });
  assert.equal(move(approved, "offered"), approved, "missing assignment");
  const assigned = demo.update(approved, { type: "assignAlex" });
  assert.equal(inventory(assigned).reserved, 0);
  const offer = move(assigned, "offered");
  assert.equal(offer.phase, "offered");
  assert.equal(inventory(offer).reserved, 1);
  const revised = demo.update(offer, {
    type: "reschedule",
    window: windows[1],
  });
  assert.equal(revised.phase, "requested");
  assert.equal(
    move(revised, "offered"),
    revised,
    "previous approval cannot be reused",
  );
});
test("CR-07: release a hold only for a different listed preference", () => {
  const offer = demo.update(initial, { type: "preview", phase: "offered" });
  for (const [original, other] of [
    [windows[0], windows[1]],
    [windows[1], windows[0]],
  ] as const) {
    const held = { ...offer, window: original };
    for (const invalid of [original, "", "unlisted"]) {
      assert.equal(
        demo.update(held, { type: "reschedule", window: invalid }),
        held,
      );
    }
    assert.equal(move(held, "requested"), held, "no implicit replacement");
    const revised = demo.update(held, { type: "reschedule", window: other });
    assert.equal(revised.window, other);
    assert.equal(revised.part, "free");
    assert.equal(revised.log.length, held.log.length + 1);
  }
});
test("A checkout return cannot send the van or allocate a second screen", () => {
  const pending = move(
    move(
      demo.update(initial, { type: "preview", phase: "offered" }),
      "accepted",
    ),
    "pending",
  );
  assert.equal(move(pending, "travel"), pending);
  assert.equal(canDispatch(pending), false);
  assert.deepEqual(move(pending, "booked"), booked);
  assert.equal(move(booked, "booked"), booked);
  assert.equal(inventory(booked).available, 0);
});
test("Cancellation releases stock exactly once and blocks departure", () => {
  const cancelled = move(booked, "refund");
  assert.equal(inventory(cancelled).available, 1);
  assert.equal(move(cancelled, "refund"), cancelled);
  assert.equal(canDispatch(cancelled), false);
});
const arrived = move(move(booked, "travel"), "repair");
const intake = demo.update(arrived, { type: "recordIntake" });
const testing = move(intake, "testing");

test("CR-03: arrival alone cannot consume the reserved screen", () => {
  assert.equal(move(arrived, "testing"), arrived);
  assert.equal(arrived.part, "held");
  assert.equal(testing.part, "installed");
  assert.equal(move(testing, "testing"), testing);
});

test("CR-01: a pass belongs to one check on one attempt", () => {
  const pass = { type: "pass", check: checks[0], attempt: 1 } as const;
  const first = demo.update(testing, pass);
  assert.equal(first.checks, 1);
  assert.equal(
    demo.update(first, pass),
    first,
    "duplicate must not pass check two",
  );
  const issue = demo.update(first, {
    type: "move",
    phase: "issue",
    reason: "Unable to test",
  });
  const retry = move(issue, "testing");
  assert.equal(
    demo.update(retry, pass),
    retry,
    "old pass must not count on retest",
  );
});

test("CR-02: a successful retest preserves the original failure and consumes no extra part", () => {
  const first = demo.update(testing, {
    type: "pass",
    check: checks[0],
    attempt: 1,
  });
  const reason = "Brightness and colors failed";
  const issue = demo.update(first, { type: "move", phase: "issue", reason });
  assert.equal(move(issue, "complete"), issue);
  const retry = move(issue, "testing");
  assert.equal(retry.checks, 0);
  assert.deepEqual(retry.log, testing.log);
  assert.equal(inventory(retry).available, 0);
  const passed = checks.reduce(
    (job, check) => demo.update(job, { type: "pass", check, attempt: 2 }),
    retry,
  );
  const done = move(move(passed, "witness"), "complete");
  assert.equal(done.phase, "complete");
  assert.deepEqual(done.priorAttempts, [{ passed: 1, reason }]);
});
test("Completion requires all checks, customer confirmation and a separate witness", () => {
  const done = demo.update(initial, { type: "preview", phase: "complete" });
  assert.equal(done.phase, "complete");
  assert.equal(done.checks, 3);
  assert.equal(
    move({ ...done, phase: "customer" }, "complete").phase,
    "customer",
  );
});
test("Unknown devices never get a priced offer and removing an attachment persists", () => {
  const draft = demo.update(initial, {
    type: "draft",
    patch: { model: "Other", photo: null, window: "Tuesday" },
  });
  assert.equal(move(draft, "requested"), draft);
  assert.equal(move(draft, "manual").photo, null);
});
