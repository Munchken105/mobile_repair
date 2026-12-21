import { test } from "node:test";
import assert from "node:assert/strict";
import { demo, initial, inventory, canDispatch } from "../src/mocks/demo.ts";
import type { Job, Phase } from "../src/mocks/demo.ts";
const move = (j: Job, phase: Phase) => demo.update(j, { type: "move", phase });
const booked = demo.update(initial, { type: "preview", phase: "booked" });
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
test("Failed handoff keeps the installed part consumed and requires a full retest", () => {
  const testing = move(move(move(booked, "travel"), "repair"), "testing");
  const issue = move(demo.update(testing, { type: "pass" }), "issue");
  assert.equal(move(issue, "complete"), issue);
  const retry = move(issue, "testing");
  assert.equal(retry.checks, 0);
  assert.deepEqual(retry.log, testing.log);
  assert.equal(inventory(retry).available, 0);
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
