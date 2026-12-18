import React from "react";

/**
 * Tassel
 * Original decorative silk tassel SVG with braided antique gold cord,
 * ornate gold collar cap, and layered silk strands. Gently sways via CSS transform.
 */
export function Tassel({
  color = "#6B1426",
  accentColor = "#C9A24B",
  height = 112,
  sway = true,
  className = "",
}) {
  const width = Math.round((height / 112) * 44);

  return (
    <div
      aria-hidden="true"
      className={`inline-flex justify-center ${sway ? "animate-sway" : ""} ${className}`}
      style={{ width, height }}
    >
      <svg
        viewBox="0 0 44 112"
        width={width}
        height={height}
        className="h-full w-full drop-shadow-[0_4px_8px_rgba(24,4,10,0.35)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="tasselCapGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9B7728" />
            <stop offset="45%" stopColor="#F0D994" />
            <stop offset="100%" stopColor="#8E6A20" />
          </linearGradient>
          <linearGradient id="tasselSilk" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B0915" />
            <stop offset="50%" stopColor={color} />
            <stop offset="100%" stopColor="#350812" />
          </linearGradient>
        </defs>

        {/* Braided hanging cord */}
        <line
          x1="22"
          y1="0"
          x2="22"
          y2="24"
          stroke={accentColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Decorative gold knot bead */}
        <circle cx="22" cy="24" r="4.5" fill="url(#tasselCapGold)" />

        {/* Ornate Mughal bell cap */}
        <path
          d="M15,28 C15,25 29,25 29,28 L32,40 C27,42 17,42 12,40 Z"
          fill="url(#tasselCapGold)"
        />
        {/* Wrapped gold collar band */}
        <rect
          x="12.5"
          y="39"
          width="19"
          height="4.5"
          rx="2"
          fill={accentColor}
          stroke="#755415"
          strokeWidth="0.6"
        />

        {/* Full silk tassel skirt */}
        <path
          d="M13,44 L31,44 L37,104 C31,108 26,105 22,109 C18,105 13,108 7,104 Z"
          fill="url(#tasselSilk)"
        />

        {/* Fine silk strand highlights & gold metallic threads */}
        <g stroke={accentColor} strokeOpacity="0.45" strokeWidth="0.8" strokeLinecap="round">
          <line x1="16" y1="45" x2="12" y2="102" />
          <line x1="20" y1="45" x2="18" y2="105" />
          <line x1="22" y1="45" x2="22" y2="107" />
          <line x1="24" y1="45" x2="26" y2="105" />
          <line x1="28" y1="45" x2="32" y2="102" />
        </g>
        <g stroke="#E9C4BC" strokeOpacity="0.22" strokeWidth="0.7" strokeLinecap="round">
          <line x1="18" y1="46" x2="15" y2="103" />
          <line x1="26" y1="46" x2="29" y2="103" />
        </g>
      </svg>
    </div>
  );
}

export default Tassel;
