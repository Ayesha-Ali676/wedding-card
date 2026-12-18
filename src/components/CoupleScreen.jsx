import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import weddingConfig from "../config";
import { SectionShell } from "./SectionShell";
import { PaperCard } from "./PaperCard";
import { RevealFrame, RevealDetail } from "./SectionReveal";

const VIEWPORT_ONCE = { once: true, amount: 0.2 };

/**
 * Original SVG Floral Mughal Arch
 * Scalloped Mughal ogee arch adorned with South Asian botanical vines,
 * blooming rose/marigold buds, emerald/sage leaves, and paisley spandrels.
 */
function FloralMughalArch({ children }) {
  return (
    <div className="relative w-full">
      {/* Top Floral Mughal Ogee Arch SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 112"
        className="block w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top golden lotus crown finial */}
        <g stroke="#C9A24B" fill="none" strokeWidth="1.4" strokeLinecap="round">
          <path d="M180 6 L180 20" />
          <circle cx="180" cy="6" r="2.4" fill="#C9A24B" />
          <path d="M172 18 Q180 11 188 18" />
          <path d="M175 22 Q180 16 185 22" fill="#C9A24B" fillOpacity="0.25" />
        </g>

        {/* Outer scalloped Mughal ogee arch */}
        <path
          d="M12,110 L12,86 C12,72 26,72 33,62 C40,52 50,56 61,47 C72,38 84,44 98,35 C112,26 128,33 145,27 C162,21 171,24 180,19 C189,24 198,21 215,27 C232,33 248,26 262,35 C276,44 288,38 299,47 C310,56 320,52 327,62 C334,72 348,72 348,86 L348,110"
          fill="none"
          stroke="#C9A24B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Inner delicate gold double-arch */}
        <path
          d="M21,110 L21,88 C21,76 33,76 39,67 C46,59 55,62 65,54 C75,46 87,51 100,43 C113,35 128,40 145,35 C161,30 171,32 180,28 C189,32 199,30 215,35 C232,40 247,35 260,43 C273,51 285,46 295,54 C305,62 314,59 321,67 C327,76 339,76 339,88 L339,110"
          fill="none"
          stroke="#C9A24B"
          strokeOpacity="0.55"
          strokeWidth="1"
        />

        {/* Left floral vine & paisley spandrel */}
        <g>
          <path
            d="M14,22 Q46,18 76,34"
            fill="none"
            stroke="#7C8560"
            strokeWidth="1.2"
          />
          <path
            d="M14,22 Q24,48 36,60"
            fill="none"
            stroke="#7C8560"
            strokeWidth="1.1"
          />
          {/* Sage & emerald leaves */}
          <path d="M32,23 C36,16 44,16 46,22 C40,26 35,26 32,23 Z" fill="#7C8560" opacity="0.85" />
          <path d="M54,28 C58,21 66,22 67,29 C61,32 56,31 54,28 Z" fill="#0F5B45" opacity="0.8" />
          <path d="M22,40 C15,43 15,51 22,53 C25,47 25,43 22,40 Z" fill="#7C8560" opacity="0.82" />
          {/* Blush rose & marigold buds */}
          <circle cx="24" cy="24" r="6" fill="#E9C4BC" stroke="#6B1426" strokeWidth="0.8" />
          <circle cx="24" cy="24" r="2.6" fill="#6B1426" opacity="0.7" />
          <circle cx="48" cy="30" r="4.2" fill="#F2A20C" opacity="0.85" />
          <circle cx="48" cy="30" r="1.8" fill="#C96A06" />
          <circle cx="28" cy="50" r="3.8" fill="#E9C4BC" stroke="#C9A24B" strokeWidth="0.7" />
        </g>

        {/* Right mirrored floral vine & paisley spandrel */}
        <g>
          <path
            d="M346,22 Q314,18 284,34"
            fill="none"
            stroke="#7C8560"
            strokeWidth="1.2"
          />
          <path
            d="M346,22 Q336,48 324,60"
            fill="none"
            stroke="#7C8560"
            strokeWidth="1.1"
          />
          <path d="M328,23 C324,16 316,16 314,22 C320,26 325,26 328,23 Z" fill="#7C8560" opacity="0.85" />
          <path d="M306,28 C302,21 294,22 293,29 C299,32 304,31 306,28 Z" fill="#0F5B45" opacity="0.8" />
          <path d="M338,40 C345,43 345,51 338,53 C335,47 335,43 338,40 Z" fill="#7C8560" opacity="0.82" />
          <circle cx="336" cy="24" r="6" fill="#E9C4BC" stroke="#6B1426" strokeWidth="0.8" />
          <circle cx="336" cy="24" r="2.6" fill="#6B1426" opacity="0.7" />
          <circle cx="312" cy="30" r="4.2" fill="#F2A20C" opacity="0.85" />
          <circle cx="312" cy="30" r="1.8" fill="#C96A06" />
          <circle cx="332" cy="50" r="3.8" fill="#E9C4BC" stroke="#C9A24B" strokeWidth="0.7" />
        </g>

        {/* Center apex floral pendant */}
        <g transform="translate(180, 44)">
          <circle cx="0" cy="0" r="5" fill="#E9C4BC" stroke="#C9A24B" strokeWidth="0.9" />
          <circle cx="0" cy="0" r="2" fill="#6B1426" />
          <path d="M-12,2 Q-6,-4 -5,0 Q-6,4 -12,2 Z" fill="#7C8560" />
          <path d="M12,2 Q6,-4 5,0 Q6,4 12,2 Z" fill="#7C8560" />
        </g>
      </svg>

      {/* Framed content body */}
      <div className="relative mx-[12px] border-x border-b border-gold px-4 pb-8 pt-2 sm:px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[7px] bottom-[7px] top-0 border-x border-b border-gold/45"
        />

        {/* Bottom corner mini floral flourishes */}
        <svg
          aria-hidden="true"
          viewBox="0 0 40 40"
          className="pointer-events-none absolute bottom-1.5 left-1.5 h-7 w-7 opacity-80"
        >
          <path d="M6,34 Q14,22 28,28" fill="none" stroke="#7C8560" strokeWidth="1.2" />
          <circle cx="10" cy="30" r="4" fill="#E9C4BC" stroke="#6B1426" strokeWidth="0.7" />
          <circle cx="19" cy="26" r="2.6" fill="#F2A20C" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 40 40"
          className="pointer-events-none absolute bottom-1.5 right-1.5 h-7 w-7 -scale-x-100 opacity-80"
        >
          <path d="M6,34 Q14,22 28,28" fill="none" stroke="#7C8560" strokeWidth="1.2" />
          <circle cx="10" cy="30" r="4" fill="#E9C4BC" stroke="#6B1426" strokeWidth="0.7" />
          <circle cx="19" cy="26" r="2.6" fill="#F2A20C" />
        </svg>

        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}

/**
 * HandwritingName
 * Reveals a calligraphic name left-to-right like ink flowing across parchment,
 * paired with a subtle golden shimmer along the stroke edge.
 */
function HandwritingName({ text, delay = 0.38 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <h2 className="font-script text-[2.45rem] leading-[1.22] text-maroon sm:text-[3rem]">
        {text}
      </h2>
    );
  }

  return (
    <div className="relative inline-block max-w-full overflow-hidden py-1">
      <motion.h2
        initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.4 }}
        whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{
          duration: 1.35,
          delay,
          ease: [0.35, 0.08, 0.25, 1],
        }}
        className="font-script text-[2.45rem] leading-[1.22] text-maroon sm:text-[3rem]"
      >
        {text}
      </motion.h2>
    </div>
  );
}

