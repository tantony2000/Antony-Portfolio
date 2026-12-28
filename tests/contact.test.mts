import { test } from "node:test";
import assert from "node:assert/strict";
import { validateContact, emailDraft, messageText } from "../src/lib/contact.ts";
import { submit } from "../src/lib/delivery.ts";

const valid = {
  name: "Visitor",
  email: "visitor@example.org",
  subject: "A project & a question",
  message: "Can we discuss this project?\nThank you.",
};
const settings = {
  RESEND_API_KEY: "test-only",
  CONTACT_FROM: "site@example.org",
  CONTACT_TO: "owner@example.org",
};
const origin = "https://portfolio.example.org";
let key = 0;
function request(body: unknown, headers: Record<string, string> = {}) {
  return new Request(origin + "/api/contact/", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-vercel-forwarded-for": "test-" + ++key,
      origin,
      ...headers,
    },
    body: JSON.stringify(body),
  });
}

test("all four fields are required, with readable errors", () => {
  assert.equal(Object.keys(validateContact({}).errors).length, 4);
  assert.equal(validateContact(null).valid, false);
  assert.equal(validateContact({ ...valid, subject: "   " }).valid, false);
});
test("blocks invalid email, multiple lines in the subject and oversized inputs", () => {
  for (const bad of [
    { email: "bad@" },
    { name: "A\nB" },
    { subject: "Hi\r\nCc: person@example.com" },
    { email: "a@b.com,other@c.com" },
    { message: "a".repeat(3001) },
  ]) {
    assert.equal(validateContact({ ...valid, ...bad }).valid, false);
  }
  assert.equal(validateContact(valid).valid, true);
});
test("clipboard draft preserves the fixed recipient, subject, body and signature", () => {
  assert.equal(
    messageText(settings.CONTACT_TO, valid),
    [
      "To: owner@example.org",
      "Subject: A project & a question",
      "",
      valid.message,
      "",
      "Visitor",
      "visitor@example.org",
    ].join("\n"),
  );
});
test("draft keeps recipient fixed, URL-encodes fields and preserves message", () => {
  const draft = new URL(emailDraft(settings.CONTACT_TO, valid));
  assert.equal(draft.protocol, "mailto:");
  assert.equal(draft.pathname, settings.CONTACT_TO);
  assert.equal(draft.searchParams.get("subject"), valid.subject);
  assert.ok(draft.searchParams.get("body")?.startsWith(valid.message));
  assert.ok(draft.searchParams.get("body")?.includes(valid.email));
});
test("never calls the provider for invalid requests", async () => {
  const noSend: typeof fetch = async () => {
    throw new Error("unexpected send");
  };
  for (const [req, status] of [
    [request(valid, { origin: "https://another.example.org" }), 403],
    [request(valid, { "content-type": "text/plain" }), 415],
    [request({ message: "x".repeat(17000) }), 413],
    [request({ ...valid, website: "filled" }), 400],
    [request({ ...valid, email: "" }), 422],
  ] as const) {
    assert.equal((await submit(req, settings, noSend)).status, status);
  }
  assert.equal((await submit(request(valid), {}, noSend)).status, 503);
});
test("accepts only a confirmed provider response and sends plain text to the configured inbox", async () => {
  let called = false;
  const response = await submit(
    request({ ...valid, to: "someone@example.org" }),
    settings,
    async (url, params) => {
      called = true;
      assert.equal(url, "https://api.resend.com/emails");
      assert.equal(params?.method, "POST");
      const body = JSON.parse(String(params?.body));
      assert.deepEqual(body.to, [settings.CONTACT_TO]);
      assert.equal(body.from, settings.CONTACT_FROM);
      assert.equal(body.reply_to, valid.email);
      assert.ok(body.text.includes(valid.message));
      assert.equal(body.html, undefined);
      return Response.json({ id: "mock-message" });
    },
  );
  assert.equal(called, true);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
});
test("failure, timeout and missing confirmation are not reported as success", async () => {
  for (const fake of [
    async () => Response.json({ error: "private provider detail" }, { status: 500 }),
    async () => Response.json({}),
    async () => {
      throw new Error("test timeout");
    },
  ]) {
    const reply = await submit(request(valid), settings, fake);
    assert.equal(reply.status, 502);
    assert.doesNotMatch(await reply.text(), /private provider detail|test-only/);
  }
});
test("per-instance burst control returns a retry delay", async () => {
  const header = { "x-vercel-forwarded-for": "same-source" };
  const fake = async () => Response.json({ id: "mock" });
  for (let i = 0; i < 4; i++)
    assert.equal((await submit(request(valid, header), settings, fake)).status, 200);
  const response = await submit(request(valid, header), settings, fake);
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "60");
});
