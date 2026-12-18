import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePerformanceTier } from "../hooks/usePerformanceTier";

const HANGING_BULBS = [
  { x: "7%", y: 26, delay: 0.1, dur: 2.7 },
  { x: "16%", y: 42, delay: 0.9, dur: 3.3 },
  { x: "26%", y: 31, delay: 0.4, dur: 2.5 },
  { x: "37%", y: 46, delay: 1.4, dur: 3.1 },
  { x: "50%", y: 28, delay: 0.2, dur: 2.9 },
  { x: "63%", y: 46, delay: 1.1, dur: 3.4 },
  { x: "74%", y: 31, delay: 0.6, dur: 2.6 },
  { x: "84%", y: 42, delay: 1.5, dur: 3.2 },
  { x: "93%", y: 26, delay: 0.3, dur: 2.8 },
];

const BOKEH_ORBS = [
  { id: "b1", left: "6%", top: "24%", size: 46, delay: 0.0, dur: 9.5, mobile: true },
  { id: "b2", left: "88%", top: "30%", size: 54, delay: 1.8, dur: 11.0, mobile: true },
  { id: "b3", left: "11%", top: "70%", size: 42, delay: 3.2, dur: 10.2, mobile: true },
  { id: "b4", left: "84%", top: "74%", size: 48, delay: 0.9, dur: 12.0, mobile: true },
  { id: "b5", left: "18%", top: "46%", size: 62, delay: 2.4, dur: 13.0, mobile: false },
  { id: "b6", left: "78%", top: "52%", size: 58, delay: 4.1, dur: 11.5, mobile: false },
  { id: "b7", left: "26%", top: "18%", size: 36, delay: 1.2, dur: 8.8, mobile: false },
  { id: "b8", left: "72%", top: "82%", size: 40, delay: 2.9, dur: 10.6, mobile: false },
];

const FALLING_PETALS = [
  { id: "fp1", left: "8%", type: "marigold", delay: 0.5, dur: 13, drift: 26, mobile: true },
  { id: "fp2", left: "89%", type: "rose", delay: 4.2, dur: 15, drift: -24, mobile: true },
  { id: "fp3", left: "16%", type: "blush", delay: 8.5, dur: 14, drift: 20, mobile: true },
  { id: "fp4", left: "82%", type: "marigold", delay: 2.1, dur: 16, drift: -28, mobile: false },
  { id: "fp5", left: "24%", type: "rose", delay: 6.4, dur: 14.5, drift: 18, mobile: false },
  { id: "fp6", left: "74%", type: "blush", delay: 10.2, dur: 15.5, drift: -22, mobile: false },
];

/**
 * Original SVG Mughal Fanoos (Hanging Wedding Lantern)
 */
function CornerLantern({ side = "left", prefersReduced }) {
  const isLeft = side === "left";
  return (
    <motion.div
      aria-hidden="true"
      animate={
        prefersReduced
          ? { rotate: 0 }
          : { rotate: isLeft ? [-2.8, 2.8, -2.8] : [2.8, -2.8, 2.8] }
      }
      transition={
        prefersReduced
          ? { duration: 0 }
          : { duration: isLeft ? 5.8 : 6.4, repeat: Infinity, ease: "easeInOut" }
      }
      style={{
        transformOrigin: "top center",
        top: "max(0px, env(safe-area-inset-top))",
      }}
      className={`pointer-events-none absolute z-10 ${
        isLeft ? "left-1.5 sm:left-5 md:left-8" : "right-1.5 sm:right-5 md:right-8"
      }`}
    >
      <svg
        viewBox="0 0 64 148"
        className="h-24 w-11 opacity-85 sm:h-32 sm:w-14 md:h-36 md:w-16"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`lanternGlow-${side}`} cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#FFF4C8" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#F2A20C" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#F2A20C" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm glowing halo */}
        <motion.circle
          cx="32"
          cy="94"
          r="29"
          fill={`url(#lanternGlow-${side})`}
          animate={
            prefersReduced
              ? { opacity: 0.65 }
              : { opacity: [0.5, 0.85, 0.55], scale: [0.95, 1.06, 0.96] }
          }
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
          }
          style={{ transformOrigin: "32px 94px" }}
        />

        {/* Hanging chain */}
        <line
          x1="32"
          y1="0"
          x2="32"
          y2="46"
          stroke="#C9A24B"
          strokeWidth="1.4"
          strokeDasharray="3 2"
        />
        <circle cx="32" cy="48" r="3" fill="none" stroke="#C9A24B" strokeWidth="1.3" />

        {/* Mughal dome cap */}
        <path
          d="M20,66 C20,56 27,54 32,49 C37,54 44,56 44,66 Z"
          fill="#6B1426"
          stroke="#C9A24B"
          strokeWidth="1.4"
        />
        <line x1="17" y1="66" x2="47" y2="66" stroke="#E8D292" strokeWidth="1.6" />

        {/* Lantern glass body */}
        <path
          d="M20,66 L44,66 L40,114 L24,114 Z"
          fill="#F2A20C"
          fillOpacity="0.22"
          stroke="#C9A24B"
          strokeWidth="1.4"
        />
        {/* Filigree mullions */}
        <path
          d="M32,66 L32,114 M22,82 Q32,74 42,82 M23,98 Q32,90 41,98"
          fill="none"
          stroke="#C9A24B"
          strokeOpacity="0.7"
          strokeWidth="0.9"
        />

        {/* Inner candle flame */}
        <motion.path
          d="M32,83 C35,88 35,95 32,98 C29,95 29,88 32,83 Z"
          fill="#FFF6D6"
          animate={
            prefersReduced
              ? { opacity: 0.9 }
              : { opacity: [0.78, 1, 0.82], scaleY: [0.92, 1.08, 0.95] }
          }
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 1.9, repeat: Infinity, ease: "easeInOut" }
          }
          style={{ transformOrigin: "32px 96px" }}
        />

        {/* Lantern base & finial drop */}
        <path
          d="M22,114 L42,114 L36,124 L28,124 Z"
          fill="#4A0E1C"
          stroke="#C9A24B"
          strokeWidth="1.3"
        />
        <line x1="32" y1="124" x2="32" y2="136" stroke="#C9A24B" strokeWidth="1.2" />
        <circle cx="32" cy="138" r="2.2" fill="#C9A24B" />
      </svg>
    </motion.div>
  );
}

