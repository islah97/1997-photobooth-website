"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/ui/Lightbox";
import { PhotoStrip } from "@/components/ui/PhotoStrip";
import { Reveal } from "@/components/ui/Reveal";
import type { Dictionary } from "@/lib/i18n";
import type { StripDesign } from "@/lib/site-content";

type Category = "strips" | "booth" | "moments";

/** How many photos of each kind "All" shows; the full set sits behind each filter. */
const ALL_PER_CATEGORY = 4;

export type GalleryItem = {
  category: Category;
  caption: string;
  size: "small" | "wide" | "tall" | "large";
} & (
  | { src: string; /** CSS object-position, to keep the subject in the crop. */ focus?: string; strip?: never; design?: never }
  | { strip: string[]; src?: never; focus?: never; design?: never }
  | { design: StripDesign; src?: never; focus?: never; strip?: never }
);

const sizes: Record<GalleryItem["size"], string> = {
  small: "",
  wide: "col-span-2",
  tall: "row-span-2",
  large: "col-span-2 row-span-2",
};

// Rendered image width each tile needs. Cropping a landscape photo into a
// taller tile needs more pixels than the tile is wide.
const imageSizes: Record<GalleryItem["size"], string> = {
  small: "(min-width: 1024px) 360px, 75vw",
  wide: "(min-width: 1024px) 580px, 100vw",
  tall: "(min-width: 1024px) 700px, 140vw",
  large: "(min-width: 1024px) 700px, 140vw",
};

type Props = {
  items: GalleryItem[];
  filters: Dictionary["gallery"]["filters"];
  filterLabel: string;
  stripCaption: string;
  zoomLabel: string;
  closeLabel: string;
};

export function GalleryGrid({ items, filters, filterLabel, stripCaption, zoomLabel, closeLabel }: Props) {
  const [zoomed, setZoomed] = useState<StripDesign | null>(null);
  const [chosen, setFilter] = useState<Category | "all">("all");
  // "All" shows the moments and the booth; strips have their own filter.
  const inFilter = (item: GalleryItem, option: Category | "all") =>
    option === "all" ? item.category !== "strips" : item.category === option;
  // A filter with nothing behind it is left out.
  const options = (["all", "strips", "booth", "moments"] as const).filter((option) =>
    items.some((item) => inFilter(item, option)),
  );
  // If "All" is empty (only strips uploaded), open on the first filter that has photos.
  const filter = options.includes(chosen) ? chosen : options[0];
  const visible =
    filter === "all"
      ? items.filter(
          (item) =>
            inFilter(item, "all") &&
            items.filter((other) => other.category === item.category).indexOf(item) < ALL_PER_CATEGORY,
        )
      : items.filter((item) => inFilter(item, filter));

  return (
    <Reveal>
      <div role="group" aria-label={filterLabel} className="flex flex-wrap justify-center gap-3">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            aria-pressed={filter === option}
            className={`label-caps cursor-pointer rounded-full border px-5 py-2.5 transition-colors duration-300 ${
              filter === option
                ? "bg-gold-gradient border-transparent text-obsidian"
                : "border-gold/25 text-muted hover:border-gold/60 hover:text-ivory"
            }`}
          >
            {filters[option]}
          </button>
        ))}
      </div>

      <motion.ul
        layout
        className="mt-12 grid grid-flow-row-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-4 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item) => (
            <motion.li
              key={items.indexOf(item)}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-xl border border-gold/20 bg-obsidian ${sizes[item.size]}`}
            >
              {item.design ? (
                <button
                  type="button"
                  onClick={() => setZoomed(item.design)}
                  aria-label={`${zoomLabel}: ${item.design.name || stripCaption}`}
                  className="absolute inset-0 cursor-zoom-in"
                >
                  <Image
                    src={item.design.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 200px, 50vw"
                    className="object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </button>
              ) : item.strip ? (
                <div className="flex h-full items-center justify-center p-3 transition-transform duration-700 ease-out group-hover:scale-105">
                  {/* Width follows the tile height so the whole strip stays visible. */}
                  <PhotoStrip
                    photos={item.strip}
                    caption={stripCaption}
                    color
                    alt={item.caption}
                    className="w-[6.25rem] -rotate-3 sm:w-[8.25rem]"
                  />
                </div>
              ) : (
                <>
                  <Image
                    src={item.src}
                    alt={item.caption || stripCaption}
                    fill
                    sizes={imageSizes[item.size]}
                    style={{ objectPosition: item.focus }}
                    className="object-cover brightness-90 transition duration-700 ease-out group-hover:scale-110 group-hover:brightness-100"
                  />
                  {item.caption && (
                    <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-4 pt-12 pb-4 font-serif text-base leading-snug text-ivory transition duration-500 sm:text-lg [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
                      {item.caption}
                    </p>
                  )}
                </>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {zoomed && (
        <Lightbox
          design={zoomed}
          alt={stripCaption}
          closeLabel={closeLabel}
          onClose={() => setZoomed(null)}
        />
      )}
    </Reveal>
  );
}
