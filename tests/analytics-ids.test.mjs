import { test } from "node:test";
import assert from "node:assert/strict";
import { SESSION_TIMEOUT_MS, clearAnalyticsIds, sessionId, visitorId } from "../src/lib/analytics-ids.ts";

/** Storage จำลอง (getItem/setItem/removeItem) */
function memoryStorage() {
  const data = new Map();
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
    removeItem: (k) => data.delete(k),
    size: () => data.size,
  };
}
const ids =
  (...list) =>
  () =>
    list.shift();

test("visitorId is created once and reused", () => {
  const store = memoryStorage();
  assert.equal(visitorId(store, ids("a", "b")), "v_a");
  assert.equal(visitorId(store, ids("c")), "v_a");
});

test("sessionId is reused within 30 minutes of activity and renewed after inactivity", () => {
  const store = memoryStorage();
  const t0 = 1_000_000;
  assert.equal(sessionId(store, t0, ids("s1", "s2")), "s1");
  assert.equal(sessionId(store, t0 + SESSION_TIMEOUT_MS - 1, ids("x")), "s1");
  // activity refreshed the timer, so another 29 minutes later it is still the same session
  assert.equal(sessionId(store, t0 + 2 * SESSION_TIMEOUT_MS - 2, ids("x")), "s1");
  assert.equal(sessionId(store, t0 + 4 * SESSION_TIMEOUT_MS, ids("s3")), "s3");
});

test("broken stored session data starts a new session", () => {
  const store = memoryStorage();
  store.setItem("runpar_session", "{oops");
  assert.equal(sessionId(store, 5, ids("fresh")), "fresh");
});

test("clearAnalyticsIds removes both ids", () => {
  const store = memoryStorage();
  visitorId(store, ids("a"));
  sessionId(store, 1, ids("s"));
  clearAnalyticsIds(store);
  assert.equal(store.size(), 0);
});
