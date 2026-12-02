import { PNG } from "pngjs";

// The size link previews expect.
const width = 1200;
const height = 630;
// The logo stays inside the centre square, which some apps crop the preview to.
const logoWidth = 520;
const logoHeight = 440;
const siteBlack = [10, 10, 10];

/** Each source pixel under one new pixel, with how much of it is covered. */
function covered(index: number, size: number, newSize: number): [number, number][] {
  const from = (index * size) / newSize;
  const to = ((index + 1) * size) / newSize;
  const parts: [number, number][] = [];
  for (let at = Math.floor(from); at < Math.min(Math.ceil(to), size); at++) {
    parts.push([at, Math.min(to, at + 1) - Math.max(from, at)]);
  }
  return parts;
}

/**
 * The picture shown when the website's link is shared: the logo centred on the site's
 * black, or on the logo's own colour when it has a solid background.
 */
export function drawShareImage(logo: { png: Buffer; background?: number[] }) {
  const source = PNG.sync.read(logo.png);
  const background = logo.background ?? siteBlack;
  const scale = Math.min(logoWidth / source.width, logoHeight / source.height);
  const drawnWidth = Math.max(1, Math.round(source.width * scale));
  const drawnHeight = Math.max(1, Math.round(source.height * scale));
  const left = Math.round((width - drawnWidth) / 2);
  const top = Math.round((height - drawnHeight) / 2);

  const picture = new PNG({ width, height });
  for (let i = 0; i < picture.data.length; i += 4) picture.data.set([...background, 255], i);

  const columns = Array.from({ length: drawnWidth }, (_, x) => covered(x, source.width, drawnWidth));
  for (let y = 0; y < drawnHeight; y++) {
    const rows = covered(y, source.height, drawnHeight);
    for (let x = 0; x < drawnWidth; x++) {
      const total = [0, 0, 0];
      let area = 0;
      for (const [sourceY, tall] of rows) {
        for (const [sourceX, wide] of columns[x]) {
          const at = (sourceY * source.width + sourceX) * 4;
          const solid = source.data[at + 3] / 255;
          const share = tall * wide;
          for (let channel = 0; channel < 3; channel++) {
            total[channel] += share * (source.data[at + channel] * solid + background[channel] * (1 - solid));
          }
          area += share;
        }
      }
      const at = ((top + y) * width + left + x) * 4;
      picture.data.set(total.map((value) => Math.round(value / area)), at);
    }
  }
  return PNG.sync.write(picture);
}
