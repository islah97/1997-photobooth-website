import { PNG } from "pngjs";

/**
 * Cuts away the empty margin so the logo reads clearly at navbar size. Written in
 * plain JavaScript on purpose: the site is built on one kind of computer and runs on
 * another, where a compiled image library would be missing.
 */
export function trimLogo(input: Buffer) {
  const image = PNG.sync.read(input);
  const { width, height, data } = image;
  const corner = data.subarray(0, 4);
  // Margin: see-through, or the same solid colour as the top left corner.
  const isMargin = (at: number) =>
    data[at + 3] <= 8 ||
    (corner[3] > 8 && [0, 1, 2, 3].every((channel) => Math.abs(data[at + channel] - corner[channel]) <= 10));

  let left = width, top = height, right = -1, bottom = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (isMargin((y * width + x) * 4)) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  if (right < 0) throw new Error("The logo is empty");

  const cut = new PNG({ width: right - left + 1, height: bottom - top + 1 });
  PNG.bitblt(image, cut, left, top, cut.width, cut.height, 0, 0);
  // A solid background colour, for pictures that need to continue it around the logo.
  const background = corner[3] === 255 ? [...corner.subarray(0, 3)] : undefined;
  return { png: PNG.sync.write(cut), width: cut.width, height: cut.height, background };
}

/** The trimmed logo centred on a see-through square, so a browser tab shows it unstretched. */
export function squareLogo(logo: { png: Buffer | Uint8Array }) {
  const image = PNG.sync.read(Buffer.from(logo.png));
  const side = Math.max(image.width, image.height);
  const square = new PNG({ width: side, height: side });
  square.data.fill(0);
  const x = Math.floor((side - image.width) / 2);
  const y = Math.floor((side - image.height) / 2);
  PNG.bitblt(image, square, 0, 0, image.width, image.height, x, y);
  return PNG.sync.write(square);
}
