"use client";

import { motion } from "framer-motion";

/** The gold divider under a heading, drawn outwards from the centre as it comes into view. */
export function GrowLine({ className = "" }: { className?: string }) {
  return (
    <motion.div
      data-reveal
      className={`hairline ${className}`}
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
