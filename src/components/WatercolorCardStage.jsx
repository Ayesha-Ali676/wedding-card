import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import weddingConfig from "../config";

const EASE_SOFT = [0.22, 1, 0.36, 1];

/**
 * Original SVG Watercolor Floral Corner Cluster (Blush roses, burgundy bud, ivory blooms & sage leaves)
 */
function FloralCorner({ position = "top-right", prefersReduced }) {
  const isTopRight = position === "top-right";

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 150 150"
      initial={
        prefersReduced
          ? { opacity: 0.92, scale: 1 }
          : { opacity: 0, scale: 0.9 }
      }
      animate={{ opacity: 0.94, scale: 1 }}
      transition={{
        duration: prefersReduced ? 0 : 0.65,
        delay: prefersReduced ? 0 : 0.22,
        ease: EASE_SOFT,
      }}
      className={`pointer-events-none absolute z-20 h-24 w-24 sm:h-28 sm:w-28 ${
        isTopRight
          ? "-right-2 -top-2"
          : "-bottom-2 -left-2 rotate-180"
      }`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Sage & eucalyptus leaves */}
      <g opacity="0.88">
        <path
          d="M142,26 C116,18 92,16 74,28 C94,38 118,38 142,26 Z"
          fill="#7C8560"
        />
        <path
          d="M124,10 C110,32 108,58 122,78 C134,58 136,32 124,10 Z"
          fill="#8E9872"
        />
        <path
          d="M138,54 C118,64 106,86 112,110 C128,94 138,76 138,54 Z"
          fill="#7C8560"
          opacity="0.82"
        />
        <path
          d="M92,16 C74,10 56,14 44,24 C60,29 78,26 92,16 Z"
          fill="#9DA782"
          opacity="0.78"
        />
      </g>

      {/* Large soft watercolor blush rose */}
      <g transform="translate(116, 36)">
        <circle cx="0" cy="0" r="24" fill="#F2CFC8" opacity="0.95" />
        <circle cx="-3" cy="-2" r="18" fill="#E9B8AF" opacity="0.85" />
        <circle cx="2" cy="1" r="12" fill="#F8DFDA" opacity="0.9" />
        <path
          d="M-8,-4 C-4,-11 6,-10 9,-3 C11,4 4,10 -3,8 C-9,6 -10,-1 -5,-5 C-1,-8 4,-6 5,-1"
          fill="none"
          stroke="#C88B83"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>

      {/* Secondary blush rose */}
      <g transform="translate(84, 24)">
        <circle cx="0" cy="0" r="15" fill="#F4D7D1" opacity="0.92" />
        <circle cx="1" cy="1" r="9.5" fill="#E9B8AF" opacity="0.82" />
        <path
          d="M-5,-2 C-2,-7 4,-6 6,-1 C7,3 2,6 -2,5"
          fill="none"
          stroke="#C88B83"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </g>

      {/* Deep burgundy accent rosebud */}
      <g transform="translate(103, 55)">
        <circle cx="0" cy="0" r="11" fill="#6B1426" opacity="0.9" />
        <circle cx="-1" cy="-1" r="6.5" fill="#8D2239" opacity="0.85" />
        <path
          d="M-4,-1 C-1,-5 4,-4 4,1 C4,4 -1,5 -3,2"
          fill="none"
          stroke="#E9C4BC"
          strokeOpacity="0.65"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </g>

      {/* Delicate ivory baby's-breath / jasmine blossoms */}
      <g fill="#FFFDF8" stroke="#DFC896" strokeWidth="0.7">
        <circle cx="128" cy="68" r="5" />
        <circle cx="120" cy="77" r="4.2" />
        <circle cx="132" cy="79" r="3.6" />
        <circle cx="70" cy="36" r="3.8" />
      </g>
    </motion.svg>
  );
}

/**
 * WatercolorCardStage
 * Full-screen (100dvh) container for a single screen in the cinematic cross-fade deck.
 * - Full-screen optional watercolor/event background image with soft readability overlay
 * - Centered cream/blush watercolor card with thin double borders & rose-leaf floral corners
 * - Back & Next controls with double-tap lock during transitions
 * - Fits small 360px phones without clipping (internal card-scroll fallback if needed)
 */
