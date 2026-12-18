import React from "react";
import { motion } from "framer-motion";

/**
 * WaxSeal
 * Original antique gold wax seal (#C9A24B) with organic poured wax rim,
 * raised circular ridge, metallic highlights, and embossed "A&S" monogram.
 */
export function WaxSeal({
  size = 84,
  monogram = "A&S",
  interactive = false,
  onClick,
  ariaLabel = "A and S gold wax seal",
  className = "",
}) {
  const Wrapper = interactive ? motion.button : "div";
  const interactiveProps = interactive
    ? {
        type: "button",
        onClick,
        "aria-label": ariaLabel,
        whileHover: { scale: 1.05 },
        whileTap: { scale: 0.96 },
        transition: { duration: 0.25, ease: "easeOut" },
      }
    : { "aria-label": ariaLabel, role: "img" };

  return (
    <Wrapper
      {...interactiveProps}
      className={`inline-flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-burgundy ${
        interactive ? "cursor-pointer" : ""
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className="h-full w-full drop-shadow-[0_6px_14px_rgba(32,6,12,0.45)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="waxGoldBase" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F1DC9E" />
            <stop offset="40%" stopColor="#C9A24B" />
            <stop offset="78%" stopColor="#A67E2B" />
            <stop offset="100%" stopColor="#7C5B18" />
          </radialGradient>
          <radialGradient id="waxGoldInner" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#DFC072" />
            <stop offset="55%" stopColor="#BE953D" />
            <stop offset="100%" stopColor="#8E6A20" />
          </radialGradient>
        </defs>

        {/* Organic hand-poured wax outer rim */}
        <path
          d="M60,6 C73,5 85,10 95,18 C104,26 112,37 114,50 C116,64 111,78 104,89 C97,100 86,109 73,112 C60,115 46,114 34,108 C22,102 12,92 8,79 C4,66 6,51 11,39 C16,26 25,15 37,10 C45,7 52,6 60,6 Z"
          fill="url(#waxGoldBase)"
        />

        {/* Soft specular highlight along upper-left rim */}
        <path
          d="M25,28 C35,16 50,11 66,12"
          fill="none"
          stroke="#FFF4D2"
          strokeOpacity="0.45"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Raised inner seal stamp ring */}
        <circle
          cx="60"
          cy="60"
          r="41"
          fill="url(#waxGoldInner)"
          stroke="#EBD391"
          strokeOpacity="0.65"
          strokeWidth="2"
        />

        {/* Recessed fine inner beading */}
        <circle
          cx="60"
          cy="60"
          r="35"
          fill="none"
          stroke="#755415"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeDasharray="2.2 2.2"
        />

        {/* Subtle botanical laurel dots */}
        <circle cx="60" cy="24" r="1.4" fill="#F5E4B2" opacity="0.85" />
        <circle cx="60" cy="96" r="1.4" fill="#F5E4B2" opacity="0.85" />

        {/* Embossed monogram shadow */}
        <text
          x="60"
          y="66"
          textAnchor="middle"
          fill="#63450E"
          fillOpacity="0.7"
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 700,
            fontSize: monogram.length > 3 ? "21px" : "26px",
            letterSpacing: monogram.length > 3 ? "0.8px" : "1.4px",
          }}
        >
          {monogram}
        </text>
        {/* Embossed monogram highlight */}
        <text
          x="59.4"
          y="65.2"
          textAnchor="middle"
          fill="#FFF3CF"
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 700,
            fontSize: monogram.length > 3 ? "21px" : "26px",
            letterSpacing: monogram.length > 3 ? "0.8px" : "1.4px",
          }}
        >
          {monogram}
        </text>
      </svg>
    </Wrapper>
  );
}

export default WaxSeal;
