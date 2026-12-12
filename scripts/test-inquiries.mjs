import assert from "node:assert/strict";
import { buildNotificationEmail, clientIp, countLinks, hashIp, isBotSubmission, sanitise, validate } from "../src/lib/inquiries.ts";

assert.equal(sanitise("  CDK\u0000   tiles\n\nwebsite  "), "CDK tiles website");

const validInput = {
  type: "contact",
  name: "  Ada   Architect ",
  email: "ada@example.com",
  phone: " +234 801 222 3333 ",
  company: null,
  location: "Lagos",
  message: "Please contact me.",
  collection_slug: null,
  source_path: "/contact-us",
};
const valid = validate(validInput);
assert.equal(valid.ok, true);
if (valid.ok) {
  assert.equal(valid.value.name, "Ada Architect");
  assert.equal(valid.value.phone, "+234 801 222 3333");
}

const tooLong = validate({ ...validInput, name: "a".repeat(101) });
assert.equal(tooLong.ok, false);
if (!tooLong.ok) assert.equal(tooLong.errors.name, "too_long");
const badEmail = validate({ ...validInput, email: "not-an-email" });
assert.equal(badEmail.ok, false);
if (!badEmail.ok) assert.equal(badEmail.errors.email, "invalid_email");
const badType = validate({ ...validInput, type: "quote" });
assert.equal(badType.ok, false);
if (!badType.ok) assert.equal(badType.errors.type, "invalid_type");
const unknownCollection = validate({ ...validInput, type: "datasheet", collection_slug: "not-a-cdk-collection" });
assert.equal(unknownCollection.ok, false);
if (!unknownCollection.ok) assert.equal(unknownCollection.errors.collection_slug, "unknown_collection");

assert.equal(countLinks("No links here."), 0);
assert.equal(countLinks("https://one.test www.two.test http://three.test https://four.test"), 4);
const now = 100_000;
assert.equal(isBotSubmission({ honeypot: { website: "filled" }, startedAt: now - 5000, now, linkCount: 0 }), true);
assert.equal(isBotSubmission({ honeypot: "", startedAt: now - 2999, now, linkCount: 0 }), true);
assert.equal(isBotSubmission({ honeypot: "", startedAt: now - 24 * 60 * 60 * 1000 - 1, now, linkCount: 0 }), true);
assert.equal(isBotSubmission({ honeypot: "", startedAt: now - 5000, now, linkCount: 4 }), true);
assert.equal(isBotSubmission({ honeypot: "", startedAt: now - 5000, now, linkCount: 3 }), false);

const firstHash = await hashIp("203.0.113.7", "salt-one");
assert.equal(firstHash, await hashIp("203.0.113.7", "salt-one"));
assert.notEqual(firstHash, await hashIp("203.0.113.7", "salt-two"));
assert.equal(clientIp(new Headers({ "cf-connecting-ip": "203.0.113.7", "x-forwarded-for": "198.51.100.3" })), "203.0.113.7");
assert.equal(clientIp(new Headers({ "x-forwarded-for": "198.51.100.3, 198.51.100.4" })), "198.51.100.3");
assert.equal(clientIp(new Headers()), "unknown");

if (valid.ok) {
  const email = buildNotificationEmail({ ...valid.value, name: "Ada\nBcc: attacker@example.org" });
  assert.equal(email.subject, "New website enquiry - contact");
  assert.ok(!email.subject.includes("Ada"));
  assert.ok(email.body.includes("Name: Ada\nBcc: attacker@example.org"));
  assert.ok(email.body.includes("Source path: /contact-us"));
}

console.log("Inquiry tests passed.");
