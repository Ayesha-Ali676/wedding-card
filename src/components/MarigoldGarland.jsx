import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const MARIGOLD_POSITIONS = [
  { cx: 28, cy: 14, r: 8.5, tone: "#F2A20C" },
  { cx: 56, cy: 24, r: 9.5, tone: "#E48D0A" },
  { cx: 88, cy: 33, r: 9.0, tone: "#F5B52E" },
  { cx: 122, cy: 40, r: 9.5, tone: "#F2A20C" },
  { cx: 158, cy: 45, r: 10.0, tone: "#E48D0A" },
  { cx: 196, cy: 48, r: 10.5, tone: "#F5B52E" },
  { cx: 234, cy: 45, r: 10.0, tone: "#F2A20C" },
  { cx: 270, cy: 40, r: 9.5, tone: "#E48D0A" },
  { cx: 304, cy: 33, r: 9.0, tone: "#F5B52E" },
  { cx: 336, cy: 24, r: 9.5, tone: "#F2A20C" },
  { cx: 364, cy: 14, r: 8.5, tone: "#E48D0A" },
];

/**
 * MarigoldGarland
 * Original SVG genda phool (marigold) & mango-leaf toran garland that
 * drops in smoothly when its parent section enters the viewport.
 */
export function MarigoldGarland({ className = "" }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: -32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none mx-auto -mb-2 w-full max-w-[420px] select-none md:max-w-[480px] ${className}`}
    >
      <svg
        viewBox="0 0 392 74"
        className="block h-auto w-full drop-shadow-[0_6px_12px_rgba(20,4,10,0.42)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Gold braided garland string */}
        <path
          d="M8,6 Q196,62 384,6"
          fill="none"
          stroke="#C9A24B"
          strokeWidth="1.6"
        />

        {/* Emerald & sage mango leaves tucked behind blossoms */}
        {MARIGOLD_POSITIONS.filter((_, i) => i % 2 === 1).map((pos, idx) => (
          <g key={`leaf-${idx}`}>
            <path
              d={`M${pos.cx},${pos.cy + 4} Q${pos.cx - 8},${pos.cy + 16} ${pos.cx - 2},${pos.cy + 24} Q${pos.cx + 4},${pos.cy + 16} ${pos.cx},${pos.cy + 4} Z`}
              fill={idx % 2 === 0 ? "#0F5B45" : "#7C8560"}
              opacity="0.92"
            />
            <path
              d={`M${pos.cx},${pos.cy + 4} Q${pos.cx + 8},${pos.cy + 15} ${pos.cx + 4},${pos.cy + 22} Q${pos.cx - 2},${pos.cy + 15} ${pos.cx},${pos.cy + 4} Z`}
              fill="#0F5B45"
              opacity="0.82"
            />
          </g>
        ))}

        {/* Layered marigold blossoms (genda phool) */}
        {MARIGOLD_POSITIONS.map((flower, idx) => (
          <g key={`fl-${idx}`}>
            <circle cx={flower.cx} cy={flower.cy} r={flower.r} fill={flower.tone} />
            <circle
              cx={flower.cx}
              cy={flower.cy}
              r={flower.r * 0.7}
              fill="#FFD166"
              fillOpacity="0.65"
            />
            <circle
              cx={flower.cx}
              cy={flower.cy}
              r={flower.r * 0.35}
              fill="#C96A06"
              fillOpacity="0.85"
            />
          </g>
        ))}

        {/* Central small hanging gold bell/tassel accent */}
        <line x1="196" y1="54" x2="196" y2="66" stroke="#C9A24B" strokeWidth="1.4" />
        <circle cx="196" cy="68" r="3" fill="#C9A24B" />
      </svg>
    </motion.div>
  );
}

export default MarigoldGarland;
