import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const BLOOM_EASE = [0.22, 1.08, 0.36, 1];

/**
 * Twinkling 4-point gold/crystal star helper
 */
function TwinkleStar({ cx, cy, size = 10, color = "#E8D292", delay = 0, prefersReduced }) {
  return (
    <motion.g
      initial={prefersReduced ? { opacity: 0.85, scale: 1 } : { opacity: 0, scale: 0.3 }}
      animate={
        prefersReduced
          ? { opacity: 0.85, scale: 1 }
          : { opacity: [0.25, 1, 0.35], scale: [0.75, 1.18, 0.8] }
      }
      transition={
        prefersReduced
          ? { duration: 0 }
          : {
              duration: 2.6,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }
      }
      style={{ transformOrigin: `${cx}px ${cy}px` }}
    >
      <path
        d={`M${cx},${cy - size} L${cx + size * 0.24},${cy - size * 0.24} L${cx + size},${cy} L${cx + size * 0.24},${cy + size * 0.24} L${cx},${cy + size} L${cx - size * 0.24},${cy + size * 0.24} L${cx - size},${cy} L${cx - size * 0.24},${cy - size * 0.24} Z`}
        fill={color}
      />
    </motion.g>
  );
}

/**
 * EventThemeDecor
 * Fills the open whitespace areas of Mehndi, Barat, and Walima cards with
 * theme-matched blooming watercolor flowers, garlands, lanterns/diyas, and twinkling lights.
 * Animates with a lush bloom/zoom-out reveal every time the card enters on Next/Back.
 */
