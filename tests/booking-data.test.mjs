import test from "node:test";
import assert from "node:assert/strict";
import {
  fetchBookingData,
  formatPrice,
  parseBookingData,
  resolveBusiness,
  toWhatsAppNumber,
} from "../src/lib/booking-data.ts";

const url = "https://example.supabase.co";
const product = (name, category, price, extra = {}) => ({
  name, category, price, type: "package", description: "A, B", active: true, ...extra,
});

test("formats prices like the rest of the site", () => {
  assert.equal(formatPrice(750), "RM 750");
  assert.equal(formatPrice(1450), "RM 1,450");
  assert.equal(formatPrice(99.5), "RM 99.50");
});

test("turns a local phone number into a WhatsApp number", () => {
  assert.equal(toWhatsAppNumber("011-11401556"), "601111401556");
  assert.equal(toWhatsAppNumber("+60 11-1140 1556"), "601111401556");
  assert.equal(toWhatsAppNumber(""), undefined);
  assert.equal(toWhatsAppNumber("call us"), undefined);
  assert.equal(toWhatsAppNumber(null), undefined);
});

test("takes the first active package of each category", () => {
  const { packages } = parseBookingData(
    [
      product("Old 2R", "2R", 1, { active: false }),
      product("Main 2R", "2R", 750, { description: " Unlimited Prints , Free Props,, " }),
      product("School 2R", "2R", 550),
      product("Main 4R", "4R", "1450.00"),
      product("Mystery", "A3", 10),
      product("Travel", "Polaroid", 100, { type: "transport" }),
    ],
    {},
    url,
  );
  assert.deepEqual(packages, {
    twoR: { name: "Main 2R", price: "RM 750", features: ["Unlimited Prints", "Free Props"] },
    fourR: { name: "Main 4R", price: "RM 1,450", features: ["A", "B"] },
  });
});

test("skips a package without a usable name or price", () => {
  const { packages } = parseBookingData(
    [product("", "2R", 5), product("No price", "4R", null), product("Bad", "Polaroid", "abc")],
    {},
    url,
  );
  assert.deepEqual(packages, {});
});

test("reads the extra hour price, phone number and logo", () => {
  const data = parseBookingData(
    [
      product("Guestbook", "Add-on", 80, { type: "addon" }),
      product("Additional Hour (1 Jam)", "Add-on", 150, { type: "addon" }),
    ],
    { business_phone: "011-11401556", logo_url: `${url}/storage/v1/object/public/branding/logo.png` },
    url,
  );
  assert.equal(data.extraHourPrice, "RM 150");
  assert.equal(data.whatsappNumber, "601111401556");
  assert.equal(data.logoUrl, `${url}/storage/v1/object/public/branding/logo.png`);
});

test("ignores a logo that is not in the booking system's own storage", () => {
  for (const logo_url of ["http://localhost/x.png", "https://evil.test/storage/v1/x.png", `${url}.evil.test/storage/v1/x.png`, "data:image/png;base64,AA", ""]) {
    assert.equal(parseBookingData([], { logo_url }, url).logoUrl, undefined, logo_url);
  }
});

test("asks only for the public columns the website needs", async () => {
  const asked = [];
  const fakeFetch = async (input, init) => {
    asked.push({ url: new URL(input), init });
    return Response.json([]);
  };
  await fetchBookingData({ url: `${url}/`, key: "sb_publishable_x" }, fakeFetch);
  assert.deepEqual(
    asked.map((a) => [a.url.pathname, a.url.searchParams.get("select")]),
    [
      ["/rest/v1/products", "name,type,category,price,description,active"],
      ["/rest/v1/business_settings", "logo_url,business_phone"],
    ],
  );
  for (const { init } of asked) {
    assert.equal(init.headers.apikey, "sb_publishable_x");
    assert.equal(init.next.revalidate, 60);
  }
});

test("reports a failed request instead of returning partial data", async () => {
  const fakeFetch = async () => new Response("nope", { status: 503 });
  await assert.rejects(fetchBookingData({ url, key: "k" }, fakeFetch), /503/);
});

const defaults = {
  whatsappNumber: "60100000000",
  extraHourPrice: "RM 1",
  prices: { twoR: "RM 2", polaroid: "RM 3", fourR: "RM 4" },
  tiers: {
    twoR: { name: "Two", tagline: "t2", features: ["a"] },
    polaroid: { name: "Pola", tagline: "tp", features: ["b"] },
    fourR: { name: "Four", tagline: "t4", features: ["c"] },
  },
};

test("shows the saved details when the booking system gives nothing", () => {
  const business = resolveBusiness({ packages: {} }, defaults);
  assert.equal(business.whatsappNumber, "60100000000");
  assert.equal(business.extraHourPrice, "RM 1");
  assert.deepEqual(business.tiers.map((t) => [t.id, t.name, t.price]), [
    ["twoR", "Two", "RM 2"], ["polaroid", "Pola", "RM 3"], ["fourR", "Four", "RM 4"],
  ]);
});

test("shows the booking system's packages, keeping the website tagline", () => {
  const business = resolveBusiness(
    { whatsappNumber: "60199999999", packages: { fourR: { name: "New 4R", price: "RM 9", features: ["z"] } } },
    defaults,
  );
  assert.equal(business.whatsappNumber, "60199999999");
  assert.deepEqual(business.tiers, [{ id: "fourR", name: "New 4R", tagline: "t4", features: ["z"], price: "RM 9" }]);
});
