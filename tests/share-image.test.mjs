import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PNG } from "pngjs";
import { site } from "../src/config/site.ts";
import { trimLogo } from "../src/lib/brand-logo.ts";
import { drawShareImage } from "../src/lib/share-image.ts";

const file = () => readFileSync(new URL(`../public${site.shareImage.src}`, import.meta.url));

test("the share image has the size link previews expect", () => {
  const image = PNG.sync.read(file());
  assert.deepEqual([image.width, image.height], [1200, 630]);
  assert.deepEqual([site.shareImage.width, site.shareImage.height], [1200, 630]);
});

test("the share image is small enough for WhatsApp to show it", () => {
  assert.ok(file().length < 300 * 1024, `${file().length} bytes`);
});

test("the logo stays whole when a preview is cropped to the centre square", () => {
  const { data, width, height } = PNG.sync.read(file());
  const left = (width - height) / 2;
  let lit = 0;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4;
      if (Math.max(data[i], data[i + 1], data[i + 2]) <= 40) continue;
      assert.ok(x >= left + 30 && x < left + height - 30, `logo pixel outside the square at ${x},${y}`);
      lit += 1;
    }
  }
  assert.ok(lit > 1000, "no logo found on the image");
});

const orange = [255, 176, 0, 255];
const black = [10, 10, 10];
const white = [255, 255, 255];

/** An orange block of the given size, with an optional margin around it. */
function logoFile(width, height, { margin = 0, background = [0, 0, 0, 0] } = {}) {
  const png = new PNG({ width: width + margin * 2, height: height + margin * 2 });
  for (let y = 0; y < png.height; y += 1) {
    for (let x = 0; x < png.width; x += 1) {
      const inside = x >= margin && x < margin + width && y >= margin && y < margin + height;
      png.data.set(inside ? orange : background, (y * png.width + x) * 4);
    }
  }
  return PNG.sync.write(png);
}

/** The finished picture's corner colour, and the box holding everything else. */
function inspect(buffer) {
  const { data, width, height } = PNG.sync.read(buffer);
  const pixel = (x, y) => [...data.subarray((y * width + x) * 4, (y * width + x) * 4 + 3)];
  const background = pixel(0, 0);
  let left = width, top = height, right = -1, bottom = -1;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (pixel(x, y).every((value, channel) => value === background[channel])) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  return {
    size: [width, height],
    background,
    mark: { left, top, width: right - left + 1, height: bottom - top + 1 },
    centre: pixel(600, 315),
  };
}

test("draws a wide, tall or tiny logo centred and whole on the site's black", () => {
  for (const [width, height, expected] of [
    [1040, 400, [520, 200]], // wide: limited by width
    [300, 880, [150, 440]], // tall: limited by height
    [52, 20, [520, 200]], // tiny: enlarged
  ]) {
    const result = inspect(drawShareImage(trimLogo(logoFile(width, height, { margin: 7 }))));
    assert.deepEqual(result.size, [1200, 630]);
    assert.deepEqual(result.background, black);
    assert.deepEqual([result.mark.width, result.mark.height], expected);
    assert.equal(result.mark.left, (1200 - expected[0]) / 2);
    assert.equal(result.mark.top, (630 - expected[1]) / 2);
    assert.deepEqual(result.centre, orange.slice(0, 3));
  }
});

test("continues a logo's own solid background across the whole picture", () => {
  const logo = trimLogo(logoFile(400, 200, { margin: 20, background: [...white, 255] }));
  const result = inspect(drawShareImage(logo));
  assert.deepEqual(result.background, white);
  assert.deepEqual(result.centre, orange.slice(0, 3));
});

test("blends see-through parts of a logo into the background", () => {
  const faint = new PNG({ width: 120, height: 120 });
  for (let y = 10; y < 110; y += 1) {
    for (let x = 10; x < 110; x += 1) faint.data.set([210, 210, 210, 128], (y * 120 + x) * 4);
  }
  const result = inspect(drawShareImage(trimLogo(PNG.sync.write(faint))));
  assert.deepEqual(result.centre, [110, 110, 110]);
});