export function EventThemeDecor({ eventId }) {
  const prefersReduced = useReducedMotion();

  const bloomTop = {
    initial: prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.55, y: -10 },
    animate: { opacity: 1, scale: 1, y: 0 },
    transition: {
      duration: prefersReduced ? 0 : 0.85,
      delay: prefersReduced ? 0 : 0.32,
      ease: BLOOM_EASE,
    },
  };

  const bloomBottom = {
    initial: prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.52, y: 12 },
    animate: { opacity: 1, scale: 1, y: 0 },
    transition: {
      duration: prefersReduced ? 0 : 0.9,
      delay: prefersReduced ? 0 : 0.48,
      ease: BLOOM_EASE,
    },
  };

  /* -------------------------------------------------------------
   * 1. MEHNDI: Marigolds, emerald mango leaves, pink blooms & glowing lanterns
   *    (Whitespace: Top-Left above couple + Bottom-Right beside couple)
   * ------------------------------------------------------------- */
  if (eventId === "mehndi") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {/* Top-Left Whitespace: Hanging marigold & fairy-light lantern swag */}
        <motion.svg
          {...bloomTop}
          viewBox="0 0 190 175"
          className="absolute left-0 top-6 h-40 w-44 sm:h-44 sm:w-48"
        >
          {/* Draped golden fairy wire */}
          <path d="M0,16 Q76,44 156,6" fill="none" stroke="#C9A24B" strokeWidth="1.2" strokeOpacity="0.65" />
          {/* Hanging marigold string 1 */}
          <line x1="28" y1="22" x2="28" y2="112" stroke="#C9A24B" strokeWidth="1" />
          {[36, 52, 68, 84, 100].map((y, i) => (
            <g key={`m1-${y}`}>
              <circle cx="28" cy={y} r={i % 2 === 0 ? 7.5 : 6.5} fill={i % 2 === 0 ? "#F2A20C" : "#D84A7A"} />
              <circle cx="28" cy={y} r="3.2" fill={i % 2 === 0 ? "#FFE082" : "#F8C8D8"} opacity="0.8" />
            </g>
          ))}
          {/* Emerald mango leaves */}
          <path d="M28,108 Q18,122 24,132 Q32,122 28,108 Z" fill="#0F5B45" opacity="0.88" />
          <path d="M28,108 Q38,120 34,130 Q26,120 28,108 Z" fill="#7C8560" opacity="0.85" />

          {/* Hanging glowing mini lantern */}
          <line x1="78" y1="30" x2="78" y2="62" stroke="#C9A24B" strokeWidth="1.1" />
          <circle cx="78" cy="80" r="24" fill="#F2A20C" fillOpacity="0.16" />
          <path d="M68,66 Q78,57 88,66 L85,92 L71,92 Z" fill="#0F5B45" fillOpacity="0.88" stroke="#C9A24B" strokeWidth="1.2" />
          <circle cx="78" cy="79" r="5" fill="#FFF4C8" />
          <path d="M72,92 L84,92 L80,99 L76,99 Z" fill="#C9A24B" />

          {/* Short marigold drop 2 */}
          <line x1="122" y1="20" x2="122" y2="68" stroke="#C9A24B" strokeWidth="0.9" />
          <circle cx="122" cy="34" r="6" fill="#F2A20C" />
          <circle cx="122" cy="48" r="5.5" fill="#F5B82E" />
          <circle cx="122" cy="61" r="5" fill="#D84A7A" />

          {/* Twinkling sparkles */}
          <TwinkleStar cx={54} cy={52} size={8} color="#F2A20C" delay={0.2} prefersReduced={prefersReduced} />
          <TwinkleStar cx={106} cy={88} size={7} color="#E8D292" delay={0.9} prefersReduced={prefersReduced} />
          <TwinkleStar cx={148} cy={42} size={6} color="#D84A7A" delay={1.4} prefersReduced={prefersReduced} />
        </motion.svg>

        {/* Bottom-Right Whitespace: Blooming marigold, festive pink floral cluster & diya */}
        <motion.svg
          {...bloomBottom}
          viewBox="0 0 180 165"
          className="absolute bottom-2 right-1 h-36 w-40 sm:h-44 sm:w-48"
        >
          {/* Soft warm marigold wash */}
          <circle cx="118" cy="108" r="52" fill="#F2A20C" fillOpacity="0.12" />
          {/* Lush emerald & sage botanical leaves */}
          <path d="M120,115 C92,98 64,102 48,122 C74,132 100,128 120,115 Z" fill="#0F5B45" opacity="0.72" />
          <path d="M126,112 C132,78 148,58 168,54 C162,82 146,102 126,112 Z" fill="#7C8560" opacity="0.78" />
          <path d="M116,120 C104,138 92,150 76,156 C98,154 114,142 116,120 Z" fill="#0F5B45" opacity="0.65" />

          {/* Blooming marigold blossoms */}
          <g transform="translate(128, 108)">
            <circle cx="0" cy="0" r="22" fill="#F2A20C" opacity="0.92" />
            <circle cx="0" cy="0" r="15" fill="#FFD166" opacity="0.78" />
            <circle cx="0" cy="0" r="7" fill="#D97706" opacity="0.85" />
          </g>
          <g transform="translate(94, 126)">
            <circle cx="0" cy="0" r="15" fill="#D84A7A" opacity="0.88" />
            <circle cx="0" cy="0" r="9" fill="#F4A5C0" opacity="0.8" />
            <circle cx="0" cy="0" r="4" fill="#8B1B3F" />
          </g>
          <g transform="translate(148, 80)">
            <circle cx="0" cy="0" r="12" fill="#F5B82E" opacity="0.9" />
            <circle cx="0" cy="0" r="6" fill="#FFF2BE" />
          </g>

          {/* Twinkling festive sparks */}
          <TwinkleStar cx={74} cy={88} size={8} color="#F2A20C" delay={0.4} prefersReduced={prefersReduced} />
          <TwinkleStar cx={136} cy={56} size={7} color="#E8D292" delay={1.1} prefersReduced={prefersReduced} />
          <TwinkleStar cx={54} cy={138} size={6} color="#D84A7A" delay={1.6} prefersReduced={prefersReduced} />
        </motion.svg>
      </div>
    );
  }

  /* -------------------------------------------------------------
   * 2. BARAT: Deep burgundy & blush roses, antique gold lanterns, diyas & sparkles
   *    (Whitespace: Top-Right above couple + Bottom-Left beside couple)
   * ------------------------------------------------------------- */
  if (eventId === "barat") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {/* Top-Right Whitespace: Antique gold fanoos lanterns & golden fairy drops */}
        <motion.svg
          {...bloomTop}
          viewBox="0 0 185 170"
          className="absolute right-0 top-6 h-40 w-44 sm:h-44 sm:w-48"
        >
          <path d="M185,18 Q112,48 34,8" fill="none" stroke="#C9A24B" strokeWidth="1.2" strokeOpacity="0.65" />

          {/* Hanging ornate gold lantern 1 */}
          <line x1="128" y1="26" x2="128" y2="62" stroke="#C9A24B" strokeWidth="1.2" />
          <circle cx="128" cy="84" r="26" fill="#F2A20C" fillOpacity="0.18" />
          <path d="M117,68 C117,60 124,58 128,53 C132,58 139,60 139,68 Z" fill="#6B1426" stroke="#C9A24B" strokeWidth="1.2" />
          <path d="M117,68 L139,68 L136,96 L120,96 Z" fill="#F2A20C" fillOpacity="0.22" stroke="#C9A24B" strokeWidth="1.2" />
          <circle cx="128" cy="82" r="4.5" fill="#FFF4CE" />
          <line x1="128" y1="96" x2="128" y2="108" stroke="#C9A24B" strokeWidth="1" />
          <circle cx="128" cy="110" r="2.2" fill="#C9A24B" />

          {/* Smaller hanging lantern 2 */}
          <line x1="80" y1="20" x2="80" y2="44" stroke="#C9A24B" strokeWidth="1" />
          <path d="M73,47 Q80,41 87,47 L85,64 L75,64 Z" fill="#6B1426" fillOpacity="0.82" stroke="#C9A24B" strokeWidth="1" />
          <circle cx="80" cy="56" r="3.2" fill="#FFF3C4" />

          {/* Twinkling golden stars */}
          <TwinkleStar cx={154} cy={58} size={8} color="#C9A24B" delay={0.3} prefersReduced={prefersReduced} />
          <TwinkleStar cx={96} cy={92} size={7.5} color="#E8D292" delay={1.0} prefersReduced={prefersReduced} />
          <TwinkleStar cx={52} cy={46} size={6} color="#C9A24B" delay={1.5} prefersReduced={prefersReduced} />
        </motion.svg>

        {/* Bottom-Left Whitespace: Deep burgundy & blush watercolor rose bouquet + glowing diya */}
        <motion.svg
          {...bloomBottom}
          viewBox="0 0 185 170"
          className="absolute bottom-2 left-1 h-36 w-40 sm:h-44 sm:w-48"
        >
          <circle cx="66" cy="112" r="54" fill="#6B1426" fillOpacity="0.09" />
          {/* Sage & gold leaves */}
          <path d="M62,118 C92,98 122,102 140,122 C112,132 84,128 62,118 Z" fill="#7C8560" opacity="0.72" />
          <path d="M56,112 C48,78 34,58 14,52 C22,82 38,102 56,112 Z" fill="#7C8560" opacity="0.78" />

          {/* Deep burgundy royal rose */}
          <g transform="translate(56, 112)">
            <circle cx="0" cy="0" r="22" fill="#6B1426" opacity="0.92" />
            <circle cx="-2" cy="-2" r="15" fill="#8C1D35" opacity="0.9" />
            <circle cx="2" cy="1" r="8" fill="#B53852" opacity="0.85" />
            <path d="M-7,-3 C-3,-9 6,-8 8,-2 C9,4 3,8 -3,6" fill="none" stroke="#E9C4BC" strokeOpacity="0.65" strokeWidth="1.1" />
          </g>
          {/* Soft blush rose */}
          <g transform="translate(92, 128)">
            <circle cx="0" cy="0" r="16" fill="#E9C4BC" opacity="0.94" />
            <circle cx="1" cy="1" r="10" fill="#F6DED8" opacity="0.88" />
            <path d="M-5,-2 C-2,-6 4,-5 5,0 C6,4 1,6 -2,4" fill="none" stroke="#B67770" strokeWidth="1" />
          </g>
          {/* Gold accents & small flickering diya */}
          <g transform="translate(106, 86)">
            <circle cx="18" cy="12" r="14" fill="#F2A20C" fillOpacity="0.22" />
            <path d="M18,2 C21,7 21,13 18,16 C15,13 15,7 18,2 Z" fill="#F2A20C" />
            <path d="M6,17 Q18,14 30,17 C28,24 23,27 18,27 C13,27 8,24 6,17 Z" fill="#6B1426" stroke="#C9A24B" strokeWidth="1.1" />
          </g>

          <TwinkleStar cx={42} cy={72} size={8} color="#C9A24B" delay={0.5} prefersReduced={prefersReduced} />
          <TwinkleStar cx={126} cy={72} size={7} color="#E8D292" delay={1.2} prefersReduced={prefersReduced} />
        </motion.svg>
      </div>
    );
  }

  /* -------------------------------------------------------------
   * 3. WALIMA: White gardenias, pastel lavender-blush blooms, sage leaves & crystal sparkles
   *    (Whitespace: Top-Left above couple + Bottom-Right beside couple)
   * ------------------------------------------------------------- */
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {/* Top-Left Whitespace: Pastel lavender & white floral hanging swag + crystal fairy drops */}
      <motion.svg
        {...bloomTop}
        viewBox="0 0 190 175"
        className="absolute left-0 top-6 h-40 w-44 sm:h-44 sm:w-48"
      >
        {/* Soft lavender-champagne watercolor wash */}
        <circle cx="52" cy="58" r="46" fill="#C9B8E6" fillOpacity="0.16" />

        {/* Graceful botanical vine */}
        <path d="M0,26 Q66,34 134,12" fill="none" stroke="#C9A24B" strokeWidth="1.1" strokeOpacity="0.6" />
        <path d="M12,28 Q26,76 18,124" fill="none" stroke="#7C8560" strokeWidth="1.1" strokeOpacity="0.65" />

        {/* Hanging crystal champagne fairy-light strands */}
        <line x1="68" y1="24" x2="68" y2="86" stroke="#C9A24B" strokeWidth="0.9" strokeOpacity="0.65" />
        <circle cx="68" cy="88" r="3.5" fill="#FFF9E6" stroke="#C9A24B" strokeWidth="0.8" />
        <line x1="106" y1="18" x2="106" y2="64" stroke="#C9A24B" strokeWidth="0.8" strokeOpacity="0.55" />
        <circle cx="106" cy="66" r="3" fill="#FFF9E6" stroke="#C9A24B" strokeWidth="0.8" />

        {/* Sage eucalyptus leaves */}
        <path d="M24,42 C40,30 56,34 58,44 C44,50 32,48 24,42 Z" fill="#7C8560" opacity="0.68" />
        <path d="M18,74 C34,66 46,72 44,82 C32,86 22,82 18,74 Z" fill="#8F9A74" opacity="0.64" />

        {/* White & pastel lavender watercolor blossoms */}
        <g transform="translate(32, 34)">
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-9"
              rx="6"
              ry="9"
              transform={`rotate(${a})`}
              fill="#FFFFFF"
              fillOpacity="0.94"
              stroke="#DFC896"
              strokeWidth="0.6"
            />
          ))}
          <circle cx="0" cy="0" r="4.5" fill="#DFC896" />
        </g>
        <g transform="translate(26, 68)">
          <circle cx="0" cy="0" r="11" fill="#D8CCF0" opacity="0.88" />
          <circle cx="0" cy="0" r="6" fill="#EFE8FA" />
          <circle cx="0" cy="0" r="2.4" fill="#9A84C4" />
        </g>

        {/* Twinkling champagne & crystal stars */}
        <TwinkleStar cx={68} cy={88} size={8} color="#DFC896" delay={0.2} prefersReduced={prefersReduced} />
        <TwinkleStar cx={94} cy={46} size={7} color="#C9A24B" delay={0.9} prefersReduced={prefersReduced} />
        <TwinkleStar cx={48} cy={112} size={6.5} color="#B8A3DE" delay={1.4} prefersReduced={prefersReduced} />
      </motion.svg>

      {/* Bottom-Right Whitespace: Blooming white gardenia, blush rose & lavender floral bouquet */}
      <motion.svg
        {...bloomBottom}
        viewBox="0 0 185 170"
        className="absolute bottom-2 right-1 h-36 w-40 sm:h-44 sm:w-48"
      >
        <circle cx="118" cy="112" r="54" fill="#DFC896" fillOpacity="0.16" />

        {/* Delicate sage eucalyptus stems */}
        <path d="M124,118 C94,100 66,104 48,124 C74,132 102,128 124,118 Z" fill="#7C8560" opacity="0.64" />
        <path d="M132,112 C138,78 154,58 172,54 C166,84 150,104 132,112 Z" fill="#8F9A74" opacity="0.7" />
        <path d="M114,122 C104,138 92,150 76,156 C98,154 112,142 114,122 Z" fill="#7C8560" opacity="0.56" />

        {/* Large white watercolor gardenia */}
        <g transform="translate(128, 108)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-12"
              rx="7.5"
              ry="12"
              transform={`rotate(${a})`}
              fill="#FFFFFF"
              fillOpacity="0.95"
              stroke="#E9C4BC"
              strokeWidth="0.7"
            />
          ))}
          <circle cx="0" cy="0" r="6" fill="#DFC896" />
          <circle cx="0" cy="0" r="2.6" fill="#C9A24B" />
        </g>

        {/* Pastel lavender rose */}
        <g transform="translate(92, 128)">
          <circle cx="0" cy="0" r="15" fill="#D5C6EE" opacity="0.92" />
          <circle cx="-1" cy="-1" r="9.5" fill="#EAE2F8" opacity="0.9" />
          <path d="M-5,-2 C-2,-6 4,-5 5,0 C6,4 1,6 -2,4" fill="none" stroke="#9A84C4" strokeWidth="1" />
        </g>

        {/* Soft blush rosebud */}
        <g transform="translate(150, 78)">
          <circle cx="0" cy="0" r="11" fill="#F2CFC8" opacity="0.92" />
          <circle cx="0" cy="0" r="6" fill="#E9B8AF" opacity="0.85" />
        </g>

        {/* Twinkling champagne sparkles */}
        <TwinkleStar cx={74} cy={88} size={8} color="#C9A24B" delay={0.35} prefersReduced={prefersReduced} />
        <TwinkleStar cx={136} cy={54} size={7.5} color="#DFC896" delay={1.05} prefersReduced={prefersReduced} />
        <TwinkleStar cx={56} cy={138} size={6} color="#B8A3DE" delay={1.6} prefersReduced={prefersReduced} />
      </motion.svg>
    </div>
  );
}

export default EventThemeDecor;
