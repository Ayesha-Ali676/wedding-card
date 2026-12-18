import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import weddingConfig from "../config";
import { WaxSeal } from "./WaxSeal";
import { PetalBurst } from "./PetalBurst";
import { downloadWeddingCalendar } from "../utils/calendarIcs";

const BLOOM_EASE = [0.22, 1.04, 0.36, 1];

function computeRemaining(targetISO) {
  const targetMs = Date.parse(targetISO);
  const diff = targetMs - Date.now();
  if (Number.isNaN(targetMs) || diff <= 0) {
    return { passed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    passed: false,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

/**
 * Top-corner only decorations tucked strictly into the outer corners
 * so centered titles & details NEVER collide with lanterns, garlands, or roses.
 */
function TopCornerDecor({ eventId, prefersReduced }) {
  const lanternAnim = prefersReduced
    ? { opacity: 0.92, y: 0 }
    : { opacity: 0.95, y: 0, rotate: [-1.8, 1.8, -1.8] };

  const lanternTrans = prefersReduced
    ? { duration: 0 }
    : {
        opacity: { duration: 0.65, delay: 0.2 },
        y: { duration: 0.7, delay: 0.2, ease: BLOOM_EASE },
        rotate: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
      };

  if (eventId === "mehndi") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {/* Top-left draped marigold & jasmine garland */}
        <motion.img
          src="/images/decor/mehndi-garland.png"
          alt=""
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.14, ease: BLOOM_EASE }}
          className="absolute -left-2 -top-2 h-36 w-auto object-contain drop-shadow-md sm:h-48"
        />

        {/* Top-right glowing golden lanterns (bigger, lush golden aura) */}
        <div className="absolute right-1 top-0 flex items-start justify-center sm:right-2">
          <div
            className="pointer-events-none absolute top-4 h-32 w-32 rounded-full opacity-65"
            style={{
              background:
                "radial-gradient(circle, rgba(242,162,12,0.52) 0%, transparent 70%)",
            }}
          />
          <motion.img
            src="/images/decor/golden-lanterns.png"
            alt=""
            initial={prefersReduced ? { opacity: 0.95 } : { opacity: 0, y: -24 }}
            animate={lanternAnim}
            transition={lanternTrans}
            style={{ transformOrigin: "top center" }}
            className="relative h-32 w-auto object-contain drop-shadow-md sm:h-42"
          />
        </div>
      </div>
    );
  }

  if (eventId === "barat") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {/* Top-left glowing golden lanterns (bigger) */}
        <div className="absolute left-1 top-0 flex items-start justify-center sm:left-2">
          <div
            className="pointer-events-none absolute top-4 h-32 w-32 rounded-full opacity-60"
            style={{
              background:
                "radial-gradient(circle, rgba(242,162,12,0.5) 0%, transparent 70%)",
            }}
          />
          <motion.img
            src="/images/decor/golden-lanterns.png"
            alt=""
            initial={prefersReduced ? { opacity: 0.95 } : { opacity: 0, y: -24 }}
            animate={lanternAnim}
            transition={lanternTrans}
            style={{ transformOrigin: "top center" }}
            className="relative h-32 w-auto object-contain drop-shadow-md sm:h-42"
          />
        </div>

        {/* Top-right deep burgundy peony floral corner (bigger) */}
        <motion.img
          src="/images/decor/barat-peony-corner.png"
          alt=""
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.72, x: 14, y: -14 }}
          animate={{ opacity: 0.96, scale: 1, x: 0, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: BLOOM_EASE }}
          className="absolute -right-2 -top-2 h-36 w-auto object-contain drop-shadow-md sm:h-48"
        />

        {/* Lush bottom-left burgundy watercolor floral corner */}
        <motion.img
          src="/images/decor/barat-flowers.png"
          alt=""
          initial={prefersReduced ? { opacity: 0.85 } : { opacity: 0, scale: 0.75 }}
          animate={{ opacity: 0.88, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.35, ease: BLOOM_EASE }}
          className="absolute -bottom-3 -left-3 h-32 w-auto rotate-180 object-contain sm:h-40"
        />
      </div>
    );
  }

  /* WALIMA: Top-left lanterns + Top-right & Bottom-left blush watercolor roses */
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <div className="absolute left-1 top-0 flex items-start justify-center sm:left-2">
        <div
          className="pointer-events-none absolute top-4 h-30 w-30 rounded-full opacity-55"
          style={{
            background:
              "radial-gradient(circle, rgba(232,210,146,0.52) 0%, transparent 70%)",
          }}
        />
        <motion.img
          src="/images/decor/golden-lanterns.png"
          alt=""
          initial={prefersReduced ? { opacity: 0.9 } : { opacity: 0, y: -22 }}
          animate={lanternAnim}
          transition={lanternTrans}
          style={{ transformOrigin: "top center" }}
          className="relative h-30 w-auto object-contain opacity-92 drop-shadow-sm sm:h-40"
        />
      </div>

      {/* Top-right blush watercolor roses & sage leaves (bigger) */}
      <motion.img
        src="/images/decor/walima-roses.png"
        alt=""
        initial={prefersReduced ? { opacity: 0.94 } : { opacity: 0, scale: 0.72, x: 14, y: -14 }}
        animate={{ opacity: 0.96, scale: 1, x: 0, y: 0 }}
        transition={{ duration: 0.75, delay: 0.16, ease: BLOOM_EASE }}
        className="absolute -right-2 -top-2 h-36 w-auto object-contain drop-shadow-sm sm:h-48"
      />

      {/* Bottom-left mirrored blush watercolor roses (bigger) */}
      <motion.img
        src="/images/decor/walima-roses.png"
        alt=""
        initial={prefersReduced ? { opacity: 0.88 } : { opacity: 0, scale: 0.75 }}
        animate={{ opacity: 0.9, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.32, ease: BLOOM_EASE }}
        className="absolute -bottom-2 -left-2 h-32 w-auto rotate-180 object-contain sm:h-42"
      />

      {/* Bottom-right mirrored blush watercolor roses (bigger) */}
      <motion.img
        src="/images/decor/walima-roses.png"
        alt=""
        initial={prefersReduced ? { opacity: 0.88 } : { opacity: 0, scale: 0.75 }}
        animate={{ opacity: 0.9, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.36, ease: BLOOM_EASE }}
        className="absolute -bottom-2 -right-2 h-32 w-auto rotate-90 object-contain sm:h-42"
      />
    </div>
  );
}

