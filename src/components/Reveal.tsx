"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Animate once on mount instead of waiting for the element to scroll into view. */
  immediate?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  className,
  immediate = false,
}: RevealProps) {
  const reduce = useReducedMotion();
  const hidden = reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 };
  const shown = { opacity: 1, y: 0 };

  return (
    <motion.div
      className={className}
      initial={hidden}
      {...(immediate
        ? { animate: shown }
        : { whileInView: shown, viewport: { once: true, margin: "-80px" } })}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
