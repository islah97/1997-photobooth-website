import test from "node:test";
import assert from "node:assert/strict";
import { applyContent, fetchSiteContent } from "../src/lib/site-content.ts";
import ms from "../src/content/ms.ts";
import en from "../src/content/en.ts";

const url = "https://example.supabase.co";
const photo = (name) => `${url}/storage/v1/object/public/gallery/${name}.jpg`;
const defaults = {
  serviceArea: { ms: "Kawasan asal", en: "Saved area" },
  instagramUrl: "https://www.instagram.com/",
};
const apply = (content, locale = "ms") =>
  applyContent(content, { locale, dict: locale === "ms" ? ms : en, defaults, supabaseUrl: url });

test("keeps the website's own wording when nothing is saved", () => {
  for (const content of [undefined, null, {}, [], "text", { hero: 5, faq: "x", gallery: {}, strips: 1 }]) {
    const page = apply(content);
    assert.deepEqual(page.dict, ms);
    assert.equal(page.serviceArea, "Kawasan asal");
    assert.equal(page.instagramUrl, "https://www.instagram.com/");
    assert.deepEqual(page.stripDesigns, []);
    assert.equal(page.gallery, undefined);
    assert.equal(page.ownTestimonials, false);
  }
});

test("replaces only the filled-in wording, per language", () => {
  const content = {
    hero: { ms: { titleStart: "  Tajuk baru ", subtitle: "   " }, en: { subtitle: "New line" } },
    finalCta: { ms: { title: "Penutup" } },
    serviceArea: { ms: "Kuantan" },
  };
  const bm = apply(content);
  assert.equal(bm.dict.hero.titleStart, "Tajuk baru");
  assert.equal(bm.dict.hero.subtitle, ms.hero.subtitle);
  assert.equal(bm.dict.finalCta.title, "Penutup");
  assert.equal(bm.serviceArea, "Kuantan");
  const english = apply(content, "en");
  assert.equal(english.dict.hero.titleStart, en.hero.titleStart);
  assert.equal(english.dict.hero.subtitle, "New line");
  assert.equal(english.serviceArea, "Saved area");
  assert.equal(ms.hero.titleStart.includes("Tajuk"), false, "saved content must not be modified");
});

test("replaces the FAQ list with the complete entries of that language", () => {
  const content = {
    faq: [
      { ms: { question: "S1", answer: "J1" }, en: { question: "Q1", answer: "A1" } },
      { ms: { question: "S2", answer: "J2" } },
      { ms: { question: "S3", answer: "" } },
      null,
    ],
  };
  assert.deepEqual(apply(content).dict.faq.items, [{ question: "S1", answer: "J1" }, { question: "S2", answer: "J2" }]);
  assert.deepEqual(apply(content, "en").dict.faq.items, [{ question: "Q1", answer: "A1" }]);
  assert.deepEqual(apply({ faq: [{ ms: { question: "S", answer: "J" } }] }, "en").dict.faq.items, en.faq.items);
});

test("uses saved testimonials once one is complete", () => {
  const content = { testimonials: [{ author: "Aina", ms: { quote: "Terbaik" } }, { author: "", ms: { quote: "x" } }] };
  const page = apply(content);
  assert.deepEqual(page.dict.testimonials.items, [{ author: "Aina", quote: "Terbaik", role: "" }]);
  assert.equal(page.ownTestimonials, true);
  assert.equal(apply(content, "en").ownTestimonials, false);
});

test("accepts gallery photos only from the website's photo folder", () => {
  const content = {
    gallery: [
      { url: photo("one"), category: "booth", ms: "Satu", en: "One" },
      { url: photo("two"), category: "nonsense" },
      { url: "https://evil.test/x.jpg", category: "booth" },
      { url: `${url}/storage/v1/object/public/branding/logo.png`, category: "booth" },
    ],
  };
  assert.deepEqual(apply(content).gallery, [
    { src: photo("one"), category: "booth", caption: "Satu" },
    { src: photo("two"), category: "moments", caption: "" },
  ]);
  assert.equal(apply(content, "en").gallery[0].caption, "One");
});

