import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import weddingConfig from "../config";
import { FairyLights } from "./FairyLights";
import { GoldSparks, PetalBurst } from "./PetalBurst";
import { WaxSeal } from "./WaxSeal";

function CrackedWaxSealHalves({ size = 104 }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <motion.div
        initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
        animate={{ x: -46, y: 24, rotate: -28, opacity: 0 }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
        style={{
          clipPath:
            "polygon(0 0, 54% 0, 46% 24%, 56% 48%, 44% 72%, 52% 100%, 0 100%)",
        }}
      >
        <WaxSeal size={size} monogram="A & S" />
      </motion.div>
      <motion.div
        initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
        animate={{ x: 46, y: 26, rotate: 28, opacity: 0 }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
        style={{
          clipPath:
            "polygon(54% 0, 100% 0, 100% 100%, 52% 100%, 44% 72%, 56% 48%, 46% 24%)",
        }}
      >
        <WaxSeal size={size} monogram="A & S" />
      </motion.div>
    </div>
  );
}

/**
 * EnvelopeOpener
 * True edge-to-edge FULL-SCREEN (100dvh x 100vw) deep burgundy envelope
 * with a full-width scalloped Mughal-arch 3D flap, floral corner accents,
 * twinkling fairy lights, and glowing antique-gold "A & S" wax seal button.
 */
export function EnvelopeOpener({ onStartMusic, onOpened }) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState("idle"); // idle | cracking | flap | opening
  const [petalsActive, setPetalsActive] = useState(false);
  const timersRef = useRef([]);

  const { envelope, couple } = weddingConfig;

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleOpen = () => {
    if (stage !== "idle") return;

    // Start background music synchronously inside the same tap gesture
    onStartMusic?.();

    if (prefersReduced) {
      setStage("opening");
      timersRef.current.push(setTimeout(() => onOpened?.(), 260));
      return;
    }

    // 1) Wax seal cracks with gold sparks
    setStage("cracking");

    // 2) Full-screen 3D Mughal-arch flap swings open
    timersRef.current.push(setTimeout(() => setStage("flap"), 500));

    // 3) Marigold & rose petals burst
    timersRef.current.push(setTimeout(() => setPetalsActive(true), 920));

    // 4) Envelope smoothly parts & reveals the 3-card collage hub
    timersRef.current.push(setTimeout(() => setStage("opening"), 1650));
    timersRef.current.push(setTimeout(() => onOpened?.(), 2350));
  };

  const isFlapOpen = stage === "flap" || stage === "opening";
  const isOpening = stage === "opening";

  return (
    <motion.div
      role="region"
      aria-label="Full-screen wedding invitation envelope"
      initial={{ opacity: 1 }}
      animate={{ opacity: isOpening ? 0 : 1, scale: isOpening ? 1.05 : 1 }}
      transition={{ duration: 0.7, ease: [0.42, 0, 0.58, 1] }}
      style={{ perspective: "1600px" }}
      className="fixed inset-0 z-30 h-[100dvh] w-full overflow-hidden bg-burgundy"
    >
      {/* Twinkling fairy lights draped along the very top */}
      <FairyLights />

      {/* Celebratory petal burst on open */}
      <PetalBurst active={petalsActive} />

      {/* FULL-SCREEN Envelope Interior & Pocket Folds */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="fsEnvLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6D1528" />
            <stop offset="100%" stopColor="#430B18" />
          </linearGradient>
          <linearGradient id="fsEnvRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#661325" />
            <stop offset="100%" stopColor="#3E0A16" />
          </linearGradient>
          <linearGradient id="fsEnvBottom" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#5D1122" />
            <stop offset="100%" stopColor="#320711" />
          </linearGradient>
        </defs>

        {/* Left full-screen fold */}
        <polygon points="0,0 505,530 0,1000" fill="url(#fsEnvLeft)" />
        {/* Right full-screen fold */}
        <polygon points="1000,0 495,530 1000,1000" fill="url(#fsEnvRight)" />
        {/* Bottom full-screen pocket fold */}
        <polygon points="0,1000 500,490 1000,1000" fill="url(#fsEnvBottom)" />

        {/* Antique gold seam piping */}
        <path
          d="M0,1000 L500,490 L1000,1000"
          fill="none"
          stroke="#C9A24B"
          strokeOpacity="0.55"
          strokeWidth="2.4"
        />
        <path
          d="M0,0 L430,455 M1000,0 L570,455"
          fill="none"
          stroke="#C9A24B"
          strokeOpacity="0.3"
          strokeWidth="1.6"
        />
      </svg>

      {/* Subtle gold inner frame inset along screen perimeter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-10 border border-gold/35 sm:inset-5"
      />

      {/* Transparent burgundy watercolor floral corners framing the full-screen envelope */}
      <img
        aria-hidden="true"
        src="/images/decor/barat-peony-corner.png"
        alt=""
        className="pointer-events-none absolute -right-2 -top-2 z-15 h-32 w-32 object-contain opacity-85 sm:h-44 sm:w-44 md:h-52 md:w-52"
      />
      <img
        aria-hidden="true"
        src="/images/decor/barat-peony-corner.png"
        alt=""
        className="pointer-events-none absolute -bottom-2 -left-2 z-15 h-32 w-32 rotate-180 object-contain opacity-85 sm:h-44 sm:w-44 md:h-52 md:w-52"
      />

      {/* FULL-SCREEN 3D Scalloped Mughal-Arch Top Flap */}
      <motion.div
        initial={{ rotateX: 0 }}
        animate={{ rotateX: isFlapOpen ? 176 : 0 }}
        transition={{ duration: 0.9, ease: [0.34, 1.04, 0.52, 1] }}
        style={{
          transformOrigin: "top center",
          transformStyle: "preserve-3d",
        }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[56dvh] w-full"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 560"
          preserveAspectRatio="none"
          className="h-full w-full drop-shadow-[0_18px_36px_rgba(14,2,6,0.68)]"
        >
          <defs>
            <linearGradient id="fsFlapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#75172B" />
              <stop offset="62%" stopColor="#561020" />
              <stop offset="100%" stopColor="#3F0A17" />
            </linearGradient>
          </defs>

          {/* Sweeping Mughal-arch flap across the entire viewport width */}
          <path
            d="M0,0 L1000,0 L1000,82 C952,96 920,148 874,180 C820,218 784,214 736,262 C688,310 656,326 604,380 C556,430 526,466 500,536 C474,466 444,430 396,380 C344,326 312,310 264,262 C216,214 180,218 126,180 C80,148 48,96 0,82 Z"
            fill="url(#fsFlapGrad)"
            stroke="#C9A24B"
            strokeOpacity="0.78"
            strokeWidth="2.8"
          />

          {/* Inner delicate gold arch filigree line */}
          <path
            d="M28,24 L972,24 M26,92 C72,110 104,154 148,184 C198,218 232,218 280,264 C328,310 360,328 408,378 C452,424 478,454 500,506 C522,454 548,424 592,378 C640,328 672,310 720,264 C768,218 802,218 852,184 C896,154 928,110 974,92"
            fill="none"
            stroke="#C9A24B"
            strokeOpacity="0.42"
            strokeWidth="1.5"
          />
        </svg>

        {/* Guest greeting & glowing "Aftab & Saba Wedding" title on the top flap */}
        <div className="absolute inset-x-0 top-[13dvh] flex flex-col items-center px-6 text-center">
          {/* Soft breathing golden glow aura behind top title */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReduced
                ? { opacity: 0.55 }
                : { opacity: [0.35, 0.78, 0.35], scale: [0.96, 1.08, 0.96] }
            }
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
            }
            className="pointer-events-none absolute -inset-x-6 -inset-y-4 mx-auto max-w-lg rounded-full"
            style={{
              background:
                "radial-gradient(ellipse 68% 60% at 50% 50%, rgba(242,162,12,0.34) 0%, rgba(201,162,75,0.16) 52%, transparent 76%)",
            }}
          />
          <p
            className="relative z-10 font-heading text-xs font-semibold tracking-[0.34em] text-gold-light uppercase sm:text-sm"
            style={{
              textShadow: "0 0 14px rgba(201, 162, 75, 0.55)",
            }}
          >
            {envelope.eyebrow}
          </p>
          <h1
            className="relative z-10 mt-2 font-script text-[2.95rem] leading-tight text-gold-light sm:text-6xl"
            style={{
              textShadow:
                "0 0 24px rgba(242, 162, 12, 0.75), 0 0 9px rgba(255, 244, 210, 0.6)",
            }}
          >
            <span className="font-heading text-[1.02em] font-bold tracking-tight">
              A
            </span>
            {envelope.coupleLine.slice(1)}
          </h1>
          <p
            className="relative z-10 mt-2.5 font-heading text-base font-bold tracking-[0.26em] text-ivory uppercase lining-nums sm:text-xl"
            style={{
              textShadow:
                "0 0 18px rgba(242, 162, 12, 0.75), 0 0 6px rgba(255, 244, 210, 0.55)",
            }}
          >
            {weddingConfig.meta.weddingWeekendLabel}
          </p>
        </div>
      </motion.div>

      {/* Center Interactive Gold Wax Seal Button with Left & Right Blinking Arrows */}
      <div className="absolute left-1/2 top-[53dvh] z-30 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-4 sm:gap-6">
        {/* Left Blinking Arrow pointing RIGHT toward the seal */}
        {stage === "idle" && (
          <motion.button
            type="button"
            onClick={handleOpen}
            aria-label={envelope.sealAriaLabel}
            animate={
              prefersReduced
                ? { opacity: 0.9 }
                : { opacity: [0.12, 1, 0.12], x: [-5, 4, -5] }
            }
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 1.25, repeat: Infinity, ease: "easeInOut" }
            }
            className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(242,162,12,0.5) 0%, transparent 72%)",
              }}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 28 28"
              className="relative z-10 h-8 w-8 text-gold-light drop-shadow-[0_0_12px_rgba(242,162,12,0.95)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 6 L17 14 L9 22" />
              <path d="M15.5 8.5 L21 14 L15.5 19.5" opacity="0.72" />
            </svg>
          </motion.button>
        )}

        {/* Center Wax Seal */}
        <div className="relative flex items-center justify-center">
          {stage === "idle" && (
            <motion.div
              aria-hidden="true"
              animate={
                prefersReduced
                  ? { opacity: 0.55 }
                  : { opacity: [0.38, 0.85, 0.38], scale: [0.94, 1.15, 0.94] }
              }
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
              }
              className="pointer-events-none absolute -inset-6 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(242,162,12,0.6) 0%, rgba(201,162,75,0.3) 45%, transparent 72%)",
              }}
            />
          )}

          <GoldSparks active={stage === "cracking"} />

          {stage === "idle" ? (
            <WaxSeal
              size={108}
              monogram="A & S"
              interactive
              onClick={handleOpen}
              ariaLabel={envelope.sealAriaLabel}
              className="relative z-10"
            />
          ) : stage === "cracking" ? (
            <CrackedWaxSealHalves size={108} />
          ) : null}
        </div>

        {/* Right Blinking Arrow pointing LEFT toward the seal */}
        {stage === "idle" && (
          <motion.button
            type="button"
            onClick={handleOpen}
            aria-label={envelope.sealAriaLabel}
            animate={
              prefersReduced
                ? { opacity: 0.9 }
                : { opacity: [0.12, 1, 0.12], x: [5, -4, 5] }
            }
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 1.25, repeat: Infinity, ease: "easeInOut" }
            }
            className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(242,162,12,0.5) 0%, transparent 72%)",
              }}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 28 28"
              className="relative z-10 h-8 w-8 text-gold-light drop-shadow-[0_0_12px_rgba(242,162,12,0.95)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 6 L11 14 L19 22" />
              <path d="M12.5 8.5 L7 14 L12.5 19.5" opacity="0.72" />
            </svg>
          </motion.button>
        )}
      </div>

      {/* Glowing "Fi Duniya Wa Fil Akhirah" Quote on the Envelope */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={
          stage !== "idle"
            ? { opacity: 0, y: 14 }
            : { opacity: 1, y: 0 }
        }
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="pointer-events-none absolute inset-x-0 bottom-[14dvh] z-25 flex flex-col items-center px-6 text-center"
      >
        {/* Soft breathing golden glow aura */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? { opacity: 0.55 }
              : { opacity: [0.35, 0.78, 0.35], scale: [0.96, 1.08, 0.96] }
          }
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
          }
          className="pointer-events-none absolute -inset-x-6 -inset-y-4 mx-auto max-w-md rounded-full"
          style={{
            background:
              "radial-gradient(ellipse 68% 60% at 50% 50%, rgba(242,162,12,0.34) 0%, rgba(201,162,75,0.16) 52%, transparent 76%)",
          }}
        />
        <p
          className="relative z-10 font-script text-3xl leading-snug text-gold-light sm:text-[2.5rem]"
          style={{
            textShadow:
              "0 0 22px rgba(242, 162, 12, 0.72), 0 0 8px rgba(255, 244, 210, 0.55)",
          }}
        >
          &ldquo;{envelope.duaLine}&rdquo;
        </p>
        <p
          className="relative z-10 mt-1 font-heading text-sm font-semibold italic tracking-[0.14em] text-ivory/95 sm:text-base"
          style={{
            textShadow: "0 0 14px rgba(201, 162, 75, 0.55)",
          }}
        >
          {envelope.duaTranslation}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default EnvelopeOpener;
