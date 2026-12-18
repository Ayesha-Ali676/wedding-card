import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import weddingConfig from "../config";
import { SectionShell } from "./SectionShell";
import { PaperCard } from "./PaperCard";
import { ArchFrame } from "./ArchFrame";
import { RevealFrame, RevealTitle, RevealDetail } from "./SectionReveal";

/**
 * BismillahScreen (Screen 1 after Envelope)
 * Calm, reverent full-screen reveal:
 * - Large centered Arabic Bismillah (Amiri) fading in with a soft golden glow
 * - English translation directly below
 * - Family blessing invitation line
 * - "Next" button leading to Screen 2 (Couple & Parents)
 */
export function BismillahScreen({ nextId = "couple-screen", nextLabel }) {
  const prefersReduced = useReducedMotion();
  const { bismillah, ui } = weddingConfig;

  return (
    <SectionShell
      id="bismillah-screen"
      nextId={nextId}
      nextLabel={nextLabel ?? ui.nextButtonLabel}
      showGarland={false}
    >
      {/* Stage 2: Frame (PaperCard + Mughal ArchFrame) */}
      <RevealFrame className="w-full">
        <PaperCard>
          <ArchFrame>
            <div className="relative flex flex-col items-center px-1 py-7 text-center sm:py-10">
              {/* Stage 3: Large centered Arabic Bismillah with soft golden glow */}
              <RevealTitle className="relative flex w-full flex-col items-center">
                {/* Soft golden glow behind the Arabic calligraphy */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={
                    prefersReduced
                      ? { opacity: 0.65, scale: 1 }
                      : {
                          opacity: [0.42, 0.78, 0.48],
                          scale: [0.96, 1.05, 0.96],
                        }
                  }
                  transition={
                    prefersReduced
                      ? { duration: 0.3 }
                      : {
                          duration: 4.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                  }
                  className="pointer-events-none absolute -inset-x-4 -inset-y-5 rounded-full"
                  style={{
                    background:
                      "radial-gradient(ellipse 68% 58% at 50% 50%, rgba(242,162,12,0.28) 0%, rgba(201,162,75,0.16) 45%, transparent 74%)",
                  }}
                />

                <p
                  dir="rtl"
                  lang="ar"
                  className="relative z-10 font-arabic text-[2.1rem] leading-[1.9] text-burgundy sm:text-[2.65rem]"
                  style={{
                    textShadow: "0 0 22px rgba(201, 162, 75, 0.45)",
                  }}
                >
                  {bismillah.arabic}
                </p>
              </RevealTitle>

              {/* Stage 4a: English translation directly below */}
              <RevealDetail step={0}>
                <p className="mt-4 max-w-[30ch] font-heading text-lg font-medium italic leading-snug text-maroon sm:text-[1.3rem]">
                  {bismillah.translation}
                </p>
              </RevealDetail>

              {/* Stage 4b: Calm gold filigree divider */}
              <RevealDetail step={1} className="w-full">
                <div
                  aria-hidden="true"
                  className="mx-auto my-6 flex w-40 items-center justify-center gap-2.5"
                >
                  <span className="h-[1px] flex-1 bg-gold/65" />
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    className="text-gold"
                    fill="currentColor"
                  >
                    <path d="M7 0 L8.8 5.2 L14 7 L8.8 8.8 L7 14 L5.2 8.8 L0 7 L5.2 5.2 Z" />
                  </svg>
                  <span className="h-[1px] flex-1 bg-gold/65" />
                </div>
              </RevealDetail>

              {/* Stage 4c: Blessing & invitation lead-in line */}
              <RevealDetail step={2}>
                <p className="max-w-[32ch] font-body text-sm leading-relaxed text-burgundy/90 sm:text-base">
                  {bismillah.blessing}
                </p>
              </RevealDetail>
            </div>
          </ArchFrame>
        </PaperCard>
      </RevealFrame>
    </SectionShell>
  );
}

export default BismillahScreen;
