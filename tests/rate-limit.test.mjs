import assert from "node:assert/strict";
import test from "node:test";
import { rateLimit } from "../lib/rate-limit.ts";

test("caps active rate-limit keys and clears expired keys at capacity", () => {
  const now = Date.now;
  let time = 1_000;
  Date.now = () => time;
  try {
    for (let index = 0; index < 5_000; index += 1) {
      assert.equal(rateLimit(`capacity:${index}`, { limit: 1, windowMs: 10 }).ok, true);
    }
    assert.deepEqual(rateLimit("capacity:new", { limit: 1, windowMs: 10 }), { ok: false, retryAfter: 1 });
    time += 10;
    assert.equal(rateLimit("capacity:new", { limit: 1, windowMs: 10 }).ok, true);
  } finally {
    Date.now = now;
  }
});

test("rate limits expire and allow a fresh window", () => {
  const key = `expiry:${crypto.randomUUID()}`;
  const now = Date.now;
  let time = 10_000;
  Date.now = () => time;
  try {
    assert.equal(rateLimit(key, { limit: 1, windowMs: 10 }).ok, true);
    assert.deepEqual(rateLimit(key, { limit: 1, windowMs: 10 }), { ok: false, retryAfter: 1 });
    time += 10;
    assert.equal(rateLimit(key, { limit: 1, windowMs: 10 }).ok, true);
  } finally {
    Date.now = now;
  }
});