/**
 * CoupleScreen (Screen 2 after Envelope)
 * Formal full-screen reveal of Mohammad Aftab Iftikhar (Son of Mr. Iftikhar)
 * and Saba Shakeel (Daughter of Mr. Shakeel) inside a Floral Mughal Arch
 * with handwriting reveal and a soft gold light sweep.
 */
export function CoupleScreen({ nextId, nextLabel }) {
  const prefersReduced = useReducedMotion();
  const { couple, meta } = weddingConfig;

  return (
    <SectionShell
      id="couple-screen"
      nextId={nextId}
      nextLabel={nextLabel}
      showGarland
    >
      {/* Stage 2: Frame (PaperCard + Floral Mughal Arch + Soft Gold Light Sweep) */}
      <RevealFrame className="relative w-full">
        <PaperCard className="overflow-hidden">
          <div className="relative overflow-hidden">
            {/* Soft diagonal gold light sweep across the floral arch card */}
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                initial={{ x: "-130%", opacity: 0 }}
                whileInView={{ x: "150%", opacity: [0, 0.75, 0.75, 0] }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 2.1,
                  delay: 1.45,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="pointer-events-none absolute inset-y-0 -left-1/4 z-20 w-1/2 -skew-x-12"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(232,210,146,0.12) 25%, rgba(255,244,210,0.52) 50%, rgba(201,162,75,0.14) 75%, transparent 100%)",
                }}
              />
            )}

            <FloralMughalArch>
              <div className="flex flex-col items-center px-1 py-4 text-center sm:py-6">
                {/* Groom: Handwriting reveal + Son of Mr. Iftikhar */}
                <div className="flex flex-col items-center">
                  <HandwritingName text={couple.groom.fullName} delay={0.35} />
                  <RevealDetail step={1}>
                    <p className="mt-1 font-heading text-sm font-semibold tracking-[0.14em] text-burgundy/80 uppercase sm:text-base">
                      {couple.groom.relationLine}{" "}
                      <span className="text-burgundy">{couple.groom.parentName}</span>
                    </p>
                  </RevealDetail>
                </div>

                {/* Ornamental gold ampersand divider */}
                <RevealDetail step={2} className="my-5 flex w-44 items-center justify-center gap-3">
                  <span className="h-[1px] flex-1 bg-gold/65" />
                  <span className="font-script text-4xl leading-none text-gold">
                    &amp;
                  </span>
                  <span className="h-[1px] flex-1 bg-gold/65" />
                </RevealDetail>

                {/* Bride: Handwriting reveal + Daughter of Mr. Shakeel */}
                <div className="flex flex-col items-center">
                  <HandwritingName text={couple.bride.fullName} delay={0.95} />
                  <RevealDetail step={3}>
                    <p className="mt-1 font-heading text-sm font-semibold tracking-[0.14em] text-burgundy/80 uppercase sm:text-base">
                      {couple.bride.relationLine}{" "}
                      <span className="text-burgundy">{couple.bride.parentName}</span>
                    </p>
                  </RevealDetail>
                </div>

                {/* Wedding weekend date ribbon */}
                <RevealDetail step={4}>
                  <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/55 bg-ivory-deep/60 px-4 py-1.5">
                    <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                    <span className="font-heading text-xs font-semibold tracking-[0.22em] text-burgundy uppercase">
                      {meta.weddingWeekendLabel}
                    </span>
                    <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                  </div>
                </RevealDetail>
              </div>
            </FloralMughalArch>
          </div>
        </PaperCard>
      </RevealFrame>
    </SectionShell>
  );
}

export default CoupleScreen;
