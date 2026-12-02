import test from "node:test";
import assert from "node:assert/strict";
import ms from "../src/content/ms.ts";
import en from "../src/content/en.ts";
import { site } from "../src/config/site.ts";

// Describes structure only, so both languages must have the same keys and list lengths.
function shape(value) {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map((k) => [k, shape(value[k])]));
  }
  return typeof value;
}

function strings(value) {
  return typeof value === "string" ? [value] : Object.values(value).flatMap(strings);
}

test("BM and EN content have the same structure", () => {
  assert.deepEqual(shape(en), shape(ms));
});

test("no content string is blank", () => {
  for (const text of [...strings(ms), ...strings(en)]) assert.notEqual(text.trim(), "");
});

test("every package has a price, and 2R is the highlighted one", () => {
  assert.deepEqual(Object.keys(ms.packages.tiers), ["twoR", "polaroid", "fourR"]);
  assert.deepEqual(Object.keys(site.prices), Object.keys(ms.packages.tiers));
  assert.equal(site.featuredPackage, "twoR");
});

test("booking goes to the booking system and enquiries to the business WhatsApp", () => {
  assert.equal(site.bookingUrl, "https://photobooth-system-management.netlify.app");
  assert.equal(site.whatsappNumber, "601111401556");
});

test("the service area leaves out KL, Selangor and Perak", () => {
  for (const area of Object.values(site.serviceArea)) {
    assert.doesNotMatch(area, /Klang|KL|Kuala Lumpur|Selangor|Perak|Semenanjung|Peninsular/i);
  }
});
