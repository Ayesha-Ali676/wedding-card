import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const VIEWPORT_ONCE = { once: true, amount: 0.18 };
const EASE_OUT = [0.22, 1, 0.36, 1];

/**
 * Staggered step-by-step reveal timing constants:
 * 1. Background / Garland: 0.05s
 * 2. Frame (PaperCard / ArchFrame): 0.20s
 * 3. Title (Heading / Arabic / Names): 0.36s
 * 4. Details (Subtitles, dividers, metadata, CTA): 0.50s + step * 0.11s
 */
export const REVEAL_DELAYS = {
  background: 0.05,
  frame: 0.2,
  title: 0.36,
  detailsBase: 0.5,
  detailStep: 0.11,
};

export function RevealFrame({ children, className = "" }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: prefersReduced ? 0 : 0.55,
        delay: prefersReduced ? 0 : REVEAL_DELAYS.frame,
        ease: EASE_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealTitle({ children, className = "" }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: prefersReduced ? 0 : 0.5,
        delay: prefersReduced ? 0 : REVEAL_DELAYS.title,
        ease: EASE_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealDetail({ children, step = 0, className = "" }) {
  const prefersReduced = useReducedMotion();
  const delay =
    REVEAL_DELAYS.detailsBase + step * REVEAL_DELAYS.detailStep;

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: prefersReduced ? 0 : 0.45,
        delay: prefersReduced ? 0 : delay,
        ease: EASE_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