/**
 * Professionally balanced lower artwork stage for Mehndi, Barat, and Walima
 */
function EventArtworkStage({ event, prefersReduced }) {
  const floatAnim = prefersReduced ? { y: 0 } : { y: [0, -5, 0] };
  const floatTrans = prefersReduced
    ? { duration: 0 }
    : { duration: 4.8, repeat: Infinity, ease: "easeInOut" };

  if (event.id === "mehndi") {
    return (
      <div className="relative z-20 mt-auto flex w-full items-end justify-between gap-2 px-1 pt-2">
        {/* Left-center: Big transparent Mehndi couple */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.88, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.25, ease: BLOOM_EASE }}
          className="relative flex flex-1 items-end justify-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 h-40 w-40 rounded-full sm:h-48 sm:w-48"
            style={{
              background:
                "radial-gradient(circle, rgba(242,162,12,0.28) 0%, rgba(250,244,236,0.12) 62%, transparent 76%)",
            }}
          />
          <motion.img
            src={event.coupleImage}
            alt="Mehndi couple illustration"
            animate={floatAnim}
            transition={floatTrans}
            className="relative z-10 h-50 w-auto max-w-full object-contain drop-shadow-[0_10px_18px_rgba(74,14,28,0.18)] sm:h-62"
          />
        </motion.div>

        {/* Right: Painted floral tabla stacked cleanly above glowing marigold diyas */}
        <div className="relative flex w-[40%] shrink-0 flex-col items-center justify-end pb-0.5">
          <motion.img
            src="/images/decor/mehndi-tabla.png"
            alt=""
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.75, x: 18 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.38, ease: BLOOM_EASE }}
            className="relative z-10 -mb-2.5 h-24 w-auto object-contain drop-shadow-md sm:h-32"
          />
          <motion.img
            src="/images/decor/mehndi-diyas.png"
            alt=""
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.8, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46, ease: BLOOM_EASE }}
            className="relative z-20 h-16 w-auto object-contain drop-shadow-[0_4px_12px_rgba(242,162,12,0.45)] sm:h-20"
          />
        </div>
      </div>
    );
  }

  if (event.id === "barat") {
    return (
      <div className="relative z-20 mt-auto flex w-full items-end justify-between gap-2 px-2 pt-2">
        {/* Left: Royal golden wedding carriage gliding in */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -32, scale: 0.88 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.34, ease: BLOOM_EASE }}
          className="relative flex w-[46%] items-end justify-center pb-1"
        >
          <img
            src="/images/decor/barat-carriage.png"
            alt=""
            className="h-32 w-auto max-w-full object-contain drop-shadow-[0_8px_14px_rgba(74,14,28,0.2)] sm:h-40"
          />
        </motion.div>

        {/* Right: Big transparent Barat couple standing tall */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.88, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.24, ease: BLOOM_EASE }}
          className="relative flex w-[52%] items-end justify-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 h-48 w-48 rounded-full sm:h-56 sm:w-56"
            style={{
              background:
                "radial-gradient(circle, rgba(233,196,188,0.45) 0%, rgba(201,162,75,0.16) 55%, transparent 74%)",
            }}
          />
          <motion.img
            src={event.coupleImage}
            alt="Barat couple illustration"
            animate={floatAnim}
            transition={floatTrans}
            className="relative z-10 h-56 w-auto max-w-full object-contain drop-shadow-[0_10px_18px_rgba(74,14,28,0.2)] sm:h-68"
          />
        </motion.div>
      </div>
    );
  }

  /* WALIMA: Panoramic centered blush-pink bridal veil train & black tuxedo couple */
  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.78, delay: 0.24, ease: BLOOM_EASE }}
      className="relative z-20 mt-auto flex w-full items-end justify-center px-2 pt-1"
    >
      {/* Soft luminous blush-champagne halo behind the couple */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 h-48 w-64 rounded-full sm:h-56 sm:w-72"
        style={{
          background:
            "radial-gradient(ellipse 65% 60% at 50% 55%, rgba(233,196,188,0.46) 0%, rgba(223,200,150,0.22) 55%, transparent 78%)",
        }}
      />
      <motion.img
        src={event.coupleImage}
        alt="Walima couple illustration"
        animate={floatAnim}
        transition={floatTrans}
        className="relative z-10 h-56 w-auto max-w-[94%] object-contain drop-shadow-[0_10px_20px_rgba(74,14,28,0.16)] sm:h-68"
      />
    </motion.div>
  );
}

