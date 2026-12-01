import assert from "node:assert/strict";
import test from "node:test";
import { POST as postContact } from "../app/api/contact/route.ts";
import { serializeJsonLd } from "../lib/seo.ts";

const limit = 64 * 1024;

test("escapes script-closing characters in JSON-LD", () => {
  assert.equal(
    serializeJsonLd({ name: "</script><script>alert(1)</script>" }),
    '{"name":"\\u003c/script>\\u003cscript>alert(1)\\u003c/script>"}',
  );
});

test("reads valid JSON within the byte limit", async () => {
  const { readLimitedJson } = await import("../lib/read-limited-json.ts");
  const request = new Request("http://localhost", { method: "POST", body: JSON.stringify({ message: "ok" }) });
  assert.deepEqual(await readLimitedJson(request, limit), { ok: true, data: { message: "ok" } });
});

test("rejects oversized JSON even when Content-Length is absent", async () => {
  const { readLimitedJson } = await import("../lib/read-limited-json.ts");
  const body = JSON.stringify({ extra: "x".repeat(limit) });
  const request = new Request("http://localhost", { method: "POST", body });
  assert.deepEqual(await readLimitedJson(request, limit), { ok: false, reason: "too_large" });
});

test("rejects oversized JSON when Content-Length understates the body", async () => {
  const { readLimitedJson } = await import("../lib/read-limited-json.ts");
  const body = JSON.stringify({ extra: "x".repeat(limit) });
  const request = new Request("http://localhost", {
    method: "POST",
    headers: { "content-length": "1" },
    body,
  });
  assert.deepEqual(await readLimitedJson(request, limit), { ok: false, reason: "too_large" });
});

test("keeps malformed JSON distinct from an oversized body", async () => {
  const { readLimitedJson } = await import("../lib/read-limited-json.ts");
  const request = new Request("http://localhost", { method: "POST", body: "{" });
  assert.deepEqual(await readLimitedJson(request, limit), { ok: false, reason: "invalid" });
});

test("contact responds 413 for an oversized request", async () => {
  const request = new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "x-forwarded-for": "test-contact-oversized" },
    body: JSON.stringify({
      name: "Test User",
      email: "test@example.com",
      message: "A valid message",
      website: "bot",
      extra: "x".repeat(limit),
    }),
  });
  const response = await postContact(request);
  assert.equal(response.status, 413);
  assert.deepEqual(await response.json(), { status: "too_large" });
});

test("contact keeps invalid fields as a 422 response", async () => {
  const request = new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "x-forwarded-for": "test-contact-invalid" },
    body: JSON.stringify({ name: "", email: "bad", message: "" }),
  });
  const response = await postContact(request);
  assert.equal(response.status, 422);
  assert.deepEqual(await response.json(), { status: "invalid", errors: ["name", "email", "message"] });
});
