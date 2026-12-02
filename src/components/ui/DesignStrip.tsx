import Image from "next/image";
import type { StripDesign } from "@/lib/site-content";

/** A finished strip design from the admin, shown whole and in its own colours. */
export function DesignStrip({ design, alt }: { design: StripDesign; alt: string }) {
  return (
    <Image
      src={design.src}
      width={design.width}
      height={design.height}
      alt={design.name || alt}
      sizes="(min-width: 1024px) 190px, 30vw"
      loading="eager"
      className="h-auto w-full border border-gold/40 shadow-2xl shadow-black/80"
    />
  );
}
