import React from "react";

/**
 * Original vintage South-Asian toile pattern + warm golden wedding lights.
 * Fixed behind the scrolling card column so desktop sides are filled with
 * rich burgundy toile, subtle glowing fairy lights, and lantern warmth.
 */
export function ToileBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-burgundy"
    >
      {/* Deep burgundy radial vignette base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 20%, rgba(107, 20, 38, 0.72) 0%, rgba(74, 14, 28, 0.96) 72%, #330812 100%)",
        }}
      />

      {/* Original SVG vintage toile repeating tile (Mughal arch, paisley, florals) */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.17]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="mughal-toile-pattern"
            width="220"
            height="220"
            patternUnits="userSpaceOnUse"
          >
            {/* Fine engraving Mughal dome vignette */}
            <g
              fill="none"
              stroke="#F6F0E4"
              strokeWidth="0.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Central Mughal dome & pavilion */}
              <path d="M110 26 C110 20 110 16 110 16 M106 20 L114 20" />
              <path d="M90 52 C90 36 102 32 110 25 C118 32 130 36 130 52 Z" />
              <path d="M84 52 L136 52" />
              <path d="M88 52 L88 86 M132 52 L132 86" />
              {/* Scalloped inner arch */}
              <path d="M95 86 L95 66 C95 60 103 57 110 53 C117 57 125 60 125 66 L125 86" />
              <path d="M82 86 L138 86" />
              {/* Hanging miniature fanoos inside arch */}
              <path d="M110 54 L110 62" />
              <path d="M107 65 L110 61 L113 65 L110 70 Z" />

              {/* Left & right curved botanical vines */}
              <path d="M82 86 C64 84 52 72 44 58 C38 46 28 42 18 44" />
              <path d="M138 86 C156 84 168 72 176 58 C182 46 192 42 202 44" />
              {/* Delicate vine leaves */}
              <path d="M62 78 C58 70 64 64 70 68 C68 74 64 76 62 78 Z" />
              <path d="M158 78 C162 70 156 64 150 68 C152 74 156 76 158 78 Z" />
              <path d="M44 58 C36 56 34 49 40 46 C44 50 45 54 44 58 Z" />
              <path d="M176 58 C184 56 186 49 180 46 C176 50 175 54 176 58 Z" />

              {/* Paisley (Kairi) motif — lower left */}
              <path d="M36 146 C22 146 16 164 26 176 C36 188 56 182 60 166 C63 152 54 136 46 128 C42 136 44 146 36 146 Z" />
              <path d="M36 154 C30 156 28 164 34 170 C40 175 49 171 50 163 C51 157 46 152 42 150" />
              <circle cx="40" cy="162" r="3" />

              {/* Mirrored Paisley (Kairi) motif — lower right */}
              <path d="M184 146 C198 146 204 164 194 176 C184 188 164 182 160 166 C157 152 166 136 174 128 C178 136 176 146 184 146 Z" />
              <path d="M184 154 C190 156 192 164 186 170 C180 175 171 171 170 163 C169 157 174 152 178 150" />
              <circle cx="180" cy="162" r="3" />

              {/* Blooming lotus / marigold medallion — bottom center */}
              <g transform="translate(110, 162)">
                <circle cx="0" cy="0" r="6" />
                <path d="M0 -18 C5 -12 5 -6 0 -6 C-5 -6 -5 -12 0 -18 Z" />
                <path d="M0 18 C5 12 5 6 0 6 C-5 6 -5 12 0 18 Z" />
                <path d="M-18 0 C-12 -5 -6 -5 -6 0 C-6 5 -12 5 -18 0 Z" />
                <path d="M18 0 C12 -5 6 -5 6 0 C6 5 12 5 18 0 Z" />
                <path d="M-13 -13 C-6 -10 -4 -6 -4 -4 C-6 -4 -10 -6 -13 -13 Z" />
                <path d="M13 -13 C6 -10 4 -6 4 -4 C6 -4 10 -6 13 -13 Z" />
                <path d="M-13 13 C-6 10 -4 6 -4 4 C-6 4 -10 6 -13 13 Z" />
                <path d="M13 13 C6 10 4 6 4 4 C6 4 10 6 13 13 Z" />
              </g>

              {/* Corner ornamental stars */}
              <circle cx="14" cy="14" r="1.5" fill="#F6F0E4" />
              <circle cx="206" cy="14" r="1.5" fill="#F6F0E4" />
              <circle cx="110" cy="116" r="1.5" fill="#F6F0E4" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mughal-toile-pattern)" />
      </svg>

      {/* Warm golden wedding lighting — top garlands / fairy light glow */}
      <div
        className="absolute -top-24 left-1/2 h-72 w-[120%] -translate-x-1/2 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 0%, rgba(242, 162, 12, 0.45) 0%, rgba(201, 162, 75, 0.22) 45%, transparent 75%)",
        }}
      />

      {/* Desktop side warm lantern & fairy-light curtains (left & right wings) */}
      <div className="hidden md:block">
        {/* Left warm golden side glow */}
        <div
          className="animate-glow-slow absolute top-[14%] left-[6%] h-56 w-56 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(242, 162, 12, 0.24) 0%, rgba(201, 162, 75, 0.08) 45%, transparent 72%)",
          }}
        />
        <div
          className="animate-glow-slow absolute bottom-[18%] left-[10%] h-64 w-64 rounded-full"
          style={{
            animationDelay: "1.8s",
            background:
              "radial-gradient(circle, rgba(201, 162, 75, 0.2) 0%, rgba(242, 162, 12, 0.06) 45%, transparent 72%)",
          }}
        />

        {/* Right warm golden side glow */}
        <div
          className="animate-glow-slow absolute top-[20%] right-[6%] h-60 w-60 rounded-full"
          style={{
            animationDelay: "0.9s",
            background:
              "radial-gradient(circle, rgba(242, 162, 12, 0.24) 0%, rgba(201, 162, 75, 0.08) 45%, transparent 72%)",
          }}
        />
        <div
          className="animate-glow-slow absolute bottom-[14%] right-[10%] h-64 w-64 rounded-full"
          style={{
            animationDelay: "2.4s",
            background:
              "radial-gradient(circle, rgba(201, 162, 75, 0.2) 0%, rgba(242, 162, 12, 0.06) 45%, transparent 72%)",
          }}
        />

        {/* Delicate vertical golden fairy light strings on desktop wings */}
        <svg
          className="absolute inset-y-0 left-0 h-full w-64 opacity-75"
          viewBox="0 0 240 900"
          preserveAspectRatio="none"
        >
          <g stroke="#C9A24B" strokeOpacity="0.28" strokeWidth="0.8" fill="none">
            <path d="M56 0 Q64 220 52 450 T58 900" />
            <path d="M128 0 Q118 260 132 520 T124 900" />
          </g>
          {[
            { cx: 58, cy: 95, r: 2.5 },
            { cx: 56, cy: 230, r: 3 },
            { cx: 52, cy: 410, r: 2.2 },
            { cx: 56, cy: 610, r: 3 },
            { cx: 57, cy: 780, r: 2.4 },
            { cx: 125, cy: 150, r: 2.8 },
            { cx: 122, cy: 330, r: 2.2 },
            { cx: 132, cy: 520, r: 3.2 },
            { cx: 127, cy: 710, r: 2.5 },
          ].map((bulb, i) => (
            <g key={`l-${i}`}>
              <circle cx={bulb.cx} cy={bulb.cy} r={bulb.r * 3.8} fill="#F2A20C" opacity="0.16" />
              <circle cx={bulb.cx} cy={bulb.cy} r={bulb.r} fill="#F6F0E4" opacity="0.85" />
            </g>
          ))}
        </svg>

        <svg
          className="absolute inset-y-0 right-0 h-full w-64 opacity-75"
          viewBox="0 0 240 900"
          preserveAspectRatio="none"
        >
          <g stroke="#C9A24B" strokeOpacity="0.28" strokeWidth="0.8" fill="none">
            <path d="M112 0 Q122 250 108 500 T116 900" />
            <path d="M184 0 Q176 220 188 460 T182 900" />
          </g>
          {[
            { cx: 115, cy: 120, r: 2.8 },
            { cx: 112, cy: 310, r: 2.2 },
            { cx: 108, cy: 495, r: 3.1 },
            { cx: 114, cy: 685, r: 2.5 },
            { cx: 182, cy: 85, r: 2.5 },
            { cx: 180, cy: 265, r: 3 },
            { cx: 188, cy: 455, r: 2.3 },
            { cx: 184, cy: 640, r: 3 },
            { cx: 182, cy: 810, r: 2.4 },
          ].map((bulb, i) => (
            <g key={`r-${i}`}>
              <circle cx={bulb.cx} cy={bulb.cy} r={bulb.r * 3.8} fill="#F2A20C" opacity="0.16" />
              <circle cx={bulb.cx} cy={bulb.cy} r={bulb.r} fill="#F6F0E4" opacity="0.85" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export default ToileBackdrop;
