import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { PNG } from "pngjs";
import { trimLogo } from "../src/lib/brand-logo.ts";

const orange = [255, 176, 0, 255];
/** A canvas of one colour with a 40x20 orange mark at (30, 25). */
function canvas(background) {
  const png = new PNG({ width: 120, height: 90 });
  for (let y = 0; y < 90; y++) {
    for (let x = 0; x < 120; x++) {
      const inside = x >= 30 && x < 70 && y >= 25 && y < 45;
      png.data.set(inside ? orange : background, (y * 120 + x) * 4);
    }
  }
  return PNG.sync.write(png);
}

test("removes a transparent or plain margin around a logo", () => {
  for (const background of [[0, 0, 0, 0], [255, 255, 255, 255]]) {
    const logo = trimLogo(canvas(background));
    assert.deepEqual([logo.width, logo.height], [40, 20]);
    const result = PNG.sync.read(logo.png);
    assert.deepEqual([result.width, result.height], [40, 20]);
    assert.deepEqual([...result.data.subarray(0, 4)], orange);
    assert.deepEqual([...result.data.subarray(-4)], orange);
  }
});

test("refuses a file that is not a PNG, or has nothing in it", () => {
  assert.throws(() => trimLogo(Buffer.from("not a picture")));
  assert.throws(() => trimLogo(PNG.sync.write(new PNG({ width: 4, height: 4 }))), /empty/);
});

// The site is built on one kind of computer and runs on another, so a package
// compiled for a particular system stops the live pages from refreshing.
test("server code needs no package built for one operating system", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.dependencies.sharp, undefined);
  for (const file of readdirSync(new URL("../src", import.meta.url), { recursive: true })) {
    if (!/\.tsx?$/.test(file)) continue;
    assert.doesNotMatch(readFileSync(new URL(`../src/${file}`, import.meta.url), "utf8"), /["']sharp["']/, file);
  }
});
