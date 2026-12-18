import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import weddingConfig from "../config";
import { MarigoldGarland } from "./MarigoldGarland";
import { REVEAL_DELAYS } from "./SectionReveal";

/**
 * SectionShell
 * Full-viewport (min-h-[100dvh]) section container with:
 * - Gentle scroll-snap alignment (snap-section)
 * - Safe-area padding (env(safe-area-inset-*))
 * - Step 1 of staggered reveal: warm background wash + drop-in MarigoldGarland
 * - Centered card column (z-20, always above ambient decorations so nothing covers text or blocks taps)
 * - Full scrolling support when a section is taller than 100dvh
 * - Built-in "Next" button to scroll smoothly to the next section
 */
export function SectionShell({
  id,
  children,
  nextId,
  nextLabel = weddingConfig.ui.nextButtonLabel,
  onNext,
  showGarland = true,
  className = "",
  columnClassName = "",
  align = "center",
}) {
  const prefersReduced = useReducedMotion();

  const handleNextClick = () => {
    if (onNext) {
      onNext();
      return;
    }
    if (nextId) {
      const target = document.getElementById(nextId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const justifyClass =
    align === "start" ? "justify-start" : "justify-center";

  return (
    <section
      id={id}
      className={`snap-section safe-section-pad relative z-20 flex min-h-[100dvh] w-full flex-col items-center ${justifyClass} ${className}`}
    >
      {/* Stage 1: Subtle warm section background wash */}
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: prefersReduced ? 0 : 0.6,
          delay: prefersReduced ? 0 : REVEAL_DELAYS.background,
          ease: "easeOut",
        }}
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 45%, rgba(201,162,75,0.08) 0%, transparent 72%)",
        }}
      />

      {/* Centered card column (fills cleanly on mobile, framed by toile + lights on desktop) */}
      <div
        className={`relative z-20 mx-auto flex w-full max-w-[440px] flex-col items-center md:max-w-[500px] ${columnClassName}`}
      >
        {/* Stage 1: Marigold garland drops in smoothly above the card */}
        {showGarland && <MarigoldGarland />}

        {children}

        {(nextId || onNext) && (
          <motion.button
            type="button"
            onClick={handleNextClick}
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReduced ? 0 : 0.45,
              delay: prefersReduced ? 0 : 0.72,
              ease: "easeOut",
            }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group mt-7 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-gold/65 bg-burgundy/85 px-6 py-2.5 font-heading text-sm font-semibold tracking-[0.2em] text-ivory uppercase shadow-[0_8px_20px_rgba(24,4,10,0.45)] backdrop-blur-xs transition-colors hover:border-gold hover:bg-maroon/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-burgundy"
          >
            <span>{nextLabel}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="h-3.5 w-3.5 text-gold transition-transform duration-200 group-hover:translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3.5 6 L8 10.5 L12.5 6" />
            </svg>
          </motion.button>
        )}
      </div>
    </section>
  );
}

export default SectionShell;
