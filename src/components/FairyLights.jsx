import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const BULBS = [
  { cx: 28, cy: 20, delay: 0.0, size: 3.1 },
  { cx: 72, cy: 35, delay: 0.6, size: 3.4 },
  { cx: 118, cy: 40, delay: 1.1, size: 3.0 },
  { cx: 164, cy: 32, delay: 0.3, size: 3.5 },
  { cx: 208, cy: 18, delay: 1.4, size: 3.1 },
  { cx: 256, cy: 33, delay: 0.8, size: 3.4 },
  { cx: 304, cy: 41, delay: 0.2, size: 3.0 },
  { cx: 352, cy: 34, delay: 1.2, size: 3.5 },
  { cx: 396, cy: 19, delay: 0.5, size: 3.1 },
  { cx: 444, cy: 34, delay: 1.0, size: 3.4 },
  { cx: 492, cy: 40, delay: 0.4, size: 3.1 },
  { cx: 538, cy: 31, delay: 1.5, size: 3.3 },
  { cx: 576, cy: 18, delay: 0.7, size: 3.0 },
];

/**
 * FairyLights
 * Twinkling warm golden wedding fairy-light swag draped along the top edge.
 * Animates only opacity and scale (GPU-composited) and respects prefers-reduced-motion.
 */
export function FairyLights({ className = "" }) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 z-20 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 600 64"
        preserveAspectRatio="xMidYMin slice"
        className="block h-14 w-full sm:h-16"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Delicate draped gold wire swags */}
        <path
          d="M-10,8 Q105,58 208,18 Q304,58 396,19 Q492,58 610,8"
          fill="none"
          stroke="#C9A24B"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <path
          d="M-10,14 Q110,46 215,12 Q310,48 405,12 Q500,46 610,14"
          fill="none"
          stroke="#C9A24B"
          strokeOpacity="0.25"
          strokeWidth="0.8"
        />

        {/* Twinkling warm golden bulbs */}
        {BULBS.map((bulb, idx) => (
          <g key={idx}>
            {/* Tiny hanging stem */}
            <line
              x1={bulb.cx}
              y1={bulb.cy - 6}
              x2={bulb.cx}
              y2={bulb.cy}
              stroke="#C9A24B"
              strokeOpacity="0.7"
              strokeWidth="0.9"
            />
            {/* Ambient warm halo */}
            <motion.circle
              cx={bulb.cx}
              cy={bulb.cy + 2}
              r={bulb.size * 3.8}
              fill="#F2A20C"
              initial={{ opacity: 0.2 }}
              animate={
                prefersReduced
                  ? { opacity: 0.25 }
                  : { opacity: [0.14, 0.42, 0.16], scale: [0.92, 1.12, 0.94] }
              }
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : {
                      duration: 2.8 + (idx % 3) * 0.6,
                      delay: bulb.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
              style={{ transformOrigin: `${bulb.cx}px ${bulb.cy + 2}px` }}
            />
            {/* Warm ivory-gold filament core */}
            <motion.circle
              cx={bulb.cx}
              cy={bulb.cy + 2}
              r={bulb.size}
              fill="#FFF4D4"
              initial={{ opacity: 0.85 }}
              animate={
                prefersReduced
                  ? { opacity: 0.9 }
                  : { opacity: [0.65, 1, 0.7] }
              }
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : {
                      duration: 2.4 + (idx % 4) * 0.45,
                      delay: bulb.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export default FairyLights;
