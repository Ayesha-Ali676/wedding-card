import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const SPARKS = [
  { id: "s1", x: -78, y: -62, scale: 1.0, delay: 0.02 },
  { id: "s2", x: 84, y: -56, scale: 1.15, delay: 0.04 },
  { id: "s3", x: -102, y: 12, scale: 0.85, delay: 0.05 },
  { id: "s4", x: 98, y: 18, scale: 0.95, delay: 0.03 },
  { id: "s5", x: -46, y: -96, scale: 1.05, delay: 0.06 },
  { id: "s6", x: 52, y: -90, scale: 0.9, delay: 0.01 },
  { id: "s7", x: -64, y: 68, scale: 0.8, delay: 0.07 },
  { id: "s8", x: 68, y: 64, scale: 0.95, delay: 0.04 },
  { id: "s9", x: 0, y: -110, scale: 1.1, delay: 0.02 },
  { id: "s10", x: -24, y: 82, scale: 0.75, delay: 0.08 },
  { id: "s11", x: 28, y: 86, scale: 0.85, delay: 0.05 },
  { id: "s12", x: -90, y: -22, scale: 0.7, delay: 0.06 },
];

const PETALS = [
  // Marigold (#F2A20C / #E38B08) & Rose (#6B1426 / #9D213B / #E9C4BC)
  { id: "p1", type: "marigold", x: -130, y: -190, rot: -145, scale: 1.05, delay: 0.0 },
  { id: "p2", type: "rose", x: 138, y: -175, rot: 160, scale: 1.1, delay: 0.04 },
  { id: "p3", type: "marigold", x: -165, y: -65, rot: -210, scale: 0.92, delay: 0.08 },
  { id: "p4", type: "blush", x: 168, y: -55, rot: 195, scale: 0.95, delay: 0.06 },
  { id: "p5", type: "rose", x: -95, y: -240, rot: 120, scale: 1.0, delay: 0.1 },
  { id: "p6", type: "marigold", x: 88, y: -235, rot: -135, scale: 1.12, delay: 0.02 },
  { id: "p7", type: "blush", x: -148, y: 78, rot: -95, scale: 0.88, delay: 0.12 },
  { id: "p8", type: "marigold", x: 145, y: 88, rot: 115, scale: 0.96, delay: 0.09 },
  { id: "p9", type: "rose", x: -45, y: -260, rot: -180, scale: 0.85, delay: 0.14 },
  { id: "p10", type: "marigold", x: 42, y: -255, rot: 175, scale: 0.9, delay: 0.07 },
  { id: "p11", type: "blush", x: -115, y: -125, rot: 140, scale: 0.82, delay: 0.05 },
  { id: "p12", type: "rose", x: 118, y: -118, rot: -155, scale: 0.94, delay: 0.11 },
  { id: "p13", type: "marigold", x: -72, y: 120, rot: 85, scale: 0.9, delay: 0.15 },
  { id: "p14", type: "rose", x: 76, y: 115, rot: -105, scale: 0.88, delay: 0.13 },
  { id: "p15", type: "marigold", x: 4, y: -215, rot: 210, scale: 1.02, delay: 0.03 },
  { id: "p16", type: "blush", x: -18, y: -160, rot: -120, scale: 0.85, delay: 0.1 },
];

/**
 * GoldSparks
 * Subtle burst of antique gold sparks when the wax seal cracks.
 */
export function GoldSparks({ active }) {
  const prefersReduced = useReducedMotion();
  if (!active || prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center overflow-visible"
    >
      {SPARKS.map((spark) => (
        <motion.span
          key={spark.id}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.2 }}
          animate={{
            opacity: [0, 1, 0.9, 0],
            x: spark.x,
            y: spark.y,
            scale: [0.3, spark.scale * 1.2, 0.2],
          }}
          transition={{
            duration: 0.65,
            delay: spark.delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute"
        >
          <svg width="14" height="14" viewBox="0 0 14 14">
            <path
              d="M7 0 L8.4 5.6 L14 7 L8.4 8.4 L7 14 L5.6 8.4 L0 7 L5.6 5.6 Z"
              fill="#F5DA8B"
            />
          </svg>
        </motion.span>
      ))}
    </div>
  );
}

/**
 * PetalBurst
 * Original SVG marigold and rose petals bursting outward as the card rises.
 */
export function PetalBurst({ active }) {
  const prefersReduced = useReducedMotion();
  if (!active || prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center overflow-hidden"
    >
      {PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ opacity: 0, x: 0, y: 12, scale: 0.35, rotate: 0 }}
          animate={{
            opacity: [0, 1, 0.95, 0],
            x: [0, petal.x * 0.75, petal.x],
            y: [12, petal.y * 0.82, petal.y + 42],
            scale: [0.35, petal.scale, petal.scale * 0.92],
            rotate: petal.rot,
          }}
          transition={{
            duration: 1.35,
            delay: petal.delay,
            ease: [0.18, 0.88, 0.32, 1],
          }}
          className="absolute"
        >
          {petal.type === "marigold" ? (
            /* Scalloped marigold (genda phool) petal */
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path
                d="M12 2 C15 2 18 5 17 9 C20 11 19 16 15 17 C14 21 10 21 9 17 C5 16 4 11 7 9 C6 5 9 2 12 2 Z"
                fill="#F2A20C"
              />
              <path
                d="M12 5 C14 6 15 9 13 13 C11 15 9 13 10 9 C10 7 11 5 12 5 Z"
                fill="#FFD063"
                opacity="0.7"
              />
            </svg>
          ) : petal.type === "rose" ? (
            /* Deep rose petal */
            <svg width="24" height="22" viewBox="0 0 24 22">
              <path
                d="M12 20 C5 18 2 11 5 5 C8 1 13 2 15 4 C18 2 22 6 20 12 C19 17 15 19 12 20 Z"
                fill="#8B1B33"
              />
              <path
                d="M11 17 C7 14 6 9 9 6 C11 5 13 6 14 9 C14 13 13 16 11 17 Z"
                fill="#C4415A"
                opacity="0.5"
              />
            </svg>
          ) : (
            /* Soft blush rose petal */
            <svg width="22" height="20" viewBox="0 0 22 20">
              <path
                d="M11 18 C4 16 2 10 5 5 C8 1 14 1 17 5 C20 10 17 16 11 18 Z"
                fill="#E9C4BC"
              />
              <path
                d="M11 15 C7 13 6 8 9 5 C11 4 13 5 14 8 C14 11 13 14 11 15 Z"
                fill="#FAF0EA"
                opacity="0.6"
              />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export default PetalBurst;