/**
 * Original SVG Flickering South Asian Diya (Oil Lamp) near bottom corners
 */
function CornerDiya({ side = "left", prefersReduced }) {
  const isLeft = side === "left";
  return (
    <div
      aria-hidden="true"
      style={{
        bottom: "max(0.5rem, env(safe-area-inset-bottom))",
      }}
      className={`pointer-events-none absolute z-10 ${
        isLeft ? "left-2 sm:left-6 md:left-10" : "right-2 sm:right-6 md:right-10"
      }`}
    >
      <svg
        viewBox="0 0 80 62"
        className="h-12 w-16 opacity-90 sm:h-14 sm:w-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`diyaGlow-${side}`} cx="50%" cy="42%" r="50%">
            <stop offset="0%" stopColor="#FFF5CE" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#F2A20C" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F2A20C" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm flickering halo */}
        <motion.circle
          cx="40"
          cy="24"
          r="24"
          fill={`url(#diyaGlow-${side})`}
          animate={
            prefersReduced
              ? { opacity: 0.6 }
              : { opacity: [0.45, 0.85, 0.52, 0.78, 0.48], scale: [0.94, 1.08, 0.96, 1.05, 0.94] }
          }
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: isLeft ? 2.1 : 2.5, repeat: Infinity, ease: "easeInOut" }
          }
          style={{ transformOrigin: "40px 24px" }}
        />

        {/* Flickering outer flame */}
        <motion.path
          d="M40,9 C46,18 46,28 40,33 C34,28 34,18 40,9 Z"
          fill="#F2A20C"
          animate={
            prefersReduced
              ? { scaleY: 1 }
              : { scaleY: [0.92, 1.1, 0.95, 1.06, 0.92], rotate: [-2, 2, -1.5, 1.5, -2] }
          }
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: isLeft ? 1.6 : 1.9, repeat: Infinity, ease: "easeInOut" }
          }
          style={{ transformOrigin: "40px 33px" }}
        />
        {/* Bright inner flame core */}
        <path
          d="M40,16 C43,21 43,28 40,31 C37,28 37,21 40,16 Z"
          fill="#FFF8DF"
        />

        {/* Ornate terracotta & gold diya bowl */}
        <path
          d="M16,37 Q40,32 64,37 C61,48 52,53 40,53 C28,53 19,48 16,37 Z"
          fill="#7A241D"
          stroke="#C9A24B"
          strokeWidth="1.4"
        />
        {/* Decorative gold scallop trim on bowl */}
        <path
          d="M22,41 Q31,46 40,41 Q49,46 58,41"
          fill="none"
          stroke="#E8D292"
          strokeOpacity="0.85"
          strokeWidth="1.1"
        />
        {/* Base ring */}
        <ellipse cx="40" cy="54" rx="14" ry="2.5" fill="#4A0E1C" stroke="#C9A24B" strokeWidth="0.9" />
      </svg>
    </div>
  );
}

