import Image from "next/image";

export type LogoImage = { src: string; width: number; height: number };

/** Business logo. Set the height with className; the width follows. */
export function Logo({ image, className }: { image: LogoImage; className: string }) {
  return (
    <Image
      {...image}
      alt="The 1997 Photobooth"
      // Already sized for the site, and the live one has its own address.
      unoptimized
      loading="eager"
      className={`w-auto ${className}`}
    />
  );
}
