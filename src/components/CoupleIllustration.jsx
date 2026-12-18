import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * CoupleIllustration
 * Displays an illustrated couple inside a soft circular watercolor wash.
 * - Uses object-contain (or object-top for scenic portraits) so faces are NEVER stretched or cropped.
 * - Gentle floating loop (transform only) after staggered entrance; static under prefers-reduced-motion.
 */
export function CoupleIllustration({
  src,
  alt,
  washColor = "rgba(233, 196, 188, 0.42)",
  variant = "cutout", // "cutout" (blends white bg seamlessly) | "portrait" (circular arched vignette)
  sizeClass = "h-40 w-40 sm:h-48 sm:w-48",
  delay = 0.36,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.92, y: 12 }
      }
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: prefersReduced ? 0 : 0.65,
        delay: prefersReduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative mx-auto my-2 flex items-center justify-center"
    >
      {/* Soft circular watercolor wash behind the couple */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full ${sizeClass}`}
        style={{
          background: `radial-gradient(circle, ${washColor} 0%, rgba(250,244,236,0.28) 62%, transparent 76%)`,
          transform: "scale(1.16)",
        }}
      />

      {/* Gentle floating couple container */}
      <motion.div
        animate={
          prefersReduced
            ? { y: 0 }
            : { y: [0, -5, 0] }
        }
        transition={
          prefersReduced
            ? { duration: 0 }
            : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
        }
        className={`relative z-10 flex items-center justify-center ${sizeClass}`}
      >
        {variant === "cutout" ? (
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-contain mix-blend-multiply drop-shadow-[0_6px_12px_rgba(74,14,28,0.12)]"
          />
        ) : (
          <div className="h-full w-full overflow-hidden rounded-full border-2 border-gold/65 shadow-[0_10px_24px_rgba(74,14,28,0.22)]">
            <img
              src={src}
              alt={alt}
              className="h-full w-full object-cover object-top"
            />
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default CoupleIllustration;