/**
 * AmbientLightingLayer
 * Shared across all sections:
 * - Hanging fairy-light strings with random soft twinkle
 * - Swaying fanoos lanterns in top corners
 * - Flickering diyas near bottom corners
 * - Slow golden bokeh & a few gentle falling petals (scaled down on small/slow phones)
 * Strictly pointer-events-none and GPU-composited (transform & opacity only).
 */
export function AmbientLightingLayer({
  showTopLights = true,
  showPetals = true,
}) {
  const prefersReduced = useReducedMotion();
  const { isConstrained } = usePerformanceTier();

  const activeBokeh = isConstrained
    ? BOKEH_ORBS.filter((b) => b.mobile)
    : BOKEH_ORBS;

  const activePetals =
    prefersReduced || !showPetals
      ? []
      : isConstrained
        ? FALLING_PETALS.filter((p) => p.mobile)
        : FALLING_PETALS;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      style={{ contain: "layout style paint" }}
    >
      {/* Hanging fairy-light strings along the top with soft random twinkle */}
      {showTopLights && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 overflow-hidden">
          <svg
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            className="h-14 w-full"
          >
            <path
              d="M0,10 Q165,52 335,16 Q500,54 665,16 Q835,52 1000,10"
              fill="none"
              stroke="#C9A24B"
              strokeOpacity="0.42"
              strokeWidth="1.2"
            />
          </svg>
          {HANGING_BULBS.map((bulb, i) => (
            <motion.span
              key={i}
              style={{
                left: bulb.x,
                top: `${bulb.y}px`,
                background:
                  "radial-gradient(circle, #FFF6D6 0%, #F2A20C 42%, transparent 72%)",
              }}
              animate={
                prefersReduced
                  ? { opacity: 0.7 }
                  : { opacity: [0.35, 0.98, 0.42], scale: [0.88, 1.16, 0.9] }
              }
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : {
                      duration: bulb.dur,
                      delay: bulb.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
              className="absolute -ml-2 -mt-2 h-4 w-4 rounded-full"
            />
          ))}
        </div>
      )}

      {/* Swaying lanterns in the top corners */}
      <CornerLantern side="left" prefersReduced={prefersReduced} />
      <CornerLantern side="right" prefersReduced={prefersReduced} />

      {/* Flickering diyas near the bottom corners */}
      <CornerDiya side="left" prefersReduced={prefersReduced} />
      <CornerDiya side="right" prefersReduced={prefersReduced} />

      {/* Slow golden bokeh orbs (radial-gradient only, no expensive blur filter) */}
      {activeBokeh.map((orb) => (
        <motion.span
          key={orb.id}
          style={{
            left: orb.left,
            top: orb.top,
            width: orb.size,
            height: orb.size,
            background:
              "radial-gradient(circle, rgba(242,162,12,0.26) 0%, rgba(201,162,75,0.12) 45%, transparent 72%)",
          }}
          animate={
            prefersReduced
              ? { opacity: 0.45 }
              : {
                  opacity: [0.22, 0.65, 0.25],
                  y: [0, -18, 0],
                  scale: [0.95, 1.08, 0.95],
                }
          }
          transition={
            prefersReduced
              ? { duration: 0 }
              : {
                  duration: orb.dur,
                  delay: orb.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="absolute rounded-full"
        />
      ))}

      {/* Gentle falling marigold & rose petals along the outer margins */}
      {activePetals.map((petal) => (
        <motion.div
          key={petal.id}
          style={{ left: petal.left, top: "-28px" }}
          initial={{ y: 0, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ["0vh", "105vh"],
            x: [0, petal.drift, -petal.drift * 0.6, petal.drift * 0.4],
            rotate: [0, 180, 360],
            opacity: [0, 0.72, 0.68, 0],
          }}
          transition={{
            duration: petal.dur,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute"
        >
          {petal.type === "marigold" ? (
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path
                d="M12 2 C15 2 18 5 17 9 C20 11 19 16 15 17 C14 21 10 21 9 17 C5 16 4 11 7 9 C6 5 9 2 12 2 Z"
                fill="#F2A20C"
                opacity="0.85"
              />
            </svg>
          ) : petal.type === "rose" ? (
            <svg width="16" height="15" viewBox="0 0 24 22">
              <path
                d="M12 20 C5 18 2 11 5 5 C8 1 13 2 15 4 C18 2 22 6 20 12 C19 17 15 19 12 20 Z"
                fill="#9E223A"
                opacity="0.82"
              />
            </svg>
          ) : (
            <svg width="15" height="14" viewBox="0 0 22 20">
              <path
                d="M11 18 C4 16 2 10 5 5 C8 1 14 1 17 5 C20 10 17 16 11 18 Z"
                fill="#E9C4BC"
                opacity="0.78"
              />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export default AmbientLightingLayer;
