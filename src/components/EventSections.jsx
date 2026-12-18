import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import weddingConfig from "../config";
import { SectionShell } from "./SectionShell";
import { PaperCard } from "./PaperCard";
import { ArchFrame } from "./ArchFrame";
import { RevealTitle, RevealDetail } from "./SectionReveal";
import {
  MehndiSceneArt,
  BaratSceneArt,
  WalimaSceneArt,
} from "./EventIllustrations";

const VIEWPORT_ONCE = { once: true, amount: 0.16 };

const EVENT_TABS = [
  { id: "mehndi", label: "Mehndi", targetId: "mehndi-screen", activeBg: "#0F5B45" },
  { id: "barat", label: "Barat", targetId: "barat-screen", activeBg: "#6B1426" },
  { id: "walima", label: "Walima", targetId: "walima-screen", activeBg: "#B6934B" },
];

/**
 * Three compact jump tabs (Mehndi / Barat / Walima)
 */
function EventJumpTabs({ activeId }) {
  const handleJump = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      aria-label="Wedding events navigation"
      className="mb-4 inline-flex items-center gap-1 rounded-full border border-gold/55 bg-burgundy/80 p-1 shadow-[0_6px_18px_rgba(20,4,10,0.4)] backdrop-blur-xs"
    >
      {EVENT_TABS.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleJump(tab.targetId)}
            aria-current={isActive ? "page" : undefined}
            style={isActive ? { backgroundColor: tab.activeBg } : undefined}
            className={`cursor-pointer rounded-full px-3.5 py-1 font-heading text-xs font-semibold tracking-[0.16em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
              isActive
                ? "text-ivory shadow-xs"
                : "text-ivory/80 hover:bg-maroon/60 hover:text-ivory"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}

/**
 * Shared Event Details Block (day, date, time, venue, address, View location button, dress-code swatches)
 */
function EventDetailsBody({ event, accentHex, buttonClassName }) {
  const [showMapHint, setShowMapHint] = useState(false);
  const { ui } = weddingConfig;

  const isPlaceholderLink =
    !event.mapLink ||
    event.mapLink === "[MAP_LINK]" ||
    !event.mapLink.startsWith("http");

  const handleMapClick = (e) => {
    if (isPlaceholderLink) {
      e.preventDefault();
      setShowMapHint(true);
      setTimeout(() => setShowMapHint(false), 3200);
    }
  };

  return (
    <div className="flex flex-col items-center text-center">
      {/* Day & Date */}
      <RevealDetail step={0}>
        <p
          className="font-heading text-sm font-bold tracking-[0.2em] uppercase sm:text-base"
          style={{ color: accentHex }}
        >
          {event.dayOfWeek} &bull; {event.dateDisplay}
        </p>
      </RevealDetail>

      {/* Time, Venue & Address */}
      <RevealDetail step={1} className="mt-4 w-full">
        <div className="space-y-2 rounded-sm border border-gold/40 bg-ivory-deep/45 px-4 py-3.5 text-center">
          <div className="flex flex-col items-center gap-0.5">
            <span className="font-heading text-[10px] font-bold tracking-[0.22em] text-maroon/75 uppercase">
              Time
            </span>
            <span className="font-body text-sm font-medium text-burgundy">
              {event.time}
            </span>
          </div>

          <div className="mx-auto h-[1px] w-16 bg-gold/35" />

          <div className="flex flex-col items-center gap-0.5">
            <span className="font-heading text-[10px] font-bold tracking-[0.22em] text-maroon/75 uppercase">
              Venue &amp; Address
            </span>
            <span className="font-heading text-base font-bold text-burgundy">
              {event.venue}
            </span>
            <span className="font-body text-xs text-burgundy/80">
              {event.address}
            </span>
          </div>
        </div>
      </RevealDetail>

      {/* "View location" Google Maps button */}
      <RevealDetail step={2} className="mt-4 flex flex-col items-center">
        <motion.a
          href={isPlaceholderLink ? "#location-placeholder" : event.mapLink}
          target={isPlaceholderLink ? undefined : "_blank"}
          rel={isPlaceholderLink ? undefined : "noopener noreferrer"}
          onClick={handleMapClick}
          whileHover={{ y: -1.5 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2 }}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold px-5 py-2 font-heading text-xs font-semibold tracking-[0.2em] uppercase shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory ${buttonClassName}`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 17.5s5.5-4.7 5.5-9.2a5.5 5.5 0 10-11 0c0 4.5 5.5 9.2 5.5 9.2z" />
            <circle cx="10" cy="8.3" r="1.9" />
          </svg>
          <span>{ui.openMapLabel}</span>
        </motion.a>

        {showMapHint && (
          <p
            role="status"
            className="mt-2 font-body text-[11px] italic text-maroon/80"
          >
            {ui.mapPlaceholderNotice}
          </p>
        )}
      </RevealDetail>

      {/* Dress-Code Color Suggestion */}
      <RevealDetail step={3} className="mt-5 w-full border-t border-gold/35 pt-4">
        <p className="font-heading text-[11px] font-bold tracking-[0.22em] text-maroon/80 uppercase">
          Dress Code &bull; {event.dressCode.title}
        </p>
        <p className="mx-auto mt-1 max-w-[34ch] font-body text-xs leading-relaxed text-burgundy/80">
          {event.dressCode.description}
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
          {event.dressCode.swatches.map((swatch) => (
            <div key={swatch.name} className="flex flex-col items-center gap-1">
              <span
                aria-hidden="true"
                className="h-6 w-6 rounded-full border border-gold/80 shadow-xs"
                style={{ backgroundColor: swatch.hex }}
              />
              <span className="font-heading text-[10px] font-semibold text-burgundy/80">
                {swatch.name}
              </span>
            </div>
          ))}
        </div>
      </RevealDetail>
    </div>
  );
}

