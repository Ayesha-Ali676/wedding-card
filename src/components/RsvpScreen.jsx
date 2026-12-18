import React, { useState } from "react";
import { motion } from "framer-motion";
import weddingConfig from "../config";
import { SectionShell } from "./SectionShell";
import { PaperCard } from "./PaperCard";
import { RevealFrame, RevealTitle, RevealDetail } from "./SectionReveal";

/**
 * RsvpScreen
 * WhatsApp (wa.me) RSVP form — no database required.
 * Collects guest name, number of guests, and selected events (checkboxes),
 * then opens wa.me with a prefilled message targeting config.rsvp.whatsappPhone.
 */
export function RsvpScreen({ nextId = "closing-screen", nextLabel }) {
  const { rsvp, events, couple } = weddingConfig;

  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState(1);
  const [selectedEvents, setSelectedEvents] = useState(() =>
    events.map((e) => e.name)
  );
  const [errorMsg, setErrorMsg] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const toggleEvent = (eventName) => {
    setErrorMsg("");
    setSelectedEvents((prev) =>
      prev.includes(eventName)
        ? prev.filter((item) => item !== eventName)
        : [...prev, eventName]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = guestName.trim();

    if (!trimmedName) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (selectedEvents.length === 0) {
      setErrorMsg("Please select at least one event you plan to attend.");
      return;
    }

    setErrorMsg("");

    const messageLines = [
      `Assalamu Alaikum! RSVP for ${couple.groom.shortName} & ${couple.bride.shortName}'s Wedding:`,
      `Name: ${trimmedName}`,
      `Number of Guests: ${guestCount}`,
      `Events Attending: ${selectedEvents.join(", ")}`,
    ];
    const encodedText = encodeURIComponent(messageLines.join("\n"));

    // Extract digits from config phone; if still placeholder "[WHATSAPP_PHONE]", open wa.me/?text=...
    const cleanDigits = String(rsvp.whatsappPhone || "").replace(/\D/g, "");
    const whatsappUrl = cleanDigits
      ? `https://wa.me/${cleanDigits}?text=${encodedText}`
      : `https://wa.me/?text=${encodedText}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setStatusMsg(
      cleanDigits
        ? "Opening WhatsApp with your RSVP message."
        : "Opening WhatsApp with your prefilled RSVP (add your number in src/config.js to auto-select the recipient)."
    );
  };

  return (
    <SectionShell
      id="rsvp-screen"
      nextId={nextId}
      nextLabel={nextLabel}
      showGarland
    >
      <RevealFrame className="w-full">
        <PaperCard>
          <div className="flex flex-col items-center px-1 py-2 text-center">
            <RevealTitle>
              <p className="font-heading text-xs font-semibold tracking-[0.26em] text-maroon/80 uppercase">
                RSVP
              </p>
              <h2 className="mt-1 font-script text-5xl leading-tight text-maroon sm:text-[3.3rem]">
                {rsvp.heading}
              </h2>
              <p className="mx-auto mt-1 max-w-[34ch] font-body text-xs leading-relaxed text-burgundy/80">
                {rsvp.subheading}
              </p>
            </RevealTitle>

            <RevealDetail step={0} className="mt-5 w-full text-left">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Guest Name */}
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block font-heading text-xs font-bold tracking-[0.18em] text-burgundy uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (errorMsg) setErrorMsg("");
                    }}
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full rounded-sm border border-gold/60 bg-ivory px-3.5 py-2.5 font-body text-sm text-burgundy placeholder:text-burgundy/45 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/50"
                  />
                </div>

                {/* Number of Guests */}
                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block font-heading text-xs font-bold tracking-[0.18em] text-burgundy uppercase"
                  >
                    Number of Guests
                  </label>
                  <div className="mt-1.5 flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease number of guests"
                      onClick={() =>
                        setGuestCount((c) => Math.max(1, Number(c) - 1))
                      }
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-gold/60 bg-ivory-deep/60 font-heading text-lg font-bold text-burgundy transition-colors hover:bg-gold/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      −
                    </button>
                    <input
                      id="rsvp-guests"
                      type="number"
                      min={1}
                      max={20}
                      value={guestCount}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        setGuestCount(
                          Number.isNaN(val) ? 1 : Math.min(20, Math.max(1, val))
                        );
                      }}
                      className="h-10 w-20 rounded-sm border border-gold/60 bg-ivory text-center font-heading text-base font-bold text-burgundy tabular-nums focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/50"
                    />
                    <button
                      type="button"
                      aria-label="Increase number of guests"
                      onClick={() =>
                        setGuestCount((c) => Math.min(20, Number(c) + 1))
                      }
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-gold/60 bg-ivory-deep/60 font-heading text-lg font-bold text-burgundy transition-colors hover:bg-gold/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Events Checkboxes */}
                <fieldset>
                  <legend className="block font-heading text-xs font-bold tracking-[0.18em] text-burgundy uppercase">
                    Events You Will Attend
                  </legend>
                  <div className="mt-2 space-y-2">
                    {events.map((ev) => {
                      const checked = selectedEvents.includes(ev.name);
                      return (
                        <label
                          key={ev.id}
                          className={`flex cursor-pointer items-center justify-between gap-3 rounded-sm border px-3 py-2.5 transition-colors ${
                            checked
                              ? "border-gold bg-ivory-deep/75"
                              : "border-gold/35 bg-ivory/60 hover:bg-ivory-deep/40"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleEvent(ev.name)}
                              className="h-4 w-4 accent-[#6B1426]"
                            />
                            <span className="font-heading text-sm font-bold text-burgundy">
                              {ev.name}
                            </span>
                          </span>
                          <span className="font-body text-[11px] text-burgundy/75">
                            {ev.dayOfWeek.slice(0, 3)}, {ev.dateDisplay}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {errorMsg && (
                  <p role="alert" className="font-body text-xs text-maroon">
                    {errorMsg}
                  </p>
                )}

                {statusMsg && (
                  <p
                    role="status"
                    className="font-body text-xs italic text-emerald"
                  >
                    {statusMsg}
                  </p>
                )}

                {/* Submit Button */}
                <div className="pt-1 text-center">
                  <motion.button
                    type="submit"
                    whileHover={{ y: -1.5 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-gold bg-emerald px-5 py-3 font-heading text-xs font-semibold tracking-[0.2em] text-ivory uppercase shadow-[0_8px_18px_rgba(15,91,69,0.3)] transition-colors hover:bg-[#0B4635] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:text-sm"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
                    </svg>
                    <span>{rsvp.submitLabel}</span>
                  </motion.button>
                </div>
              </form>
            </RevealDetail>

            {/* Family Contacts */}
            <RevealDetail step={1} className="mt-6 w-full border-t border-gold/35 pt-4">
              <p className="font-heading text-[11px] font-bold tracking-[0.22em] text-maroon/80 uppercase">
                {rsvp.contactsHeading}
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {rsvp.contacts.map((contact) => (
                  <div
                    key={contact.label}
                    className="rounded-sm border border-gold/35 bg-ivory-deep/40 px-3 py-2 text-center"
                  >
                    <p className="font-heading text-xs font-bold text-burgundy">
                      {contact.label}
                    </p>
                    <p className="mt-0.5 font-body text-xs text-maroon">
                      {contact.phone}
                    </p>
                  </div>
                ))}
              </div>
            </RevealDetail>
          </div>
        </PaperCard>
      </RevealFrame>
    </SectionShell>
  );
}

export default RsvpScreen;
