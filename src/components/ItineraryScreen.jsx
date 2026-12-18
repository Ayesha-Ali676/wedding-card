import React from "react";
import weddingConfig from "../config";
import { SectionShell } from "./SectionShell";
import { PaperCard } from "./PaperCard";
import { RevealFrame, RevealTitle, RevealDetail } from "./SectionReveal";

function EventDayIcon({ eventName }) {
  const key = eventName.toLowerCase();

  if (key === "mehndi") {
    /* Marigold & henna blossom icon */
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
        <circle cx="12" cy="12" r="4" fill="#F2A20C" />
        <path
          d="M12 2.5 C14 6 14 8 12 8 C10 8 10 6 12 2.5 Z M12 21.5 C14 18 14 16 12 16 C10 16 10 18 12 21.5 Z M2.5 12 C6 10 8 10 8 12 C8 14 6 14 2.5 12 Z M21.5 12 C18 10 16 10 16 12 C16 14 18 14 21.5 12 Z"
          fill="#0F5B45"
        />
      </svg>
    );
  }

  if (key === "barat") {
    /* Mughal dome & royal arch icon */
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="#C9A24B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3 L12 5" />
        <path
          d="M5 12 C5 8 9 7 12 5 C15 7 19 8 19 12 Z"
          fill="#6B1426"
        />
        <path d="M6 12 L6 20 L18 20 L18 12" />
        <path d="M9.5 20 L9.5 15.5 C9.5 14 11 13.5 12 12.5 C13 13.5 14.5 14 14.5 15.5 L14.5 20" />
      </svg>
    );
  }

  /* Walima: champagne floral star icon */
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d="M12 2.5 L14.2 9.8 L21.5 12 L14.2 14.2 L12 21.5 L9.8 14.2 L2.5 12 L9.8 9.8 Z"
        fill="#E9C4BC"
        stroke="#C9A24B"
        strokeWidth="1.2"
      />
      <circle cx="12" cy="12" r="2.2" fill="#7C8560" />
    </svg>
  );
}

/**
 * ItineraryScreen
 * Wedding weekend timeline with bespoke icons for Mehndi, Barat, and Walima.
 * All dates, times, venues, and descriptions come strictly from src/config.js.
 */
export function ItineraryScreen({ nextId = "rsvp-screen", nextLabel }) {
  const { itinerary } = weddingConfig;

  return (
    <SectionShell
      id="itinerary-screen"
      nextId={nextId}
      nextLabel={nextLabel}
      showGarland
    >
      <RevealFrame className="w-full">
        <PaperCard>
          <div className="flex flex-col items-center px-1 py-2 text-center">
            <RevealTitle>
              <p className="font-heading text-xs font-semibold tracking-[0.26em] text-maroon/80 uppercase">
                Three Days of Celebration
              </p>
              <h2 className="mt-1 font-script text-5xl leading-tight text-maroon sm:text-[3.3rem]">
                {itinerary.heading}
              </h2>
              <p className="mx-auto mt-1 max-w-[34ch] font-body text-xs text-burgundy/75">
                {itinerary.subheading}
              </p>
            </RevealTitle>

            {/* Vertical Timeline */}
            <div className="relative mt-6 w-full text-left">
              {/* Continuous antique gold vertical rail */}
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-5 top-4 w-[1.5px] bg-gradient-to-b from-marigold via-gold to-sage opacity-70"
              />

              <ol className="space-y-4">
                {itinerary.items.map((item, idx) => (
                  <RevealDetail key={item.event} step={idx} className="relative pl-14">
                    {/* Circular icon node on the timeline rail */}
                    <div
                      aria-hidden="true"
                      className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-gold bg-ivory shadow-sm"
                    >
                      <EventDayIcon eventName={item.event} />
                    </div>

                    {/* Timeline card */}
                    <div className="rounded-sm border border-gold/40 bg-ivory-deep/45 px-3.5 py-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-heading text-lg font-bold text-burgundy">
                          {item.event}
                        </h3>
                        <span className="rounded-full border border-gold/55 bg-ivory px-2.5 py-0.5 font-heading text-[11px] font-semibold tracking-wider text-maroon">
                          {item.time}
                        </span>
                      </div>
                      <p className="mt-0.5 font-heading text-xs font-semibold tracking-[0.12em] text-maroon/80 uppercase">
                        {item.day}
                      </p>
                      <p className="mt-1.5 font-body text-xs leading-relaxed text-burgundy/85">
                        {item.detail}
                      </p>
                    </div>
                  </RevealDetail>
                ))}
              </ol>
            </div>
          </div>
        </PaperCard>
      </RevealFrame>
    </SectionShell>
  );
}

export default ItineraryScreen;
