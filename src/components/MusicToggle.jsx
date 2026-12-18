import React from "react";
import { motion } from "framer-motion";
import weddingConfig from "../config";

/**
 * MusicToggle
 * Floating mute/play button pinned inside safe areas at the top-right.
 */
export function MusicToggle({ isPlaying, isUnavailable, onToggle }) {
  const { muteLabel, playLabel, audioUnavailableLabel } =
    weddingConfig.envelope;

  const label = isPlaying
    ? muteLabel
    : isUnavailable
      ? audioUnavailableLabel
      : playLabel;

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={isPlaying}
      title={label}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      style={{
        top: "max(0.85rem, env(safe-area-inset-top))",
        right: "max(0.85rem, env(safe-area-inset-right))",
      }}
      className="fixed z-50 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold/70 bg-burgundy/85 text-gold shadow-[0_8px_20px_rgba(24,4,10,0.5)] backdrop-blur-sm transition-colors hover:border-gold hover:bg-maroon/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-burgundy"
    >
      {isPlaying ? (
        /* Volume / playing icon */
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" fillOpacity="0.18" />
          <path d="M15.5 8.5a5 5 0 010 7" />
          <path d="M18.5 5.5a9 9 0 010 13" />
        </svg>
      ) : (
        /* Muted / play icon */
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" fillOpacity="0.12" />
          <line x1="16" y1="9" x2="21" y2="15" />
          <line x1="21" y1="9" x2="16" y2="15" />
        </svg>
      )}
    </motion.button>
  );
}

export default MusicToggle;
