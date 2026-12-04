import assert from "node:assert/strict";
import { test } from "node:test";
import { loadVisitorCount, malaysiaDay } from "../src/lib/visitor-count.ts";

const memory = () => {
  const saved = new Map();
  return { getItem: (k) => saved.get(k) ?? null, setItem: (k, v) => saved.set(k, v) };
};
const server = (body, ok = true) => {
  const calls = [];
  const send = async (url, init) => {
    calls.push({ url, ...init });
    return { ok, json: async () => body };
  };
  return { send, calls };
};
const options = (extra) => ({
  url: "https://x.supabase.co/",
  key: "public-key",
  live: true,
  storage: memory(),
  now: new Date("2026-12-04T03:00:00Z"),
  ...extra,
});
const counted = (call) => JSON.parse(call.body).count_me;

test("the day follows Malaysian time", () => {
  assert.equal(malaysiaDay(new Date("2026-12-03T15:59:00Z")), "2026-12-03");
  assert.equal(malaysiaDay(new Date("2026-12-03T16:00:00Z")), "2026-12-04");
});

test("a browser is counted once a day", async () => {
  const { send, calls } = server({ today: 3, month: 20 });
  const shared = options({ send });
  assert.deepEqual(await loadVisitorCount(shared), { today: 3, month: 20 });
  await loadVisitorCount(shared);
  await loadVisitorCount({ ...shared, now: new Date("2026-12-05T03:00:00Z") });
  assert.deepEqual(calls.map(counted), [true, false, true]);
  assert.equal(calls[0].url, "https://x.supabase.co/rest/v1/rpc/record_visit");
  assert.equal(calls[0].headers.apikey, "public-key");
});

test("away from the live site, or without storage, nothing is counted", async () => {
  const { send, calls } = server({ today: 0, month: 0 });
  const blocked = { getItem: () => { throw new Error("blocked"); }, setItem: () => {} };
  await loadVisitorCount(options({ send, live: false }));
  await loadVisitorCount(options({ send, storage: blocked }));
  assert.deepEqual(calls.map(counted), [false, false]);
});

test("a failed or odd answer shows nothing and counts again next time", async () => {
  const storage = memory();
  assert.equal(await loadVisitorCount(options({ storage, send: server({}, false).send })), undefined);
  assert.equal(await loadVisitorCount(options({ storage, send: server({ today: "x" }).send })), undefined);
  const { send, calls } = server({ today: 1, month: 1 });
  await loadVisitorCount(options({ storage, send }));
  assert.equal(counted(calls[0]), true);
});