test("lists the uploaded strip designs in order, with their size", () => {
  const design = (name, extra = {}) => ({ url: photo(name), width: 600, height: 1800, name, ...extra });
  const page = apply({
    stripDesigns: [
      design("one", { name: "  Masquerade " }),
      design("two", { name: "" }),
      design("outside", { url: "https://evil.test/x.jpg" }),
      design("flat", { height: 0 }),
      design("words", { width: "600" }),
      design("huge", { width: 1e9 }),
      null,
    ],
  });
  assert.deepEqual(page.stripDesigns, [
    { src: photo("one"), width: 600, height: 1800, name: "Masquerade" },
    { src: photo("two"), width: 600, height: 1800, name: "" },
  ]);
});

test("replaces any wording on the page by its path, per language", () => {
  const content = {
    text: {
      ms: {
        "nav.cta": " Tempah Sekarang ",
        "meta.title": "Tajuk Google",
        "experience.items.portraits.title": "Potret",
        "process.steps.1.text": "Langkah dua",
        "packages.tiers.twoR.tagline": "Slogan",
        "gallery.captions.studio": "Studio kami",
        "footer.rights": "   ",
      },
    },
  };
  const { dict } = apply(content);
  assert.equal(dict.nav.cta, "Tempah Sekarang");
  assert.equal(dict.meta.title, "Tajuk Google");
  assert.equal(dict.experience.items.portraits.title, "Potret");
  assert.equal(dict.process.steps[1].text, "Langkah dua");
  assert.equal(dict.process.steps[1].title, ms.process.steps[1].title);
  assert.equal(dict.packages.tiers.twoR.tagline, "Slogan");
  assert.equal(dict.gallery.captions.studio, "Studio kami");
  assert.equal(dict.footer.rights, ms.footer.rights);
  assert.equal(apply(content, "en").dict.nav.cta, en.nav.cta);
  assert.notEqual(ms.nav.cta, "Tempah Sekarang", "saved content must not be modified");
});

test("ignores paths that are not editable wording", () => {
  const text = Object.fromEntries(
    [
      "nope", "nav.nope", "nav", "nav.cta.deeper", "process.steps", "process.steps.length",
      "process.steps.9.title", "faq.items.0.question", "testimonials.items.0.quote",
      "packages.tiers.twoR.name", "packages.tiers.twoR.features.0", "__proto__.polluted",
      "constructor.prototype.polluted",
    ].map((path) => [path, "x"]),
  );
  text["nav.faq"] = 5;
  assert.deepEqual(apply({ text: { ms: text } }).dict, ms);
  assert.equal({}.polluted, undefined);
});

test("accepts only a real Instagram link", () => {
  assert.equal(apply({ instagramUrl: "https://www.instagram.com/the1997" }).instagramUrl, "https://www.instagram.com/the1997");
  for (const instagramUrl of ["javascript:alert(1)", "https://evil.test/instagram.com", "@the1997"]) {
    assert.equal(apply({ instagramUrl }).instagramUrl, defaults.instagramUrl, instagramUrl);
  }
});

test("reads the saved content, and treats a missing table as empty", async () => {
  const config = { url, key: "k" };
  const asked = [];
  const answer = (response) => async (input, init) => {
    asked.push(String(input));
    assert.equal(init.next.revalidate, 60);
    return response;
  };
  assert.deepEqual(await fetchSiteContent(config, answer(Response.json([{ content: { a: 1 } }]))), { a: 1 });
  assert.equal(asked[0], `${url}/rest/v1/site_content?select=content&id=eq.1`);
  assert.equal(await fetchSiteContent(config, answer(Response.json([]))), undefined);
  assert.equal(await fetchSiteContent(config, answer(new Response("{}", { status: 404 }))), undefined);
  await assert.rejects(fetchSiteContent(config, answer(new Response("x", { status: 500 }))), /500/);
});
