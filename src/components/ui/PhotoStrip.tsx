import Image from "next/image";

type Props = {
  photos: string[];
  caption: string;
  alt: string;
  /** Preload the photos when the strip is visible on first load. */
  eager?: boolean;
  /** Shows the photos in colour instead of printed black and white. */
  color?: boolean;
  className?: string;
};

/** A printed photobooth strip, black and white unless asked for colour. */
export function PhotoStrip({ photos, caption, alt, eager = false, color = false, className = "" }: Props) {
  return (
    <figure
      role="img"
      aria-label={alt}
      className={`border border-gold/40 bg-[#0f0f0f] p-2 shadow-2xl shadow-black/80 sm:p-2.5 ${className}`}
    >
      <div className="space-y-2">
        {photos.map((src) => (
          <div key={src} className="relative aspect-[4/3.6] overflow-hidden bg-charcoal">
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1024px) 190px, 30vw"
              loading={eager ? "eager" : "lazy"}
              className={`object-cover brightness-95 contrast-110 ${color ? "" : "grayscale"}`}
            />
          </div>
        ))}
      </div>
      <figcaption className="pt-3 pb-1.5 text-center">
        <span className="text-gold-gradient block font-serif text-lg leading-none tracking-[0.2em] lining-nums sm:text-2xl">
          1997
        </span>
        <span className="mt-1.5 block text-[0.45rem] tracking-[0.3em] text-muted uppercase sm:text-[0.55rem]">
          {caption}
        </span>
      </figcaption>
    </figure>
  );
}
