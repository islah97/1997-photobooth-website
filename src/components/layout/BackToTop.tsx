"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** Distance from the bottom of the page at which the button appears. */
const NEAR_BOTTOM = 700;

/** Appears near the end of the page and takes the visitor straight back to the top. */
export function BackToTop({ label }: { label: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => {
      const { scrollY, innerHeight } = window;
      setShown(scrollY > innerHeight && scrollY + innerHeight >= document.documentElement.scrollHeight - NEAR_BOTTOM);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <button
      type="button"
      // Smooth scrolling comes from the page's CSS, which respects reduced motion.
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label={label}
      title={label}
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
      className={`fixed right-6 bottom-[calc(max(1.25rem,env(safe-area-inset-bottom))+4.25rem)] z-40 flex size-11 cursor-pointer items-center justify-center rounded-full border border-gold/60 bg-obsidian/85 text-champagne backdrop-blur-md transition duration-300 hover:bg-gold hover:text-obsidian ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="size-5" strokeWidth={1.5} />
    </button>
  );
}