/**
 * 1. MEHNDI SCREEN (25 Dec 2026)
 * Emerald, marigold & pink — vibrant festive spring transition
 */
export function MehndiScreen({ nextId = "barat-screen" }) {
  const prefersReduced = useReducedMotion();
  const event = weddingConfig.events.find((e) => e.id === "mehndi");

  return (
    <SectionShell id="mehndi-screen" nextId={nextId} showGarland>
      <EventJumpTabs activeId="mehndi" />

      {/* Unique Mehndi Transition: lively festive spring-up */}
      <motion.div
        initial={
          prefersReduced
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 26, scale: 0.94 }
        }
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{
          duration: prefersReduced ? 0 : 0.7,
          delay: prefersReduced ? 0 : 0.14,
          ease: [0.18, 0.96, 0.36, 1],
        }}
        className="w-full"
      >
        <PaperCard>
          <div className="relative flex flex-col items-center px-1 py-2 text-center">
            {/* Festive emerald/marigold/pink top accent bar */}
            <div
              aria-hidden="true"
              className="mb-3 flex items-center justify-center gap-2"
            >
              <span className="h-2 w-2 rounded-full bg-emerald" />
              <span className="h-2.5 w-2.5 rounded-full bg-marigold" />
              <span className="h-2 w-2 rounded-full bg-[#D84A7A]" />
            </div>

            <RevealTitle>
              <h2 className="font-script text-5xl leading-tight text-emerald sm:text-[3.5rem]">
                {event.name}
              </h2>
              <p className="mt-0.5 font-heading text-xs font-semibold tracking-[0.16em] text-[#B83260] uppercase">
                {event.subtitle}
              </p>
            </RevealTitle>

            {/* Dholki, festive lanterns, marigold string & self-drawing mehndi hand */}
            <MehndiSceneArt />

            <EventDetailsBody
              event={event}
              accentHex="#0F5B45"
              buttonClassName="bg-emerald text-ivory hover:bg-[#0B4635]"
            />
          </div>
        </PaperCard>
      </motion.div>
    </SectionShell>
  );
}

/**
 * 2. BARAT SCREEN (26 Dec 2026)
 * Maroon & antique gold — regal stately entrance inside Royal Mughal Arch
 */
export function BaratScreen({ nextId = "walima-screen" }) {
  const prefersReduced = useReducedMotion();
  const event = weddingConfig.events.find((e) => e.id === "barat");

  return (
    <SectionShell id="barat-screen" nextId={nextId} showGarland>
      <EventJumpTabs activeId="barat" />

      {/* Unique Barat Transition: stately royal scale & golden aura entrance */}
      <motion.div
        initial={
          prefersReduced
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.95, y: 16 }
        }
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{
          duration: prefersReduced ? 0 : 0.85,
          delay: prefersReduced ? 0 : 0.16,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="w-full"
      >
        <PaperCard>
          <ArchFrame strokeColor="#C9A24B" accentColor="#6B1426">
            <div className="flex flex-col items-center px-1 py-1 text-center">
              <RevealTitle>
                <h2 className="font-script text-5xl leading-tight text-maroon sm:text-[3.5rem]">
                  {event.name}
                </h2>
                <p className="mt-0.5 font-heading text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                  {event.subtitle}
                </p>
              </RevealTitle>

              {/* Royal chandelier glow, entering doli silhouette, diyas & rose petals */}
              <BaratSceneArt />

              <EventDetailsBody
                event={event}
                accentHex="#6B1426"
                buttonClassName="bg-maroon text-ivory hover:bg-burgundy"
              />
            </div>
          </ArchFrame>
        </PaperCard>
      </motion.div>
    </SectionShell>
  );
}

/**
 * 3. WALIMA SCREEN (27 Dec 2026)
 * Ivory, champagne & blush — serene airy float transition
 */
export function WalimaScreen({ nextId }) {
  const prefersReduced = useReducedMotion();
  const event = weddingConfig.events.find((e) => e.id === "walima");

  return (
    <SectionShell id="walima-screen" nextId={nextId} showGarland={false}>
      <EventJumpTabs activeId="walima" />

      {/* Unique Walima Transition: calm, airy vertical float & soft fade */}
      <motion.div
        initial={
          prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{
          duration: prefersReduced ? 0 : 0.95,
          delay: prefersReduced ? 0 : 0.18,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        className="w-full"
      >
        <PaperCard>
          <div className="relative rounded-xs border border-[#DFC896]/75 bg-gradient-to-b from-[#FFFDF9]/85 via-[#F6F0E4]/65 to-[#F3E4DE]/55 px-3 py-5 text-center sm:px-5">
            <RevealTitle>
              <h2 className="font-script text-5xl leading-tight text-burgundy sm:text-[3.5rem]">
                {event.name}
              </h2>
              <p className="mt-0.5 font-heading text-xs font-semibold tracking-[0.18em] text-sage uppercase">
                {event.subtitle}
              </p>
            </RevealTitle>

            {/* White flowers, soft champagne bokeh & sparkles */}
            <WalimaSceneArt />

            <EventDetailsBody
              event={event}
              accentHex="#7C8560"
              buttonClassName="bg-burgundy/90 text-ivory hover:bg-burgundy"
            />
          </div>
        </PaperCard>
      </motion.div>
    </SectionShell>
  );
}