export function WatercolorCardStage({
  bgImage,
  overlayStyle = "cream", // cream | warm | blush | twilight
  showFlorals = true,
  onBack,
  onNext,
  backLabel = weddingConfig.ui.backButtonLabel,
  nextLabel = weddingConfig.ui.nextButtonLabel,
  isTransitioning = false,
  stepIndex,
  totalSteps,
  children,
}) {
  const prefersReduced = useReducedMotion();

  const overlayGradients = {
    cream:
      "linear-gradient(180deg, rgba(250,244,236,0.62) 0%, rgba(250,244,236,0.78) 50%, rgba(246,230,224,0.72) 100%)",
    warm:
      "linear-gradient(180deg, rgba(250,244,236,0.52) 0%, rgba(250,244,236,0.72) 50%, rgba(246,236,222,0.68) 100%)",
    blush:
      "linear-gradient(180deg, rgba(74,14,28,0.34) 0%, rgba(250,244,236,0.72) 48%, rgba(74,14,28,0.36) 100%)",
    twilight:
      "linear-gradient(180deg, rgba(46,28,54,0.18) 0%, rgba(250,244,236,0.44) 50%, rgba(246,236,230,0.42) 100%)",
  };

  return (
    <div className="safe-stage-pad relative flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden">
      {/* Stage 1: Full-screen background image (or soft burgundy/cream toile base) */}
      {bgImage ? (
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReduced ? 0 : 0.6, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src={bgImage}
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{ background: overlayGradients[overlayStyle] || overlayGradients.cream }}
          />
        </motion.div>
      ) : null}

      {/* Centered Watercolor Invitation Card Column */}
      <div className="relative z-20 flex max-h-full w-full max-w-[430px] flex-col items-center sm:max-w-[470px] md:max-w-[510px]">
        {/* Watercolor Card with Soft Zoom-Bloom, Thin Double Borders & Floral Corners */}
        <motion.div
          initial={
            prefersReduced
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 12, scale: 0.94 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: prefersReduced ? 0 : 0.65,
            delay: prefersReduced ? 0 : 0.1,
            ease: EASE_SOFT,
          }}
          className="watercolor-surface relative flex max-h-[calc(100dvh-5.2rem)] w-full flex-col overflow-hidden rounded-xs border border-gold/55 shadow-[0_22px_52px_rgba(44,10,20,0.32)]"
        >
          {/* Thin Double Border Inner Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[7px] z-10 border border-[#D8B49B]/75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[11px] z-10 border border-gold/35"
          />

          {/* Watercolor Floral Corners (Roses & Sage Leaves) */}
          {showFlorals && (
            <>
              <FloralCorner position="top-right" prefersReduced={prefersReduced} />
              <FloralCorner position="bottom-left" prefersReduced={prefersReduced} />
            </>
          )}

          {/* Scroll-safe card interior so tiny phones never clip */}
          <div className="card-scroll relative z-15 flex flex-1 flex-col items-center overflow-y-auto px-5 py-6 text-center sm:px-7 sm:py-7">
            {children}
          </div>
        </motion.div>

        {/* Bottom Navigation Bar: Back • Progress Dots • Next */}
        {(onBack || onNext) && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0 : 0.45,
              delay: prefersReduced ? 0 : 0.62,
              ease: EASE_SOFT,
            }}
            className="mt-3 flex w-full items-center justify-between gap-3 px-1"
          >
            {/* Back button */}
            {onBack ? (
              <motion.button
                type="button"
                disabled={isTransitioning}
                onClick={onBack}
                whileHover={isTransitioning ? undefined : { y: -1 }}
                whileTap={isTransitioning ? undefined : { scale: 0.96 }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold/75 bg-cream/90 px-4 py-2 font-heading text-xs font-bold tracking-[0.18em] text-burgundy uppercase shadow-md backdrop-blur-xs transition-colors hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-55 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 text-maroon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10 3.5 L5.5 8 L10 12.5" />
                </svg>
                <span>{backLabel}</span>
              </motion.button>
            ) : (
              <div className="w-[82px]" aria-hidden="true" />
            )}

            {/* Progress dots */}
            {typeof stepIndex === "number" && typeof totalSteps === "number" && (
              <div
                aria-label={`Screen ${stepIndex + 1} of ${totalSteps}`}
                className="flex items-center gap-1.5"
              >
                {Array.from({ length: totalSteps }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === stepIndex
                        ? "w-5 bg-gold shadow-[0_0_8px_rgba(201,162,75,0.8)]"
                        : "w-1.5 bg-cream/65"
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Next button */}
            {onNext ? (
              <motion.button
                type="button"
                disabled={isTransitioning}
                onClick={onNext}
                whileHover={isTransitioning ? undefined : { y: -1 }}
                whileTap={isTransitioning ? undefined : { scale: 0.96 }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold bg-maroon px-5 py-2 font-heading text-xs font-bold tracking-[0.18em] text-ivory uppercase shadow-md transition-colors hover:bg-burgundy disabled:cursor-not-allowed disabled:opacity-55 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span>{nextLabel}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 text-gold-light"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 3.5 L10.5 8 L6 12.5" />
                </svg>
              </motion.button>
            ) : (
              <div className="w-[82px]" aria-hidden="true" />
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default WatercolorCardStage;
