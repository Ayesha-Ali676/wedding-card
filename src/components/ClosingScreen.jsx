import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import weddingConfig from "../config";
import { SectionShell } from "./SectionShell";
import { PaperCard } from "./PaperCard";
import { ArchFrame } from "./ArchFrame";
import { WaxSeal } from "./WaxSeal";
import { PetalBurst } from "./PetalBurst";
import { RevealFrame, RevealTitle, RevealDetail } from "./SectionReveal";

/**
 * ClosingScreen
 * Final blessing message ("We look forward to your presence and prayers. Jazak Allah Khair.")
 * with a celebratory golden light bloom, marigold & rose petal burst, and "Replay invitation" button.
 */
export function ClosingScreen({ onReplay }) {
  const prefersReduced = useReducedMotion();
  const [celebrate, setCelebrate] = useState(false);
  const { closing } = weddingConfig;

  return (
    <SectionShell id="closing-screen" showGarland>
      {/* Final celebratory petal burst when the closing screen enters view */}
      <PetalBurst active={celebrate} />

      <motion.div
        viewport={{ once: true, amount: 0.35 }}
        onViewportEnter={() => setCelebrate(true)}
        className="relative w-full"
      >
        {/* Warm golden celebration light bloom behind card */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? { opacity: 0.55 }
              : { opacity: [0.35, 0.75, 0.4], scale: [0.95, 1.07, 0.96] }
          }
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
          }
          className="pointer-events-none absolute -inset-6 -z-10 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse 65% 60% at 50% 50%, rgba(242,162,12,0.34) 0%, rgba(201,162,75,0.16) 50%, transparent 76%)",
          }}
        />

        <RevealFrame className="w-full">
          <PaperCard>
            <ArchFrame>
              <div className="flex flex-col items-center px-2 py-5 text-center sm:py-7">
                <RevealTitle>
                  <p className="font-heading text-xs font-semibold tracking-[0.26em] text-maroon/80 uppercase">
                    {closing.eyebrow}
                  </p>
                </RevealTitle>

                {/* Main closing message */}
                <RevealDetail step={0}>
                  <p className="mt-4 max-w-[28ch] font-heading text-2xl font-semibold italic leading-snug text-burgundy sm:text-[1.7rem]">
                    {closing.message}
                  </p>
                </RevealDetail>

                {/* Ornamental gold sparkle divider */}
                <RevealDetail step={1} className="my-5 flex w-40 items-center justify-center gap-2.5">
                  <span className="h-[1px] flex-1 bg-gold/65" />
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    className="text-gold"
                    fill="currentColor"
                  >
                    <path d="M7 0 L8.8 5.2 L14 7 L8.8 8.8 L7 14 L5.2 8.8 L0 7 L5.2 5.2 Z" />
                  </svg>
                  <span className="h-[1px] flex-1 bg-gold/65" />
                </RevealDetail>

                {/* Couple signature & Wax Seal */}
                <RevealDetail step={2} className="flex flex-col items-center">
                  <p className="font-script text-5xl leading-tight text-maroon sm:text-[3.4rem]">
                    {closing.signature}
                  </p>
                  <p className="mt-1 font-body text-xs text-burgundy/75">
                    {closing.familiesLine}
                  </p>
                  <div className="mt-5">
                    <WaxSeal size={74} monogram="A & S" />
                  </div>
                </RevealDetail>

                {/* "Replay invitation" button */}
                <RevealDetail step={3} className="mt-6">
                  <motion.button
                    type="button"
                    onClick={onReplay}
                    whileHover={{ y: -1.5 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold bg-maroon px-6 py-2.5 font-heading text-xs font-semibold tracking-[0.2em] text-ivory uppercase shadow-[0_8px_18px_rgba(74,14,28,0.3)] transition-colors hover:bg-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:text-sm"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      className="h-4 w-4 text-gold-light"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4.5 10a5.5 5.5 0 101.6-3.9L4 8.2" />
                      <path d="M4 4.5v3.7h3.7" />
                    </svg>
                    <span>{closing.replayLabel}</span>
                  </motion.button>
                </RevealDetail>
              </div>
            </ArchFrame>
          </PaperCard>
        </RevealFrame>
      </motion.div>
    </SectionShell>
  );
}

export default ClosingScreen;
