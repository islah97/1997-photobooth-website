/**
 * Reads the public details of the booking system (packages, phone, logo).
 * Only columns the booking form already shows to visitors are requested.
 */

export const tierIds = ["twoR", "polaroid", "fourR"] as const;
export type TierId = (typeof tierIds)[number];

/** Product category in the booking admin, for each package card on the website. */
const categories: Record<TierId, string> = { twoR: "2R", polaroid: "Polaroid", fourR: "4R" };

/** How long, in seconds, before the website asks the booking system again. */
const refreshSeconds = 60;

export type BookingPackage = { name: string; price: string; features: string[] };

export type BookingData = {
  packages: Partial<Record<TierId, BookingPackage>>;
  extraHourPrice?: string;
  whatsappNumber?: string;
  logoUrl?: string;
};

type Product = Record<"name" | "type" | "category" | "price" | "description" | "active", unknown>;
type Settings = { logo_url?: unknown; business_phone?: unknown };

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

function amount(value: unknown): number | undefined {
  const number = typeof value === "number" || text(value) ? Number(value) : NaN;
  return Number.isFinite(number) && number >= 0 ? number : undefined;
}

export function formatPrice(value: number): string {
  const digits = Number.isInteger(value) ? 0 : 2;
  return `RM ${value.toLocaleString("en-MY", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
}

/** "011-11401556" becomes "601111401556". Anything that is not a phone number is ignored. */
export function toWhatsAppNumber(phone: unknown): string | undefined {
  let digits = text(phone).replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `6${digits}`;
  return digits.length >= 10 && digits.length <= 15 ? digits : undefined;
}

/**
 * `products` must be oldest first: the first active package of each category is
 * shown, so later special offers (for one school, say) stay off the website.
 */
export function parseBookingData(products: Product[], settings: Settings, supabaseUrl: string): BookingData {
  const data: BookingData = { packages: {} };

  for (const product of products) {
    const name = text(product.name);
    const price = amount(product.price);
    if (!product.active || !name || price === undefined) continue;

    if (product.type === "package") {
      const id = tierIds.find((tier) => categories[tier] === product.category);
      if (!id || data.packages[id]) continue;
      const features = text(product.description).split(/[,\n]/).map(text).filter(Boolean);
      data.packages[id] = { name, price: formatPrice(price), features };
    } else if (product.type === "addon" && /hour|jam/i.test(name)) {
      data.extraHourPrice ??= formatPrice(price);
    }
  }

  data.whatsappNumber = toWhatsAppNumber(settings.business_phone);

  const logo = text(settings.logo_url);
  // The server downloads this file, so only the project's own storage is accepted.
  if (logo.startsWith(`${supabaseUrl.replace(/\/+$/, "")}/storage/`)) data.logoUrl = logo;

  return data;
}

export async function fetchBookingData(
  config: { url: string; key: string },
  fetchFn: typeof fetch = fetch,
): Promise<BookingData> {
  const base = config.url.replace(/\/+$/, "");
  const read = async (query: string) => {
    const response = await fetchFn(`${base}/rest/v1/${query}`, {
      headers: { apikey: config.key },
      next: { revalidate: refreshSeconds },
      signal: AbortSignal.timeout(8000),
    } as RequestInit);
    if (!response.ok) throw new Error(`Booking system answered ${response.status}`);
    return response.json();
  };

  const [products, settings] = await Promise.all([
    read("products?select=name,type,category,price,description,active&active=is.true&order=created_at.asc"),
    read("business_settings?select=logo_url,business_phone&id=eq.1"),
  ]);
  return parseBookingData(products, settings[0] ?? {}, base);
}

type Defaults = {
  whatsappNumber: string;
  extraHourPrice: string;
  prices: Record<TierId, string>;
  tiers: Record<TierId, { name: string; tagline: string; features: string[] }>;
};

/** What the page shows: the booking system's details, or the saved ones when it has none. */
export function resolveBusiness(data: BookingData, defaults: Defaults) {
  const connected = Object.keys(data.packages).length > 0;
  return {
    whatsappNumber: data.whatsappNumber ?? defaults.whatsappNumber,
    extraHourPrice: data.extraHourPrice ?? defaults.extraHourPrice,
    tiers: tierIds.flatMap((id) => {
      const saved = defaults.tiers[id];
      if (!connected) return [{ id, ...saved, price: defaults.prices[id] }];
      const live = data.packages[id];
      return live ? [{ id, tagline: saved.tagline, ...live }] : [];
    }),
  };
}
