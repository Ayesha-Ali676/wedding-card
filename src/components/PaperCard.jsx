import React from "react";

/**
 * PaperCard
 * Deckled torn-paper parchment card (#F6F0E4) with original SVG torn top & bottom edges,
 * delicate antique gold inner hairline, and soft realistic shadow.
 */
export function PaperCard({
  children,
  className = "",
  innerClassName = "",
  showInnerBorder = true,
}) {
  return (
    <div
      className={`relative w-full drop-shadow-[0_18px_36px_rgba(24,4,10,0.48)] ${className}`}
    >
      {/* Top torn-paper edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 18"
        preserveAspectRatio="none"
        className="block h-[14px] w-full text-ivory"
      >
        <path
          d="M0,18 L0,10 Q14,4 28,9 T58,7 Q74,12 90,6 T126,9 Q142,3 160,8 T198,6 Q216,11 234,5 T272,9 Q290,4 308,8 T346,6 Q366,11 384,7 L400,10 L400,18 Z"
          fill="#F6F0E4"
        />
        <path
          d="M0,10 Q14,4 28,9 T58,7 Q74,12 90,6 T126,9 Q142,3 160,8 T198,6 Q216,11 234,5 T272,9 Q290,4 308,8 T346,6 Q366,11 384,7 L400,10"
          fill="none"
          stroke="rgba(201,162,75,0.28)"
          strokeWidth="0.9"
        />
      </svg>

      {/* Main ivory parchment card body */}
      <div className="paper-surface relative -my-[1px] px-5 py-6 text-burgundy sm:px-7 sm:py-8">
        {showInnerBorder && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 border border-gold/35"
          />
        )}
        <div className={`relative z-10 ${innerClassName}`}>{children}</div>
      </div>

      {/* Bottom torn-paper edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 18"
        preserveAspectRatio="none"
        className="block h-[14px] w-full text-ivory"
      >
        <path
          d="M0,0 L400,0 L400,9 Q384,14 368,8 T332,12 Q314,6 296,11 T258,8 Q240,14 220,9 T182,12 Q164,6 146,10 T108,8 Q90,14 72,9 T34,12 Q16,7 0,10 Z"
          fill="#F6F0E4"
        />
        <path
          d="M0,10 Q16,7 34,12 T72,9 Q90,14 108,8 T146,10 Q164,6 182,12 T220,9 Q240,14 258,8 T296,11 Q314,6 332,12 T368,8 Q384,14 400,9"
          fill="none"
          stroke="rgba(201,162,75,0.25)"
          strokeWidth="0.9"
        />
      </svg>
    </div>
  );
}

export default PaperCard;