/**
 * Full-Screen Zoomed Event Card
 * - Centered middle content with soft luminous golden glow effect
 * - Zero overlap between text, corner lanterns/flowers, artwork, and return pill
 */
function ExpandedEventModal({ event, onClose }) {
  const prefersReduced = useReducedMotion();
  const hasValidMapLink =
    Boolean(event.mapLink) && event.mapLink.trim().startsWith("http");

  const overlayTint =
    event.id === "mehndi"
      ? "linear-gradient(180deg, rgba(250,244,236,0.46) 0%, rgba(250,244,236,0.68) 50%, rgba(246,236,222,0.65) 100%)"
      : event.id === "barat"
        ? "linear-gradient(180deg, rgba(74,14,28,0.28) 0%, rgba(250,244,236,0.68) 48%, rgba(74,14,28,0.34) 100%)"
        : "linear-gradient(180deg, rgba(46,28,54,0.14) 0%, rgba(250,244,236,0.38) 50%, rgba(246,236,230,0.42) 100%)";

  const glowColor =
    event.id === "mehndi"
      ? "rgba(242, 162, 12, 0.34)"
      : event.id === "barat"
        ? "rgba(201, 162, 75, 0.34)"
        : "rgba(233, 196, 188, 0.45)";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${event.name} wedding invitation card`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReduced ? 0.15 : 0.35 }}
      onClick={onClose}
      className="safe-stage-pad fixed inset-0 z-40 flex h-[100dvh] w-full cursor-pointer flex-col items-center justify-center overflow-hidden"
    >
      {/* Full-screen event background image */}
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: prefersReduced ? 0.15 : 0.6, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={event.bgImage}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0" style={{ background: overlayTint }} />
      </motion.div>

      {/* Celebratory petal burst as card zooms out */}
      <PetalBurst active />

      {/* Shared-element zooming watercolor event card (grander proportions) */}
      <motion.div
        layoutId={`event-card-${event.id}`}
        transition={{
          duration: prefersReduced ? 0.2 : 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="watercolor-surface relative z-20 flex h-full max-h-[650px] w-full max-w-[460px] flex-col overflow-hidden rounded-sm border border-gold/75 shadow-[0_28px_68px_rgba(32,6,14,0.48)] sm:max-h-[730px] sm:max-w-[540px]"
      >
        {/* Thin Double Gold Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[7px] z-30 border border-[#D8B49B]/80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[11px] z-30 border border-gold/40"
        />

        {/* Top-Corner Lanterns, Garlands & Roses (bigger & lush) */}
        <TopCornerDecor eventId={event.id} prefersReduced={prefersReduced} />

        {/* Card Interior: Bold Fancy Centered Content in the Middle + Big Lower Artwork Stage */}
        <div className="relative z-20 flex flex-1 flex-col items-center justify-between px-4 pb-3 pt-11 text-center sm:px-6 sm:pb-4 sm:pt-14">
          {/* CENTER-MIDDLE TITLE, BOLD FANCY DATE & ANNOUNCEMENTS WITH LUMINOUS GLOW */}
          <div className="relative my-auto flex w-full flex-col items-center px-6 sm:px-10">
            {/* Soft breathing luminous glow behind centered content */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReduced
                  ? { opacity: 0.7 }
                  : { opacity: [0.5, 0.92, 0.5], scale: [0.95, 1.08, 0.95] }
              }
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
              }
              className="pointer-events-none absolute -inset-x-6 -inset-y-6 -z-10 rounded-full"
              style={{
                background: `radial-gradient(ellipse 70% 62% at 50% 48%, ${glowColor} 0%, rgba(255,248,230,0.28) 52%, transparent 76%)`,
              }}
            />

            {/* Event Name (Large, Fancy Script, Centered & Glowing) */}
            <motion.h2
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.18, ease: BLOOM_EASE }}
              className="font-script text-[3.8rem] leading-[1.02] sm:text-[4.7rem]"
              style={{
                color: event.accentColor,
                textShadow:
                  "0 0 26px rgba(242, 162, 12, 0.5), 0 2px 12px rgba(201, 162, 75, 0.4)",
              }}
            >
              {event.name}
            </motion.h2>

            {/* Ornate gold diamond divider */}
            <motion.div
              aria-hidden="true"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scaleX: 0.4 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="my-2.5 flex w-44 items-center justify-center gap-2.5"
            >
              <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-gold to-gold" />
              <span className="h-2 w-2 rotate-45 bg-gold shadow-[0_0_10px_rgba(242,162,12,0.9)]" />
              <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-gold to-gold" />
            </motion.div>

            {/* Bold, Grand Centered Editorial Date Lockup */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-1 inline-flex items-center justify-center gap-3.5"
            >
              <span className="font-heading text-sm font-bold tracking-[0.22em] text-maroon uppercase sm:text-base">
                {event.dayOfWeek}
              </span>
              <span className="h-9 w-[1.5px] bg-gold/80" />
              <span
                className="font-heading text-5xl font-bold leading-none text-burgundy sm:text-[3.6rem]"
                style={{ textShadow: "0 1px 10px rgba(201, 162, 75, 0.32)" }}
              >
                {event.dayNumber}
              </span>
              <span className="h-9 w-[1.5px] bg-gold/80" />
              <span className="font-heading text-sm font-bold tracking-[0.22em] text-maroon uppercase sm:text-base">
                DEC 2026
              </span>
            </motion.div>

            {/* Fancy Ornate Bold Announcements Plaque (Time & Venue) */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44 }}
              className="relative mt-3.5 w-full max-w-[330px] rounded-xs border border-gold/75 bg-cream/90 px-5 py-3 shadow-[0_6px_22px_rgba(201,162,75,0.28)] backdrop-blur-[2px]"
            >
              {/* Delicate inner double-frame line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[3px] border border-gold/35"
              />
              <p className="relative z-10 font-heading text-base font-bold italic tracking-[0.04em] text-burgundy sm:text-xl">
                <span className="not-italic text-xs font-bold tracking-[0.18em] text-maroon uppercase sm:text-sm">
                  Time:{" "}
                </span>
                {event.time}
              </p>
              <div className="mx-auto my-1.5 h-[1px] w-20 bg-gold/45" />
              <p className="relative z-10 font-heading text-base font-bold italic tracking-[0.04em] text-burgundy sm:text-xl">
                <span className="not-italic text-xs font-bold tracking-[0.18em] text-maroon uppercase sm:text-sm">
                  Venue:{" "}
                </span>
                {event.venue}
              </p>
              {event.address && (
                <p className="relative z-10 mt-1 font-body text-[11px] leading-snug text-burgundy/85 sm:text-xs">
                  {event.address}
                </p>
              )}
            </motion.div>

            {hasValidMapLink && (
              <a
                href={event.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-gold bg-maroon px-4 py-1.5 font-heading text-xs font-bold tracking-[0.18em] text-ivory uppercase"
              >
                {weddingConfig.ui.openMapLabel}
              </a>
            )}
          </div>

          {/* LOWER ARTWORK STAGE (Zero overlap with text or return pill) */}
          <EventArtworkStage event={event} prefersReduced={prefersReduced} />
        </div>
      </motion.div>

      {/* Clean Return Pill OUTSIDE/BELOW the card so it never covers artwork */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.45 }}
        className="pointer-events-none relative z-30 mt-3"
      >
        <span className="inline-block rounded-full border border-gold/65 bg-burgundy/90 px-4 py-1.5 font-heading text-[10px] font-bold tracking-[0.22em] text-ivory uppercase shadow-md backdrop-blur-xs sm:text-[11px]">
          Tap anywhere to return
        </span>
      </motion.div>
    </motion.div>
  );
}

/**
 * InvitationCollage
 * Post-envelope interactive 100dvh wedding gallery:
 * - Bismillah, Couple & Parents, live +05:00 countdown
 * - Interactive 3-card collage (Mehndi, Barat, Walima)
 * - Thank You blessing + Add to Calendar & Replay Invitation
 */
export function InvitationCollage({ onReplay }) {
  const prefersReduced = useReducedMotion();
  const { bismillah, couple, countdown, events, closing } = weddingConfig;
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [downloaded, setDownloaded] = useState(false);
  const [remaining, setRemaining] = useState(() =>
    computeRemaining(countdown.targetDateISO)
  );

  useEffect(() => {
    const tick = () => setRemaining(computeRemaining(countdown.targetDateISO));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [countdown.targetDateISO]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedEventId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const selectedEvent = events.find((e) => e.id === selectedEventId) || null;

  const handleDownloadIcs = () => {
    downloadWeddingCalendar();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2400);
  };

  return (
    <div className="safe-stage-pad relative z-20 flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden">
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: prefersReduced ? 0.15 : 0.7, ease: BLOOM_EASE }}
        className="watercolor-surface relative flex max-h-full w-full max-w-[920px] flex-col overflow-hidden rounded-sm border border-gold/65 shadow-[0_24px_60px_rgba(24,4,10,0.45)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[6px] z-10 border border-[#D8B49B]/75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[10px] z-10 border border-gold/35"
        />

        <img
          aria-hidden="true"
          src="/images/decor/walima-roses.png"
          alt=""
          className="pointer-events-none absolute -right-2 -top-2 z-10 h-24 w-24 object-contain opacity-90 sm:h-32 sm:w-32"
        />
        <img
          aria-hidden="true"
          src="/images/decor/walima-roses.png"
          alt=""
          className="pointer-events-none absolute -bottom-2 -left-2 z-10 h-24 w-24 rotate-180 object-contain opacity-90 sm:h-32 sm:w-32"
        />

        <div className="card-scroll relative z-20 flex flex-1 flex-col items-center justify-between gap-2.5 overflow-y-auto px-4 py-4 text-center sm:gap-3 sm:px-7 sm:py-5">
          {/* 1. Bismillah & Couple Header */}
          <div className="flex flex-col items-center">
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-xl leading-relaxed text-burgundy sm:text-2xl"
              style={{ textShadow: "0 0 14px rgba(201,162,75,0.42)" }}
            >
              {bismillah.arabic}
            </p>
            <p className="font-heading text-[11px] italic text-maroon/85 sm:text-xs">
              {bismillah.translation}
            </p>

            <div className="mt-2 flex flex-col items-center">
              <h1 className="font-script text-[1.95rem] leading-[1.15] text-maroon sm:text-[2.65rem]">
                {couple.groom.fullName}{" "}
                <span className="text-gold">&amp;</span>{" "}
                {couple.bride.fullName}
              </h1>
              <p className="mt-0.5 font-heading text-[10px] font-bold tracking-[0.14em] text-burgundy/80 uppercase sm:text-xs">
                {couple.groom.relationLine} {couple.groom.parentName} &bull;{" "}
                {couple.bride.relationLine} {couple.bride.parentName}
              </p>
            </div>

            <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-gold/55 bg-ivory/85 px-3.5 py-1 shadow-xs">
              {remaining.passed ? (
                <span className="font-heading text-xs font-bold text-maroon">
                  {countdown.passedMessage}
                </span>
              ) : (
                <>
                  <span className="font-heading text-[10px] font-bold tracking-[0.16em] text-maroon/80 uppercase">
                    Countdown
                  </span>
                  <span className="font-heading text-xs font-bold text-burgundy tabular-nums sm:text-sm">
                    {String(remaining.days).padStart(2, "0")}d :{" "}
                    {String(remaining.hours).padStart(2, "0")}h :{" "}
                    {String(remaining.minutes).padStart(2, "0")}m :{" "}
                    {String(remaining.seconds).padStart(2, "0")}s
                  </span>
                </>
              )}
            </div>
          </div>

          {/* 2. Interactive 3-Card Collage (Mehndi • Barat • Walima) */}
          <div className="w-full py-1">
            <p className="mb-2 font-heading text-[10px] font-bold tracking-[0.22em] text-maroon/80 uppercase sm:text-xs">
              Tap an invitation card to view
            </p>

            <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-5">
              {events.map((ev, idx) => (
                <motion.button
                  key={ev.id}
                  type="button"
                  layoutId={`event-card-${ev.id}`}
                  onClick={() => setSelectedEventId(ev.id)}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, y: 18, scale: 0.92 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={prefersReduced ? undefined : { y: -5, scale: 1.03 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={{
                    duration: prefersReduced ? 0.15 : 0.55,
                    delay: prefersReduced ? 0 : 0.12 + idx * 0.1,
                    ease: BLOOM_EASE,
                  }}
                  className="group relative flex aspect-[3/4.2] w-full cursor-pointer flex-col items-center justify-between overflow-hidden rounded-sm border border-gold/70 bg-cream p-2 text-center shadow-[0_10px_24px_rgba(52,10,20,0.22)] transition-shadow hover:shadow-[0_16px_34px_rgba(74,14,28,0.32)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-3"
                >
                  <img
                    src={ev.bgImage}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cream/75 via-cream/55 to-cream/85"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[4px] border border-gold/45"
                  />

                  <div className="relative z-10 flex flex-col items-center pt-0.5">
                    <span
                      className="font-script text-2xl leading-none sm:text-4xl"
                      style={{ color: ev.accentColor }}
                    >
                      {ev.name}
                    </span>
                    <span className="mt-1 font-heading text-[10px] font-bold tracking-[0.14em] text-burgundy uppercase sm:text-xs">
                      {ev.dayNumber} Dec
                    </span>
                  </div>

                  <div className="relative z-10 my-auto flex h-[56%] w-full items-end justify-center">
                    <img
                      src={ev.coupleImage}
                      alt={`${ev.name} couple illustration`}
                      className="h-full w-auto max-w-full object-contain drop-shadow-[0_4px_8px_rgba(74,14,28,0.16)]"
                    />
                  </div>

                  <span className="relative z-10 rounded-full border border-gold/60 bg-maroon/90 px-2.5 py-0.5 font-heading text-[9px] font-bold tracking-[0.16em] text-ivory uppercase sm:px-3 sm:text-[10px]">
                    Open
                  </span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* 3. Warm Thank You Message + Wax Seal & Utility Pills */}
          <div className="flex w-full flex-col items-center border-t border-gold/35 pt-2.5">
            <p className="max-w-[38ch] font-heading text-sm font-semibold italic text-burgundy sm:text-base">
              {closing.message}
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="cursor-pointer rounded-full border border-gold/70 bg-ivory/90 px-3.5 py-1 font-heading text-[10px] font-bold tracking-[0.16em] text-burgundy uppercase shadow-xs transition-colors hover:bg-gold/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-[11px]"
              >
                {downloaded ? "Calendar Saved" : "Add to Calendar"}
              </button>

              <WaxSeal size={34} monogram="A&S" />

              <button
                type="button"
                onClick={onReplay}
                className="cursor-pointer rounded-full border border-gold bg-maroon px-3.5 py-1 font-heading text-[10px] font-bold tracking-[0.16em] text-ivory uppercase shadow-xs transition-colors hover:bg-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-[11px]"
              >
                {closing.replayLabel}
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedEvent && (
          <ExpandedEventModal
            event={selectedEvent}
            onClose={() => setSelectedEventId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default InvitationCollage;
