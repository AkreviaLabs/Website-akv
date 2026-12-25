"use client";

import { motion } from "motion/react";

// Always renders the same motion.div (no render-time branch) so SSR and
// hydration match. Reduced-motion and no-JS users get the final state from
// CSS (`[data-reveal]` overrides in globals.css and a <noscript> style).
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
    >
      {children}
    </motion.div>
  );
}
