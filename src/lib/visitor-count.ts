/**
 * The visitor numbers in the footer, kept in Supabase (see supabase/visitor-counter.sql).
 * A browser is counted once a day, by Malaysian time.
 */
export type VisitorCount = { today: number; month: number };

type Options = {
  url: string;
  key: string;
  /** False on test copies of the site, which only read the numbers. */
  live: boolean;
  storage: Pick<Storage, "getItem" | "setItem">;
  now?: Date;
  send?: typeof fetch;
};

const storageKey = "visit-day";

export const malaysiaDay = (date: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kuala_Lumpur" }).format(date);

export async function loadVisitorCount({ url, key, live, storage, now = new Date(), send = fetch }: Options) {
  const day = malaysiaDay(now);
  let countMe = false;
  try {
    countMe = live && storage.getItem(storageKey) !== day;
  } catch {
    // Storage is blocked, so a refresh could not be told apart from a new visit.
  }

  const response = await send(`${url.replace(/\/+$/, "")}/rest/v1/rpc/record_visit`, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify({ count_me: countMe }),
  });
  if (!response.ok) return undefined;

  const { today, month } = ((await response.json()) ?? {}) as Partial<VisitorCount>;
  if (typeof today !== "number" || typeof month !== "number") return undefined;

  if (countMe) {
    try {
      storage.setItem(storageKey, day);
    } catch {
      // The numbers still show.
    }
  }
  return { today, month };
}
