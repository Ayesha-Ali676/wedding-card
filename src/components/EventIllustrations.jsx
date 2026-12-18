import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const VIEWPORT_ONCE = { once: true, amount: 0.25 };

/**
 * MehndiSceneArt
 * Emerald, marigold & festive pink motif set:
 * - Mini hanging festive lanterns & marigold strings
 * - Traditional South Asian dholki drum
 * - Mehndi-decorated hand that draws itself line by line (pathLength animation)
 */
export function MehndiSceneArt() {
  const prefersReduced = useReducedMotion();

  const drawTransition = (delay, duration = 0.75) =>
    prefersReduced
      ? { duration: 0 }
      : { duration, delay, ease: [0.4, 0, 0.2, 1] };

  const initialDraw = prefersReduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.2 };

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex w-full max-w-[330px] items-end justify-between gap-2 pt-1 pb-2"
    >
      {/* Left: Traditional South Asian Dholki */}
      <motion.svg
        viewBox="0 0 88 76"
        className="h-16 w-20 shrink-0 sm:h-[72px] sm:w-[84px]"
        initial={prefersReduced ? { opacity: 1, rotate: 0 } : { opacity: 0, y: 12, rotate: -6 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.65, delay: 0.35, ease: "easeOut" }}
      >
        {/* Hanging mini emerald lantern above dholki */}
        <line x1="20" y1="0" x2="20" y2="12" stroke="#C9A24B" strokeWidth="1" />
        <path d="M14,15 Q20,10 26,15 L24,25 L16,25 Z" fill="#0F5B45" stroke="#C9A24B" strokeWidth="0.9" />
        <circle cx="20" cy="20" r="2.2" fill="#FFF2BE" />

        {/* Dholki wooden barrel body */}
        <g transform="translate(8, 28) rotate(-10 38 22)">
          <path
            d="M14,8 C28,2 48,2 62,8 L62,36 C48,42 28,42 14,36 Z"
            fill="#8A3B1E"
            stroke="#C9A24B"
            strokeWidth="1.2"
          />
          {/* Left & right drumhead skins */}
          <ellipse cx="14" cy="22" rx="6.5" ry="14" fill="#F6F0E4" stroke="#6B1426" strokeWidth="1.2" />
          <ellipse cx="62" cy="22" rx="5.5" ry="12.5" fill="#F6F0E4" stroke="#6B1426" strokeWidth="1.2" />
          {/* Criss-cross golden tension ropes */}
          <path
            d="M19,10 L32,37 M32,7 L45,38 M45,7 L57,34 M19,34 L32,7 M32,37 L45,7 M45,38 L57,10"
            fill="none"
            stroke="#F2A20C"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          {/* Festive pink & marigold decorative center band */}
          <path d="M36,4 L40,4 L40,40 L36,40 Z" fill="#D84A7A" opacity="0.85" />
          <circle cx="38" cy="14" r="2" fill="#F2A20C" />
          <circle cx="38" cy="22" r="2.2" fill="#FFF4D2" />
          <circle cx="38" cy="30" r="2" fill="#F2A20C" />
        </g>
      </motion.svg>

      {/* Center: Mehndi-Decorated Hand Drawing Itself Line by Line */}
      <svg
        viewBox="0 0 130 138"
        className="h-28 w-28 shrink-0 sm:h-32 sm:w-32"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle marigold & emerald halo behind hand */}
        <circle cx="65" cy="74" r="46" fill="#F2A20C" fillOpacity="0.09" />

        {/* 1. Hand silhouette outline */}
        <motion.path
          d="M44,126 L44,96 C38,90 31,80 26,71 C23,66 28,61 32,65 L42,76 L41,42 C41,37 47,36 48,41 L51,64 L54,28 C55,22 61,22 62,28 L63,62 L68,24 C69,18 75,19 75,25 L74,63 L81,34 C83,29 89,31 87,37 L81,69 L88,52 C90,48 96,51 94,56 L84,92 C82,102 80,114 80,126"
          fill="none"
          stroke="#6B1426"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={initialDraw}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={drawTransition(0.25, 1.05)}
        />

        {/* 2. Central palm henna mandala */}
        <motion.circle
          cx="63"
          cy="82"
          r="11"
          fill="none"
          stroke="#0F5B45"
          strokeWidth="1.4"
          initial={initialDraw}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={drawTransition(0.85, 0.55)}
        />
        <motion.path
          d="M63,66 C66,72 66,76 63,76 C60,76 60,72 63,66 M63,98 C66,92 66,88 63,88 C60,88 60,92 63,98 M47,82 C53,79 57,79 57,82 C57,85 53,85 47,82 M79,82 C73,79 69,79 69,82 C69,85 73,85 79,82"
          fill="none"
          stroke="#D84A7A"
          strokeWidth="1.25"
          strokeLinecap="round"
          initial={initialDraw}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={drawTransition(1.15, 0.65)}
        />
        <motion.circle
          cx="63"
          cy="82"
          r="3.2"
          fill="none"
          stroke="#F2A20C"
          strokeWidth="1.4"
          initial={initialDraw}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={drawTransition(1.4, 0.4)}
        />

        {/* 3. Finger filigree vines & tips */}
        <motion.path
          d="M45,45 L46,60 M58,31 L59,56 M71,28 L71,56 M83,39 L79,60"
          fill="none"
          stroke="#0F5B45"
          strokeWidth="1.15"
          strokeDasharray="2 2.5"
          strokeLinecap="round"
          initial={initialDraw}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={drawTransition(1.5, 0.65)}
        />

        {/* 4. Wrist henna cuff & bangles */}
        <motion.path
          d="M44,108 Q62,114 81,108 M44,114 Q62,120 80,114 M44,120 Q62,126 80,120"
          fill="none"
          stroke="#C9A24B"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={initialDraw}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={drawTransition(1.75, 0.55)}
        />
        <motion.path
          d="M49,104 Q56,99 63,104 Q70,99 76,104"
          fill="none"
          stroke="#D84A7A"
          strokeWidth="1.2"
          strokeLinecap="round"
          initial={initialDraw}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={drawTransition(1.95, 0.45)}
        />
      </svg>

      {/* Right: Hanging Marigold & Pink Tassel Lantern */}
      <motion.svg
        viewBox="0 0 80 76"
        className="h-16 w-[74px] shrink-0 sm:h-[72px] sm:w-20"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.65, delay: 0.45, ease: "easeOut" }}
      >
        {/* Marigold string drop */}
        <line x1="22" y1="0" x2="22" y2="54" stroke="#C9A24B" strokeWidth="1" />
        <circle cx="22" cy="14" r="5" fill="#F2A20C" />
        <circle cx="22" cy="27" r="5.2" fill="#D84A7A" />
        <circle cx="22" cy="40" r="5" fill="#F2A20C" />
        <path d="M18,54 L26,54 L22,64 Z" fill="#0F5B45" />

        {/* Festive pink & gold lantern */}
        <line x1="54" y1="0" x2="54" y2="20" stroke="#C9A24B" strokeWidth="1.1" />
        <path d="M44,24 Q54,16 64,24 L61,48 L47,48 Z" fill="#D84A7A" fillOpacity="0.88" stroke="#C9A24B" strokeWidth="1.2" />
        <circle cx="54" cy="36" r="5" fill="#FFF4C8" opacity="0.9" />
        <path d="M48,48 L60,48 L56,56 L52,56 Z" fill="#0F5B45" stroke="#C9A24B" strokeWidth="0.9" />
        <line x1="54" y1="56" x2="54" y2="66" stroke="#C9A24B" strokeWidth="1" />
        <circle cx="54" cy="68" r="2.2" fill="#F2A20C" />
      </motion.svg>
    </div>
  );
}

