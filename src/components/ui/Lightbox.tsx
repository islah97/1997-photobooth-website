"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { StripDesign } from "@/lib/site-content";

type Props = {
  design: StripDesign;
  alt: string;
  closeLabel: string;
  onClose: () => void;
};

/** Shows one strip design large. Closes with the button, Escape or a click outside it. */
export function Lightbox({ design, alt, closeLabel, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    // The native dialog traps focus and returns it to the tile afterwards.
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={design.name || alt}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && ref.current?.close()}
      className="m-auto max-h-none max-w-none bg-transparent p-0 text-ivory backdrop:bg-black/90 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col items-center gap-4 p-4">
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label={closeLabel}
          className="cursor-pointer self-end rounded-full border border-gold/60 bg-obsidian p-2 text-champagne transition-colors hover:bg-gold hover:text-obsidian"
        >
          <X className="size-5" />
        </button>
        <Image
          src={design.src}
          width={design.width}
          height={design.height}
          alt={design.name || alt}
          sizes="(min-width: 640px) 600px, 100vw"
          className="h-auto max-h-[76svh] w-auto max-w-[90vw] border border-gold/40"
        />
        {design.name && <p className="font-serif text-xl">{design.name}</p>}
      </div>
    </dialog>
  );
}
