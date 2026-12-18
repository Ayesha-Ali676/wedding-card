import React, { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import weddingConfig from "../config";
import { SectionShell } from "./SectionShell";
import { PaperCard } from "./PaperCard";
import { RevealFrame, RevealTitle, RevealDetail } from "./SectionReveal";
import { downloadWeddingCalendar } from "../utils/calendarIcs";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
// December 2026 starts on Tuesday (index 2 in Sun-Sat grid) and has 31 days
const DEC_2026_LEADING_BLANKS = 2;
const DEC_2026_DAYS = 31;

function computeRemaining(targetISO) {
  const targetMs = Date.parse(targetISO);
  const diff = targetMs - Date.now();
  if (Number.isNaN(targetMs) || diff <= 0) {
    return { passed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { passed: false, days, hours, minutes, seconds };
}

/**
 * SaveTheDateScreen
 * - Live countdown (days, hours, minutes, seconds) in +05:00 to Mehndi start time
 * - Torn-paper December 2026 calendar with glowing circles on 25, 26, and 27
 * - "Add to calendar" button downloading an .ics file with all three events
 */
export function SaveTheDateScreen({ nextId, nextLabel }) {
  const prefersReduced = useReducedMotion();
  const { countdown } = weddingConfig;

  const [remaining, setRemaining] = useState(() =>
    computeRemaining(countdown.targetDateISO)
  );
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    const tick = () => setRemaining(computeRemaining(countdown.targetDateISO));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [countdown.targetDateISO]);

  const highlightMap = useMemo(() => {
    const map = new Map();
    countdown.highlightedDates.forEach((item) => {
      map.set(item.day, item);
    });
    return map;
  }, [countdown.highlightedDates]);

  const calendarCells = useMemo(() => {
    const cells = [];
    for (let i = 0; i < DEC_2026_LEADING_BLANKS; i += 1) {
      cells.push(null);
    }
    for (let day = 1; day <= DEC_2026_DAYS; day += 1) {
      cells.push(day);
    }
    return cells;
  }, []);

  const handleDownloadCalendar = () => {
    downloadWeddingCalendar();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2600);
  };

  const countdownUnits = [
    { label: "Days", value: String(remaining.days).padStart(2, "0") },
    { label: "Hours", value: String(remaining.hours).padStart(2, "0") },
    { label: "Minutes", value: String(remaining.minutes).padStart(2, "0") },
    { label: "Seconds", value: String(remaining.seconds).padStart(2, "0") },
  ];

  return (
    <SectionShell
      id="save-the-date-screen"
      nextId={nextId}
      nextLabel={nextLabel}
      showGarland
    >
      {/* Stage 2: Torn-Paper Frame */}
      <RevealFrame className="w-full">
        <PaperCard>
          <div className="flex flex-col items-center px-1 py-2 text-center">
            {/* Stage 3: Title */}
            <RevealTitle className="flex flex-col items-center">
              <p className="font-heading text-xs font-semibold tracking-[0.26em] text-maroon/80 uppercase">
                {countdown.eyebrow}
              </p>
              <h2 className="mt-1 font-script text-5xl leading-tight text-maroon sm:text-[3.4rem]">
                {countdown.heading}
              </h2>
              <p className="mt-1 font-body text-[11px] text-burgundy/75 sm:text-xs">
                {countdown.subheading}
              </p>
            </RevealTitle>

            {/* Stage 4a: Live Countdown (or Celebration Started state) */}
            <RevealDetail step={0} className="mt-5 w-full">
              {remaining.passed ? (
                <div className="rounded-sm border border-gold/65 bg-ivory-deep/65 px-4 py-5">
                  <p className="font-script text-4xl text-maroon sm:text-[2.6rem]">
                    {countdown.passedMessage}
                  </p>
                </div>
              ) : (
                <div>
                  <div
                    role="timer"
                    aria-live="off"
                    className="grid grid-cols-4 gap-2 sm:gap-2.5"
                  >
                    {countdownUnits.map((unit) => (
                      <div
                        key={unit.label}
                        className="flex flex-col items-center justify-center rounded-sm border border-gold/55 bg-ivory-deep/55 px-1.5 py-2.5 shadow-xs sm:py-3"
                      >
                        <span className="font-heading text-2xl font-bold leading-none text-burgundy tabular-nums sm:text-3xl">
                          {unit.value}
                        </span>
                        <span className="mt-1.5 font-heading text-[10px] font-semibold tracking-[0.16em] text-maroon/80 uppercase sm:text-[11px]">
                          {unit.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  {countdown.isTargetTimePlaceholder && (
                    <p className="mt-2 font-body text-[10px] italic text-burgundy/65">
                      {countdown.placeholderTimeNote}
                    </p>
                  )}
                </div>
              )}
            </RevealDetail>

            {/* Ornamental gold divider */}
            <RevealDetail step={1} className="my-5 flex w-40 items-center justify-center gap-2">
              <span className="h-[1px] flex-1 bg-gold/60" />
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              <span className="h-[1px] flex-1 bg-gold/60" />
            </RevealDetail>

            {/* Stage 4b: December 2026 Calendar with Glowing Circles on 25, 26, 27 */}
            <RevealDetail step={2} className="w-full">
              <div className="rounded-sm border border-gold/45 bg-ivory/75 px-3 py-4 sm:px-4">
                <h3 className="font-heading text-lg font-bold tracking-[0.2em] text-burgundy uppercase sm:text-xl">
                  {countdown.calendarTitle}
                </h3>

                {/* Weekday Header */}
                <div className="mt-3 grid grid-cols-7 gap-1 border-b border-gold/30 pb-2">
                  {WEEKDAYS.map((wd, idx) => (
                    <span
                      key={idx}
                      className="font-heading text-xs font-bold tracking-wider text-maroon/75"
                    >
                      {wd}
                    </span>
                  ))}
                </div>

                {/* Days Grid */}
                <div className="mt-2.5 grid grid-cols-7 gap-y-1.5">
                  {calendarCells.map((day, idx) => {
                    if (day === null) {
                      return <span key={`empty-${idx}`} aria-hidden="true" />;
                    }

                    const eventMatch = highlightMap.get(day);
                    if (!eventMatch) {
                      return (
                        <div
                          key={day}
                          className="flex h-8 items-center justify-center font-body text-xs text-burgundy/80 sm:h-9 sm:text-sm"
                        >
                          {day}
                        </div>
                      );
                    }

                    return (
                      <div
                        key={day}
                        aria-label={`${day} December 2026 — ${eventMatch.label}`}
                        title={`${day} December 2026 — ${eventMatch.label}`}
                        className="relative flex h-8 items-center justify-center sm:h-9"
                      >
                        {/* Glowing aura ring around 25, 26, 27 */}
                        <motion.span
                          aria-hidden="true"
                          animate={
                            prefersReduced
                              ? { opacity: 0.65, scale: 1 }
                              : {
                                  opacity: [0.35, 0.85, 0.35],
                                  scale: [0.92, 1.18, 0.92],
                                }
                          }
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : {
                                  duration: 2.6,
                                  delay: (day - 25) * 0.35,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }
                          }
                          style={{
                            background: `radial-gradient(circle, ${eventMatch.color}88 0%, rgba(242,162,12,0.35) 55%, transparent 74%)`,
                          }}
                          className="pointer-events-none absolute h-9 w-9 rounded-full sm:h-10 sm:w-10"
                        />

                        {/* Solid highlighted date circle */}
                        <span
                          style={{
                            backgroundColor: eventMatch.color,
                            boxShadow: `0 0 10px ${eventMatch.color}80`,
                          }}
                          className="relative z-10 inline-flex h-7 w-7 items-center justify-center rounded-full border border-gold-light/85 font-heading text-xs font-bold text-ivory sm:h-8 sm:w-8 sm:text-sm"
                        >
                          {day}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Highlight Legend */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-gold/30 pt-3">
                  {countdown.highlightedDates.map((item) => (
                    <div
                      key={item.day}
                      className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-burgundy"
                    >
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full border border-gold/70"
                        style={{ backgroundColor: item.color }}
                      />
                      <span>
                        {item.day} {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealDetail>

            {/* Stage 4c: "Add to calendar" .ics Download Button */}
            <RevealDetail step={3} className="mt-5">
              <motion.button
                type="button"
                onClick={handleDownloadCalendar}
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold bg-maroon px-5 py-2.5 font-heading text-xs font-semibold tracking-[0.2em] text-ivory uppercase shadow-[0_6px_16px_rgba(74,14,28,0.28)] transition-colors hover:bg-burgundy focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:text-sm"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="h-4 w-4 text-gold-light"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4.5" width="14" height="12.5" rx="1.8" />
                  <line x1="6.5" y1="2.5" x2="6.5" y2="6" />
                  <line x1="13.5" y1="2.5" x2="13.5" y2="6" />
                  <line x1="3" y1="8.5" x2="17" y2="8.5" />
                  <path d="M10 11 v3.5 M8.5 13 l1.5 1.5 l1.5 -1.5" />
                </svg>
                <span>
                  {downloaded
                    ? "Calendar Downloaded"
                    : countdown.addToCalendarLabel}
                </span>
              </motion.button>
            </RevealDetail>
          </div>
        </PaperCard>
      </RevealFrame>
    </SectionShell>
  );
}

export default SaveTheDateScreen;
