import weddingConfig from "../config";

function toIcsUtc(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    "T" +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    "Z"
  );
}

function escapeIcsText(value = "") {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/**
 * Generates an RFC 5545 .ics string containing Mehndi, Barat, and Walima
 * anchored in Asia/Karachi (+05:00).
 */
export function buildWeddingIcs() {
  const { couple, events, meta } = weddingConfig;
  const dtStamp = toIcsUtc(new Date());

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aftab & Saba//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeIcsText(`${couple.groom.shortName} & ${couple.bride.shortName} Wedding`)}`,
    `X-WR-TIMEZONE:${meta.timezone}`,
  ];

  events.forEach((ev) => {
    const startDate = new Date(
      ev.icsStartISO || `${ev.isoDate}T19:00:00${meta.utcOffset}`
    );
    const endDate = new Date(
      ev.icsEndISO || `${ev.isoDate}T23:00:00${meta.utcOffset}`
    );

    const summary = `${couple.groom.shortName} & ${couple.bride.shortName} — ${ev.name}`;
    const location = ev.address ? `${ev.venue}, ${ev.address}` : ev.venue;

    const descriptionParts = [
      ev.subtitle,
      `Time: ${ev.time} (${meta.timezone}, UTC${meta.utcOffset})`,
      `Venue: ${ev.venue}`,
      `Dress Code: ${ev.dressCode.title} — ${ev.dressCode.description}`,
    ];
    if (ev.mapLink && ev.mapLink.startsWith("http")) {
      descriptionParts.push(`Map: ${ev.mapLink}`);
    }

    lines.push(
      "BEGIN:VEVENT",
      `UID:${ev.id}-2026@aftab-saba-wedding`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${toIcsUtc(startDate)}`,
      `DTEND:${toIcsUtc(endDate)}`,
      `SUMMARY:${escapeIcsText(summary)}`,
      `LOCATION:${escapeIcsText(location)}`,
      `DESCRIPTION:${escapeIcsText(descriptionParts.join("\n"))}`,
      "END:VEVENT"
    );
  });

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function downloadWeddingCalendar() {
  const icsContent = buildWeddingIcs();
  const blob = new Blob([icsContent], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download =
    weddingConfig.countdown.calendarFileName || "aftab-and-saba-wedding-2026.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
