import { cache } from "react";
import { site } from "../config/site";
import { fetchBookingData, type BookingData } from "./booking-data";
import { trimLogo } from "./brand-logo";
import { getDictionary } from "./i18n";
import { applyContent, fetchSiteContent } from "./site-content";

/**
 * While refreshing a live page, an error keeps the last good version online.
 * During a build or in development there is none yet, so the saved details are used.
 */
function fallBack<T>(error: unknown, saved: T): T {
  const refreshing =
    process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build";
  if (refreshing) throw error;
  console.warn("Booking system unavailable, using saved details:", error);
  return saved;
}

export const loadBookingData = cache(async (): Promise<BookingData> => {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return { packages: {} };
  try {
    return await fetchBookingData({ url, key });
  } catch (error) {
    return fallBack(error, { packages: {} });
  }
});

/** What was saved in the admin's "Laman Web" tab. */
export const loadSiteContent = cache(async (): Promise<unknown> => {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return undefined;
  try {
    return await fetchSiteContent({ url, key });
  } catch (error) {
    return fallBack(error, undefined);
  }
});

/** The logo uploaded in the booking admin, ready to show, if there is one. */
export const loadBrandLogo = cache(async () => {
  const { logoUrl } = await loadBookingData();
  if (!logoUrl) return undefined;
  try {
    const response = await fetch(logoUrl, { next: { revalidate: 60 } });
    if (!response.ok) throw new Error(`Logo download answered ${response.status}`);
    const logo = trimLogo(Buffer.from(await response.arrayBuffer()));
    // The version changes with each upload, so browsers fetch the new file.
    const version = encodeURIComponent(logoUrl.split("/").pop() ?? "");
    return { ...logo, version, src: `/brand-logo?v=${version}` };
  } catch (error) {
    // A logo problem must never hold back new prices or wording, so show the saved one.
    console.warn("Logo unavailable, using the saved one (it must be a PNG):", error);
    return undefined;
  }
});

/** The language's page: the website's own wording with the admin's changes on top. */
export async function loadPage(lang: string) {
  const { locale, dict } = getDictionary(lang);
  const content = applyContent(await loadSiteContent(), {
    locale,
    dict,
    defaults: site,
    supabaseUrl: process.env.SUPABASE_URL ?? "",
  });
  return { locale, ...content };
}
