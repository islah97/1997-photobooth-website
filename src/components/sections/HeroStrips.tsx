"use client";

import { motion } from "framer-motion";
import { DesignStrip } from "@/components/ui/DesignStrip";
import { PhotoStrip } from "@/components/ui/PhotoStrip";
import type { StripDesign } from "@/lib/site-content";

type Props = {
  strips: (string[] | StripDesign)[];
  caption: string;
  alt: string;
};

// Resting position of each strip, left to right.
const layout = [
  { rotate: -7, offset: "mt-12" },
  { rotate: 0, offset: "z-10" },
  { rotate: 7, offset: "mt-20" },
];

export function HeroStrips({ strips, caption, alt }: Props) {
  return (
    <div className="mx-auto flex w-full max-w-xl items-start justify-center gap-3 pb-4 sm:gap-5">
      {strips.map((strip, index) => (
        <motion.div
          key={index}
          data-reveal
          className={`w-1/3 max-w-44 ${layout[index].offset}`}
          initial={{ opacity: 0, y: 70, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: layout[index].rotate }}
          transition={{ duration: 1.1, delay: 0.35 + index * 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, delay: index * 1.3, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.35 }}>
              {Array.isArray(strip) ? (
                <PhotoStrip photos={strip} caption={caption} alt={alt} eager />
              ) : (
                <DesignStrip design={strip} alt={alt} />
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
