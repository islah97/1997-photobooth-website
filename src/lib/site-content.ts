/**
 * Wording and photos saved from the "Laman Web" tab of the booking admin.
 * Anything missing or unusable falls back to the website's own files.
 */
import type en from "../content/en";
import type { Locale } from "./locales";

type Dictionary = typeof en;

export type CustomPhoto = { src: string; category: "booth" | "moments"; caption: string };

export type StripDesign = { src: string; width: number; height: number; name: string };

type Options = {
  locale: Locale;
  dict: Dictionary;
  defaults: { serviceArea: Record<Locale, string>; instagramUrl: string };
  supabaseUrl: string;
};

const record = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const isSide = (value: unknown): value is number =>
  Number.isInteger(value) && (value as number) > 0 && (value as number) <= 10000;

/** The saved values for these keys, keeping the current one wherever nothing is filled in. */
function overlay<T extends object>(current: T, saved: unknown, keys: (keyof T & string)[]): T {
  const result = { ...current };
  for (const key of keys) {
    const value = text(record(saved)[key]);
    if (value) result[key] = value as T[typeof key];
  }
  return result;
}

/** Lists edited elsewhere, and package details that come from the booking system. */
const lockedText = /^(faq\.items|testimonials\.items|packages\.tiers\.\w+\.(name|features))(\.|$)/;

const child = (node: unknown, key: string): unknown =>
  node && typeof node === "object" && Object.hasOwn(node, key)
    ? (node as Record<string, unknown>)[key]
    : undefined;

/** Replaces wording saved by path, such as "nav.cta". Only existing text can change. */
function replaceText(dict: Dictionary, saved: unknown): Dictionary {
  const result = structuredClone(dict);
  for (const [path, value] of Object.entries(record(saved))) {
    if (!text(value) || lockedText.test(path)) continue;
    const keys = path.split(".");
    const last = keys.pop()!;
    const parent = keys.reduce<unknown>(child, result);
    if (typeof child(parent, last) === "string") (parent as Record<string, unknown>)[last] = text(value);
  }
  return result;
}

export function applyContent(content: unknown, { locale, dict, defaults, supabaseUrl }: Options) {
  const saved = record(content);
  const photoFolder = `${supabaseUrl.replace(/\/+$/, "")}/storage/v1/object/public/gallery/`;
  const isPhoto = (value: unknown) => Boolean(supabaseUrl) && text(value).startsWith(photoFolder);

  const words = replaceText(dict, record(saved.text)[locale]);

  const faq = list(saved.faq).flatMap((entry) => {
    const words = record(record(entry)[locale]);
    const question = text(words.question);
    const answer = text(words.answer);
    return question && answer ? [{ question, answer }] : [];
  });

  const testimonials = list(saved.testimonials).flatMap((entry) => {
    const author = text(record(entry).author);
    const words = record(record(entry)[locale]);
    const quote = text(words.quote);
    return author && quote ? [{ author, quote, role: text(words.role) }] : [];
  });

  const gallery: CustomPhoto[] = list(saved.gallery).flatMap((entry) => {
    const photo = record(entry);
    if (!isPhoto(photo.url)) return [];
    return [{
      src: text(photo.url),
      category: photo.category === "booth" ? "booth" as const : "moments" as const,
      caption: text(photo[locale]),
    }];
  });

  const stripDesigns: StripDesign[] = list(saved.stripDesigns).flatMap((entry) => {
    const { url, width, height, name } = record(entry);
    if (!isPhoto(url) || !isSide(width) || !isSide(height)) return [];
    return [{ src: text(url), width, height, name: text(name) }];
  });

  const instagram = text(saved.instagramUrl);

  return {
    dict: {
      ...words,
      hero: overlay(words.hero, record(saved.hero)[locale], ["titleStart", "titleAccent", "subtitle"]),
      finalCta: overlay(words.finalCta, record(saved.finalCta)[locale], ["title", "subtitle"]),
      faq: faq.length ? { ...words.faq, items: faq } : words.faq,
      testimonials: testimonials.length ? { ...words.testimonials, items: testimonials } : words.testimonials,
    },
    serviceArea: text(record(saved.serviceArea)[locale]) || defaults.serviceArea[locale],
    instagramUrl: /^https:\/\/(www\.)?instagram\.com\//.test(instagram) ? instagram : defaults.instagramUrl,
    /** Finished strip designs, in the admin's order. Empty means the sample strips. */
    stripDesigns,
    /** Undefined means the website's own gallery photos. */
    gallery: gallery.length ? gallery : undefined,
    ownTestimonials: testimonials.length > 0,
  };
}

export async function fetchSiteContent(
  config: { url: string; key: string },
  fetchFn: typeof fetch = fetch,
): Promise<unknown> {
  const base = config.url.replace(/\/+$/, "");
  const response = await fetchFn(`${base}/rest/v1/site_content?select=content&id=eq.1`, {
    headers: { apikey: config.key },
    next: { revalidate: 60 },
    signal: AbortSignal.timeout(8000),
  } as RequestInit);
  // The table does not exist until the setup script has been run.
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`Website content answered ${response.status}`);
  const rows = await response.json();
  return rows[0]?.content;
}