/**
 * BaratSceneArt
 * Royal maroon & antique gold motif set:
 * - Chandelier glow at top
 * - Decorated bridal doli silhouette entering gently from the side
 * - Twin flickering diyas & drifting rose petals
 */
export function BaratSceneArt() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex w-full max-w-[330px] flex-col items-center pt-0.5 pb-2"
    >
      {/* Royal Chandelier with warm golden glow */}
      <div className="relative flex items-center justify-center">
        <motion.div
          animate={
            prefersReduced
              ? { opacity: 0.55 }
              : { opacity: [0.35, 0.72, 0.4], scale: [0.95, 1.06, 0.96] }
          }
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
          }
          className="pointer-events-none absolute -inset-4 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(242,162,12,0.34) 0%, rgba(201,162,75,0.16) 45%, transparent 72%)",
          }}
        />
        <svg viewBox="0 0 140 54" className="relative z-10 h-12 w-32 sm:h-14 sm:w-36">
          <line x1="70" y1="0" x2="70" y2="14" stroke="#C9A24B" strokeWidth="1.5" />
          {/* Chandelier arms */}
          <path
            d="M26,28 Q48,14 70,22 Q92,14 114,28"
            fill="none"
            stroke="#C9A24B"
            strokeWidth="1.5"
          />
          <path
            d="M40,36 Q55,24 70,30 Q85,24 100,36"
            fill="none"
            stroke="#C9A24B"
            strokeWidth="1.2"
          />
          {/* Crystal drops & glowing candle tips */}
          {[26, 48, 70, 92, 114].map((x, idx) => (
            <g key={x}>
              <circle cx={x} cy={idx === 2 ? 16 : 24} r="2.6" fill="#FFF3C8" />
              <path
                d={`M${x},${idx === 2 ? 32 : 30} L${x + 2.5},${idx === 2 ? 42 : 38} L${x},${idx === 2 ? 46 : 41} L${x - 2.5},${idx === 2 ? 42 : 38} Z`}
                fill="#E8D292"
                opacity="0.88"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Decorated Doli Silhouette Entering Gently + Flanking Diyas */}
      <div className="relative mt-1 flex w-full items-end justify-between px-1">
        {/* Left mini diya */}
        <svg viewBox="0 0 44 36" className="h-8 w-10 shrink-0">
          <path d="M22,6 C25,11 25,17 22,20 C19,17 19,11 22,6 Z" fill="#F2A20C" />
          <path d="M22,11 C23.5,14 23.5,17 22,19 C20.5,17 20.5,14 22,11 Z" fill="#FFF6D6" />
          <path d="M9,22 Q22,19 35,22 C33,29 28,32 22,32 C16,32 11,29 9,22 Z" fill="#6B1426" stroke="#C9A24B" strokeWidth="1.1" />
        </svg>

        {/* Decorated Royal Bridal Doli (glides gently into center) */}
        <motion.svg
          viewBox="0 0 184 86"
          className="h-20 w-44 sm:h-[88px] sm:w-48"
          initial={prefersReduced ? { opacity: 1, x: 0 } : { opacity: 0, x: -38 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Long carrying bamboo/gold poles */}
          <line x1="6" y1="62" x2="178" y2="62" stroke="#C9A24B" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="8" cy="62" r="3" fill="#6B1426" stroke="#C9A24B" strokeWidth="1" />
          <circle cx="176" cy="62" r="3" fill="#6B1426" stroke="#C9A24B" strokeWidth="1" />

          {/* Mughal domed canopy */}
          <path
            d="M46,34 C50,18 72,16 92,8 C112,16 134,18 138,34 Z"
            fill="#6B1426"
            stroke="#C9A24B"
            strokeWidth="1.5"
          />
          {/* Top gold kalash finial */}
          <line x1="92" y1="2" x2="92" y2="9" stroke="#C9A24B" strokeWidth="1.4" />
          <circle cx="92" cy="3" r="2" fill="#E8D292" />

          {/* Scalloped gold valance & tassels */}
          <path
            d="M44,34 Q56,42 68,34 Q80,42 92,34 Q104,42 116,34 Q128,42 140,34"
            fill="none"
            stroke="#E8D292"
            strokeWidth="1.6"
          />

          {/* Doli cabin with draped curtains */}
          <rect x="48" y="34" width="88" height="36" fill="#4A0E1C" stroke="#C9A24B" strokeWidth="1.3" />
          {/* Left & right tied-back silk curtains */}
          <path d="M48,34 Q68,48 56,70 L48,70 Z" fill="#8C1D35" stroke="#C9A24B" strokeWidth="0.9" />
          <path d="M136,34 Q116,48 128,70 L136,70 Z" fill="#8C1D35" stroke="#C9A24B" strokeWidth="0.9" />
          {/* Warm inner glow inside doli */}
          <ellipse cx="92" cy="54" rx="22" ry="13" fill="#F2A20C" fillOpacity="0.22" />
          {/* Decorative hanging center tassel */}
          <line x1="92" y1="35" x2="92" y2="48" stroke="#C9A24B" strokeWidth="1.1" />
          <path d="M89,48 L95,48 L92,55 Z" fill="#C9A24B" />

          {/* Ornate base platform */}
          <path d="M42,70 L142,70 L136,77 L48,77 Z" fill="#6B1426" stroke="#C9A24B" strokeWidth="1.2" />
          {/* Small floating rose petals around doli */}
          <ellipse cx="28" cy="30" rx="4" ry="2.4" transform="rotate(-24 28 30)" fill="#9E223A" opacity="0.85" />
          <ellipse cx="158" cy="26" rx="4" ry="2.4" transform="rotate(28 158 26)" fill="#E9C4BC" opacity="0.9" />
          <ellipse cx="162" cy="46" rx="3.4" ry="2" transform="rotate(-18 162 46)" fill="#8B1B33" opacity="0.8" />
        </motion.svg>

        {/* Right mini diya */}
        <svg viewBox="0 0 44 36" className="h-8 w-10 shrink-0">
          <path d="M22,6 C25,11 25,17 22,20 C19,17 19,11 22,6 Z" fill="#F2A20C" />
          <path d="M22,11 C23.5,14 23.5,17 22,19 C20.5,17 20.5,14 22,11 Z" fill="#FFF6D6" />
          <path d="M9,22 Q22,19 35,22 C33,29 28,32 22,32 C16,32 11,29 9,22 Z" fill="#6B1426" stroke="#C9A24B" strokeWidth="1.1" />
        </svg>
      </div>
    </div>
  );
}

/**
 * WalimaSceneArt
 * Ivory, champagne & blush calm motif set:
 * - White floral spray (jasmine / gardenia) with sage leaves
 * - Soft champagne bokeh & twinkling four-point sparkles
 */
export function WalimaSceneArt() {
  const prefersReduced = useReducedMotion();

  const sparkles = [
    { cx: 34, cy: 20, delay: 0.2 },
    { cx: 108, cy: 14, delay: 1.0 },
    { cx: 186, cy: 22, delay: 0.6 },
    { cx: 244, cy: 18, delay: 1.4 },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex w-full max-w-[320px] items-center justify-center py-1"
    >
      {/* Soft champagne bokeh glow behind white flowers */}
      <div
        className="pointer-events-none absolute inset-x-6 inset-y-0 rounded-full opacity-75"
        style={{
          background:
            "radial-gradient(ellipse 65% 65% at 50% 50%, rgba(223,200,150,0.34) 0%, rgba(233,196,188,0.2) 50%, transparent 75%)",
        }}
      />

      <svg
        viewBox="0 0 280 72"
        className="relative z-10 h-16 w-full max-w-[280px]"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Graceful champagne botanical stems */}
        <path
          d="M28,46 Q92,26 140,36 Q188,26 252,46"
          fill="none"
          stroke="#C9A24B"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        {/* Soft sage botanical leaves */}
        <path d="M72,38 C80,26 94,26 96,35 C86,41 78,41 72,38 Z" fill="#7C8560" opacity="0.58" />
        <path d="M208,38 C200,26 186,26 184,35 C194,41 202,41 208,38 Z" fill="#7C8560" opacity="0.58" />
        <path d="M108,42 C116,52 128,50 130,42 C122,38 114,38 108,42 Z" fill="#7C8560" opacity="0.48" />
        <path d="M172,42 C164,52 152,50 150,42 C158,38 166,38 172,42 Z" fill="#7C8560" opacity="0.48" />

        {/* Central White Floral Cluster (Ivory / White petals + Champagne center) */}
        {[
          { cx: 140, cy: 36, r: 10 },
          { cx: 112, cy: 34, r: 7.2 },
          { cx: 168, cy: 34, r: 7.2 },
        ].map((fl, i) => (
          <g key={i} transform={`translate(${fl.cx}, ${fl.cy})`}>
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <ellipse
                key={angle}
                cx="0"
                cy={-fl.r * 0.65}
                rx={fl.r * 0.44}
                ry={fl.r * 0.68}
                transform={`rotate(${angle})`}
                fill="#FFFFFF"
                stroke="#E9C4BC"
                strokeWidth="0.7"
              />
            ))}
            <circle cx="0" cy="0" r={fl.r * 0.34} fill="#DFC896" />
            <circle cx="0" cy="0" r={fl.r * 0.16} fill="#C9A24B" />
          </g>
        ))}

        {/* Small blush rose buds at outer tips */}
        <circle cx="62" cy="40" r="4.5" fill="#E9C4BC" stroke="#DFC896" strokeWidth="0.8" />
        <circle cx="218" cy="40" r="4.5" fill="#E9C4BC" stroke="#DFC896" strokeWidth="0.8" />

        {/* Twinkling champagne sparkles */}
        {sparkles.map((sp, idx) => (
          <motion.path
            key={idx}
            d={`M${sp.cx},${sp.cy - 6} L${sp.cx + 1.5},${sp.cy - 1.5} L${sp.cx + 6},${sp.cy} L${sp.cx + 1.5},${sp.cy + 1.5} L${sp.cx},${sp.cy + 6} L${sp.cx - 1.5},${sp.cy + 1.5} L${sp.cx - 6},${sp.cy} L${sp.cx - 1.5},${sp.cy - 1.5} Z`}
            fill="#C9A24B"
            animate={
              prefersReduced
                ? { opacity: 0.75 }
                : { opacity: [0.25, 0.95, 0.25], scale: [0.8, 1.15, 0.8] }
            }
            transition={
              prefersReduced
                ? { duration: 0 }
                : {
                    duration: 2.8,
                    delay: sp.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            style={{ transformOrigin: `${sp.cx}px ${sp.cy}px` }}
          />
        ))}
      </svg>
    </div>
  );
}
