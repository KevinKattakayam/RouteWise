import assert from "node:assert/strict";
import { test } from "node:test";
import { assessConnection } from "./connection.ts";

const baseline = { arrivalMinute: 50, departureMinute: 65, walkMinutes: 7, bufferMinutes: 8 };

test("exactly meeting the walking and buffer requirement is feasible", () => {
  assert.deepEqual(assessConnection(baseline), { status: "feasible", spareMinutes: 0 });
});

test("a departure one minute too early is missed", () => {
  assert.deepEqual(assessConnection({ ...baseline, departureMinute: 64 }), { status: "missed", spareMinutes: -1 });
});

test("a missing path cannot be assumed to take zero minutes", () => {
  assert.deepEqual(assessConnection({ ...baseline, walkMinutes: null }), { status: "unknown", spareMinutes: null });
});

test("an already departed service is missed even without path evidence", () => {
  assert.deepEqual(assessConnection({ ...baseline, departureMinute: 49, walkMinutes: null }), {
    status: "missed", spareMinutes: null,
  });
});

test("invalid minute inputs are rejected", () => {
  assert.throws(() => assessConnection({ ...baseline, walkMinutes: -1 }), TypeError);
  assert.throws(() => assessConnection({ ...baseline, bufferMinutes: Number.NaN }), TypeError);
});
