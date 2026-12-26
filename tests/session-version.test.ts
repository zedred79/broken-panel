import assert from "node:assert/strict";
import test from "node:test";
import { isSessionCurrent } from "../src/lib/session-version";

test("a session stays valid only while the password version is unchanged", () => {
  assert.equal(isSessionCurrent(2, { tokenVersion: 2 }), true);
  assert.equal(isSessionCurrent(1, { tokenVersion: 2 }), false);
  assert.equal(isSessionCurrent(2, null), false);
});

test("sessions issued before versioning last until the first password change", () => {
  assert.equal(isSessionCurrent(undefined, { tokenVersion: 0 }), true);
  assert.equal(isSessionCurrent(undefined, { tokenVersion: 1 }), false);
});
