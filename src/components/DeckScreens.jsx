import React, { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import weddingConfig from "../config";
import { WatercolorCardStage } from "./WatercolorCardStage";
import { CoupleIllustration } from "./CoupleIllustration";
import { WaxSeal } from "./WaxSeal";
import { PetalBurst } from "./PetalBurst";
import { EventThemeDecor } from "./EventThemeDecor";
import { downloadWeddingCalendar } from "../utils/calendarIcs";

const EASE_SOFT = [0.22, 1, 0.36, 1];
const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const DEC_2026_LEADING_BLANKS = 2;
const DEC_2026_DAYS = 31;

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

function StaggerItem({ delay = 0.35, children, className = "" }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReduced ? 0 : 0.5,
        delay: prefersReduced ? 0 : delay,
        ease: EASE_SOFT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * SCREEN 2 (Index 0 after Envelope): BISMILLAH
 */
export function BismillahView({ onNext, isTransitioning }) {
  const prefersReduced = useReducedMotion();
  const { bismillah, images } = weddingConfig;

  return (
    <WatercolorCardStage
      bgImage={images.baratBg}
      overlayStyle="cream"
      showFlorals
      onNext={onNext}
      isTransitioning={isTransitioning}
      stepIndex={0}
      totalSteps={6}
    >
      <div className="my-auto flex w-full flex-col items-center py-4">
        <StaggerItem delay={0.3} className="relative flex w-full flex-col items-center">
          <motion.div
            aria-hidden="true"
            animate={
              prefersReduced
                ? { opacity: 0.55 }
                : { opacity: [0.35, 0.72, 0.4], scale: [0.96, 1.05, 0.96] }
            }
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
            }
            className="pointer-events-none absolute -inset-x-4 -inset-y-5 rounded-full"
            style={{
              background:
                "radial-gradient(ellipse 68% 58% at 50% 50%, rgba(242,162,12,0.24) 0%, rgba(201,162,75,0.14) 45%, transparent 74%)",
            }}
          />
          <p
            dir="rtl"
            lang="ar"
            className="relative z-10 font-arabic text-[2.05rem] leading-[1.9] text-burgundy sm:text-[2.6rem]"
            style={{ textShadow: "0 0 18px rgba(201, 162, 75, 0.4)" }}
          >
            {bismillah.arabic}
          </p>
        </StaggerItem>

        <StaggerItem delay={0.46}>
          <p className="mt-4 max-w-[30ch] font-heading text-lg font-medium italic leading-snug text-maroon sm:text-xl">
            {bismillah.translation}
          </p>
        </StaggerItem>

        <StaggerItem delay={0.58} className="my-5 flex w-36 items-center justify-center gap-2.5">
          <span className="h-[1px] flex-1 bg-gold/65" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className="h-[1px] flex-1 bg-gold/65" />
        </StaggerItem>

        <StaggerItem delay={0.68}>
          <p className="max-w-[32ch] font-body text-sm leading-relaxed text-burgundy/85 sm:text-[0.95rem]">
            {bismillah.blessing}
          </p>
        </StaggerItem>
      </div>
    </WatercolorCardStage>
  );
}

/**
 * SCREEN 3 (Index 1): COUPLE NAMES + LIVE COUNTDOWN + DEC 2026 CALENDAR
 */
export function CoupleView({ onBack, onNext, isTransitioning }) {
  const prefersReduced = useReducedMotion();
  const { couple, countdown, images } = weddingConfig;
  const [subTab, setSubTab] = useState("couple");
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

  const highlightMap = useMemo(() => {
    const map = new Map();
    countdown.highlightedDates.forEach((d) => map.set(d.day, d));
    return map;
  }, [countdown.highlightedDates]);

  const calendarCells = useMemo(() => {
    const cells = [];
    for (let i = 0; i < DEC_2026_LEADING_BLANKS; i += 1) cells.push(null);
    for (let day = 1; day <= DEC_2026_DAYS; day += 1) cells.push(day);
    return cells;
  }, []);

  const handleDownload = () => {
    downloadWeddingCalendar();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2400);
  };

  return (
    <WatercolorCardStage
      bgImage={images.mehndiBg}
      overlayStyle="cream"
      showFlorals
      onBack={onBack}
      onNext={onNext}
      isTransitioning={isTransitioning}
      stepIndex={1}
      totalSteps={6}
    >
      <div className="mb-3 inline-flex rounded-full border border-gold/55 bg-cream/90 p-0.5 shadow-xs">
        {[
          { id: "couple", label: "The Couple" },
          { id: "calendar", label: "Dec 2026 Calendar" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`cursor-pointer rounded-full px-3.5 py-1 font-heading text-[11px] font-bold tracking-[0.16em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              subTab === tab.id
                ? "bg-maroon text-ivory"
                : "text-burgundy/80 hover:text-maroon"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subTab === "couple" ? (
        <div className="my-auto flex w-full flex-col items-center">
          <CoupleIllustration
            src={images.balconyCouple}
            alt="Illustrated bride and groom on a Mughal balcony"
            variant="portrait"
            washColor="rgba(233, 196, 188, 0.45)"
            sizeClass="h-28 w-28 sm:h-32 sm:w-32"
            delay={0.28}
          />

          <motion.h2
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { clipPath: "inset(0 100% 0 0)", opacity: 0.4 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { clipPath: "inset(0 0% 0 0)", opacity: 1 }
            }
            transition={{
              duration: prefersReduced ? 0 : 1.0,
              delay: prefersReduced ? 0 : 0.4,
              ease: [0.35, 0.08, 0.25, 1],
            }}
            className="mt-1 font-script text-[2.1rem] leading-[1.2] text-maroon sm:text-[2.6rem]"
          >
            {couple.groom.fullName}
          </motion.h2>
          <StaggerItem delay={0.55}>
            <p className="font-heading text-xs font-semibold tracking-[0.16em] text-burgundy/80 uppercase sm:text-sm">
              {couple.groom.relationLine}{" "}
              <span className="text-burgundy">{couple.groom.parentName}</span>
            </p>
          </StaggerItem>

          <StaggerItem delay={0.62} className="my-2 flex w-32 items-center justify-center gap-2.5">
            <span className="h-[1px] flex-1 bg-gold/60" />
            <span className="font-script text-3xl leading-none text-gold">&amp;</span>
            <span className="h-[1px] flex-1 bg-gold/60" />
          </StaggerItem>

          <motion.h2
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { clipPath: "inset(0 100% 0 0)", opacity: 0.4 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { clipPath: "inset(0 0% 0 0)", opacity: 1 }
            }
            transition={{
              duration: prefersReduced ? 0 : 0.9,
              delay: prefersReduced ? 0 : 0.7,
              ease: [0.35, 0.08, 0.25, 1],
            }}
            className="font-script text-[2.1rem] leading-[1.2] text-maroon sm:text-[2.6rem]"
          >
            {couple.bride.fullName}
          </motion.h2>
          <StaggerItem delay={0.82}>
            <p className="font-heading text-xs font-semibold tracking-[0.16em] text-burgundy/80 uppercase sm:text-sm">
              {couple.bride.relationLine}{" "}
              <span className="text-burgundy">{couple.bride.parentName}</span>
            </p>
          </StaggerItem>

          <StaggerItem delay={0.9} className="mt-4 w-full border-t border-gold/35 pt-3">
            <p className="font-heading text-[10px] font-bold tracking-[0.2em] text-maroon/80 uppercase">
              {countdown.subheading}
            </p>
            {remaining.passed ? (
              <p className="mt-1 font-script text-3xl text-maroon">
                {countdown.passedMessage}
              </p>
            ) : (
              <div className="mt-2 grid grid-cols-4 gap-1.5 sm:gap-2">
                {[
                  { label: "Days", val: remaining.days },
                  { label: "Hours", val: remaining.hours },
                  { label: "Mins", val: remaining.minutes },
                  { label: "Secs", val: remaining.seconds },
                ].map((u) => (
                  <div
                    key={u.label}
                    className="rounded-xs border border-gold/45 bg-ivory/80 py-1.5"
                  >
                    <p className="font-heading text-lg font-bold leading-none text-burgundy tabular-nums sm:text-xl">
                      {String(u.val).padStart(2, "0")}
                    </p>
                    <p className="mt-0.5 font-heading text-[9px] font-bold tracking-[0.14em] text-maroon/80 uppercase">
                      {u.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </StaggerItem>
        </div>
      ) : (
        <div className="my-auto flex w-full flex-col items-center">
          <h2 className="font-script text-4xl text-maroon sm:text-5xl">
            {countdown.heading}
          </h2>
          <p className="mt-0.5 font-heading text-xs font-bold tracking-[0.22em] text-burgundy uppercase">
            {countdown.calendarTitle}
          </p>

          <div className="mt-3 w-full rounded-xs border border-gold/45 bg-ivory/75 px-3 py-3">
            <div className="grid grid-cols-7 gap-1 border-b border-gold/30 pb-1.5">
              {WEEKDAYS.map((wd, idx) => (
                <span
                  key={idx}
                  className="font-heading text-[11px] font-bold text-maroon/80"
                >
                  {wd}
                </span>
              ))}
            </div>

            <div className="mt-2 grid grid-cols-7 gap-y-1">
              {calendarCells.map((day, idx) => {
                if (day === null) return <span key={`e-${idx}`} />;
                const match = highlightMap.get(day);
                if (!match) {
                  return (
                    <span
                      key={day}
                      className="flex h-7 items-center justify-center font-body text-xs text-burgundy/80"
                    >
                      {day}
                    </span>
                  );
                }
                return (
                  <div
                    key={day}
                    title={`${day} Dec — ${match.label}`}
                    className="relative flex h-7 items-center justify-center"
                  >
                    <span
                      style={{
                        backgroundColor: match.color,
                        boxShadow: `0 0 10px ${match.color}88`,
                      }}
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-gold-light font-heading text-xs font-bold text-ivory"
                    >
                      {day}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-3 border-t border-gold/30 pt-2">
              {countdown.highlightedDates.map((d) => (
                <span
                  key={d.day}
                  className="inline-flex items-center gap-1 font-heading text-[11px] font-bold text-burgundy"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: d.color }}
                  />
                  {d.day} {d.label}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownload}
            className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold bg-maroon px-5 py-2 font-heading text-xs font-bold tracking-[0.18em] text-ivory uppercase shadow-sm transition-colors hover:bg-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span>
              {downloaded ? "Calendar Downloaded" : countdown.addToCalendarLabel}
            </span>
          </button>
        </div>
      )}
    </WatercolorCardStage>
  );
}

/**
 * SCREENS 4, 5, 6 (Indices 2, 3, 4): MEHNDI, BARAT, WALIMA
 * - Transparent-background couple PNG displayed BIG in the card corner
 * - Zero Dress Code section
 * - Clean editorial layout so text and big corner illustration shine without overlap
 */
export function EventView({
  eventId,
  onBack,
  onNext,
  onJumpToEvent,
  isTransitioning,
  stepIndex,
}) {
  const prefersReduced = useReducedMotion();
  const event = weddingConfig.events.find((e) => e.id === eventId);
  const { ui } = weddingConfig;

  const hasValidMapLink =
    Boolean(event.mapLink) && event.mapLink.trim().startsWith("http");

  const overlayByEvent = {
    mehndi: "warm",
    barat: "blush",
    walima: "twilight",
  };

  // Place Barat couple in bottom-right corner; Mehndi & Walima in bottom-left corner
  const isRightCorner = eventId === "barat";

  return (
    <WatercolorCardStage
      bgImage={event.bgImage}
      overlayStyle={overlayByEvent[eventId] || "cream"}
      showFlorals
      onBack={onBack}
      onNext={onNext}
      isTransitioning={isTransitioning}
      stepIndex={stepIndex}
      totalSteps={6}
    >
      <div className="relative flex min-h-[430px] w-full flex-1 flex-col justify-between sm:min-h-[490px]">
        {/* Theme-matched blooming flowers, garlands, lanterns & twinkling lights in whitespace */}
        <EventThemeDecor eventId={eventId} />

        {/* Top Event Switcher Tabs (Mehndi / Barat / Walima) */}
        <div className="relative z-20 flex justify-center">
          <nav
            aria-label="Switch wedding event"
            className="inline-flex items-center gap-1 rounded-full border border-gold/55 bg-cream/90 p-0.5 shadow-xs"
          >
            {weddingConfig.events.map((ev) => {
              const active = ev.id === eventId;
              return (
                <button
                  key={ev.id}
                  type="button"
                  disabled={isTransitioning || active}
                  onClick={() => onJumpToEvent?.(ev.id)}
                  style={active ? { backgroundColor: ev.accentColor } : undefined}
                  className={`cursor-pointer rounded-full px-3 py-1 font-heading text-[11px] font-bold tracking-[0.15em] uppercase transition-colors disabled:cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    active ? "text-ivory" : "text-burgundy/80 hover:text-maroon"
                  }`}
                >
                  {ev.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Main Editorial Split: Event Text + Big Transparent Corner Couple */}
        <div
          className={`mt-4 flex flex-1 flex-col justify-between gap-3 ${
            isRightCorner ? "items-start text-left" : "items-end text-right"
          }`}
        >
          {/* Event Title, Date, Time & Venue */}
          <div className="relative z-20 w-full px-1">
            <StaggerItem delay={0.34}>
              <h2
                className="font-script text-[3.2rem] leading-[1.08] sm:text-[3.9rem]"
                style={{ color: event.accentColor }}
              >
                {event.name}
              </h2>
            </StaggerItem>

            <StaggerItem delay={0.48} className="mt-2">
              <div
                className={`inline-flex items-center gap-3 ${
                  isRightCorner ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <span className="font-heading text-5xl font-semibold leading-none text-burgundy sm:text-[3.4rem]">
                  {event.dayNumber}
                </span>
                <div className="h-9 w-[1px] bg-gold/70" />
                <div className={isRightCorner ? "text-left" : "text-right"}>
                  <p className="font-heading text-xs font-bold tracking-[0.2em] text-maroon uppercase sm:text-sm">
                    {event.monthLabel} 2026
                  </p>
                  <p className="font-heading text-xs font-semibold tracking-[0.14em] text-burgundy/85 uppercase">
                    {event.dayOfWeek}
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem delay={0.6} className="mt-3">
              <div
                className={`inline-flex flex-col gap-1 border-y border-gold/40 py-2.5 ${
                  isRightCorner ? "items-start" : "items-end"
                }`}
              >
                <p className="font-heading text-sm font-semibold tracking-[0.05em] text-burgundy sm:text-base">
                  <span className="text-maroon/80">Time:</span> {event.time}
                </p>
                <p className="font-heading text-sm font-semibold tracking-[0.05em] text-burgundy sm:text-base">
                  <span className="text-maroon/80">Venue:</span> {event.venue}
                </p>
              </div>
            </StaggerItem>

            {/* Map button hidden until valid URL exists in src/config.js */}
            {hasValidMapLink && (
              <StaggerItem delay={0.7} className="mt-3">
                <a
                  href={event.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold bg-maroon px-4 py-1.5 font-heading text-xs font-bold tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-burgundy"
                >
                  <span>{ui.openMapLabel}</span>
                </a>
              </StaggerItem>
            )}
          </div>

          {/* BIG Transparent Couple Illustration Anchored in the Card Corner */}
          <div
            className={`relative mt-auto flex w-full items-end ${
              isRightCorner ? "justify-end" : "justify-start"
            }`}
          >
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1, scale: 1, y: 0 }
                  : {
                      opacity: 0,
                      scale: 0.88,
                      x: isRightCorner ? 24 : -24,
                      y: 16,
                    }
              }
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.72,
                delay: prefersReduced ? 0 : 0.28,
                ease: EASE_SOFT,
              }}
              className="relative flex items-end justify-center"
            >
              {/* Soft circular watercolor wash behind the big corner couple */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 h-44 w-44 rounded-full sm:h-56 sm:w-56"
                style={{
                  background: `radial-gradient(circle, ${event.washColor} 0%, rgba(250,244,236,0.18) 62%, transparent 76%)`,
                }}
              />

              {/* Gentle floating transparent PNG — NEVER stretched or cropped */}
              <motion.img
                src={event.coupleImage}
                alt={`Illustrated couple for ${event.name}`}
                animate={prefersReduced ? { y: 0 } : { y: [0, -6, 0] }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
                }
                className={`relative z-10 object-contain drop-shadow-[0_10px_18px_rgba(74,14,28,0.18)] ${
                  eventId === "mehndi"
                    ? "h-52 w-auto max-w-[260px] sm:h-60 sm:max-w-[300px]"
                    : "h-60 w-auto max-w-[235px] sm:h-72 sm:max-w-[270px]"
                }`}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </WatercolorCardStage>
  );
}

/**
 * SCREEN 7 (Index 5): THANK YOU SCREEN ONLY (No RSVP or Itinerary tabs)
 */
export function ThankYouView({ onBack, onReplay, isTransitioning }) {
  const { closing, images } = weddingConfig;

  return (
    <WatercolorCardStage
      bgImage={images.baratBg}
      overlayStyle="cream"
      showFlorals
      onBack={onBack}
      onNext={onReplay}
      nextLabel={closing.replayLabel}
      isTransitioning={isTransitioning}
      stepIndex={5}
      totalSteps={6}
    >
      {/* Celebratory petal burst on final Thank You card */}
      <PetalBurst active />

      <div className="my-auto flex w-full flex-col items-center py-4 text-center">
        <StaggerItem delay={0.3}>
          <p className="font-heading text-xs font-bold tracking-[0.26em] text-maroon/80 uppercase">
            {closing.eyebrow}
          </p>
        </StaggerItem>

        <StaggerItem delay={0.44}>
          <p className="mt-4 max-w-[25ch] font-heading text-2xl font-semibold italic leading-snug text-burgundy sm:text-[1.85rem]">
            {closing.message}
          </p>
        </StaggerItem>

        <StaggerItem delay={0.56} className="my-5 flex w-36 items-center justify-center gap-2.5">
          <span className="h-[1px] flex-1 bg-gold/65" />
          <span className="h-2 w-2 rotate-45 bg-gold" />
          <span className="h-[1px] flex-1 bg-gold/65" />
        </StaggerItem>

        <StaggerItem delay={0.68} className="flex flex-col items-center">
          <p className="font-script text-5xl leading-tight text-maroon sm:text-[3.6rem]">
            {closing.signature}
          </p>
          <p className="mt-1 font-body text-xs text-burgundy/80 sm:text-sm">
            {closing.familiesLine}
          </p>
          <div className="mt-5">
            <WaxSeal size={78} monogram="A & S" />
          </div>
        </StaggerItem>
      </div>
    </WatercolorCardStage>
  );
}
