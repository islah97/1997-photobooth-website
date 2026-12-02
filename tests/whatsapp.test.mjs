import test from "node:test";
import assert from "node:assert/strict";
import { buildWhatsAppUrl, fillTemplate } from "../src/lib/whatsapp.ts";

test("builds a wa.me link with an encoded message", () => {
  assert.equal(
    buildWhatsAppUrl("60123456789", "Hi & hello?"),
    "https://wa.me/60123456789?text=Hi%20%26%20hello%3F",
  );
});

test("strips spaces, plus signs and dashes from the number", () => {
  assert.equal(
    buildWhatsAppUrl("+60 12-345 6789", "Hi"),
    "https://wa.me/60123456789?text=Hi",
  );
});

test("keeps the X characters of the placeholder number", () => {
  assert.match(buildWhatsAppUrl("601XXXXXXXX", "Hi"), /wa\.me\/601XXXXXXXX\?/);
});

test("fills the package name and price into a message template", () => {
  assert.equal(
    fillTemplate("Package {package} at {price}", { package: "Gold", price: "RM 1" }),
    "Package Gold at RM 1",
  );
});
