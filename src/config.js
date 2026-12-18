/**
 * Centralized Wedding Invitation Configuration
 * --------------------------------------------------
 * Edit dates, times, venues, map links, audio path, and WhatsApp/contact numbers here.
 * Map buttons automatically remain hidden until a valid URL (starting with http) is added to mapLink.
 */

export const weddingConfig = {
  meta: {
    siteTitle: "Aftab & Saba — Wedding Invitation",
    monogram: "A & S",
    timezone: "Asia/Karachi",
    utcOffset: "+05:00",
    weddingWeekendLabel: "25 – 27 December 2026",
  },

  images: {
    mehndiBg: "/images/bg-mehndi.jpg",
    baratBg: "/images/bg-barat.jpg",
    walimaBg: "/images/bg-walima.jpg",
    mehndiCouple: "/images/couple-mehndi.png",
    baratCouple: "/images/couple-barat.png",
    walimaCouple: "/images/couple-walima-pink.png",
    balconyCouple: "/images/couple-balcony.jpg",
  },

  couple: {
    groom: {
      fullName: "Mohammad Aftab Iftikhar",
      shortName: "Aftab",
      relationLine: "Son of",
      parentName: "Mr. Iftikhar",
    },
    bride: {
      fullName: "Saba Shakeel",
      shortName: "Saba",
      relationLine: "Daughter of",
      parentName: "Mr. Shakeel",
    },
    invitationLead: "Together with their families",
    invitationRequest:
      "request the honor of your presence and heartfelt prayers as they celebrate the union of",
  },

  bismillah: {
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    translation:
      "In the name of Allah, the Most Gracious, the Most Merciful",
    blessing:
      "With the blessings of Allah and our families, we invite you to the wedding of",
  },

  envelope: {
    eyebrow: "You are invited",
    instruction: "Tap the seal to open",
    coupleLine: "Aftab & Saba Wedding",
    dateLine: "December 2026",
    duaLine: "Fi Duniya Wal Akhirah",
    duaTranslation: "In this world, and the next",
    sealAriaLabel: "Open wedding invitation of Aftab and Saba",
    muteLabel: "Mute background music",
    playLabel: "Play background music",
    audioUnavailableLabel: "Background music file not added yet",
  },

  audio: {
    src: "/music.mp3",
    volume: 0.45,
    loop: true,
  },

  countdown: {
    eyebrow: "Save the Date",
    heading: "Save the Date",
    subheading: "Mehndi Countdown • Pakistan Standard Time (UTC+05:00)",
    targetDateISO: "2026-12-25T20:00:00+05:00",
    passedMessage: "The celebrations have begun",
    addToCalendarLabel: "Add to calendar",
    calendarFileName: "aftab-and-saba-wedding-2026.ics",
    calendarTitle: "December 2026",
    highlightedDates: [
      { day: 25, label: "Mehndi", color: "#F2A20C" },
      { day: 26, label: "Barat", color: "#6B1426" },
      { day: 27, label: "Walima", color: "#0F5B45" },
    ],
  },

  events: [
    {
      id: "mehndi",
      name: "Mehndi",
      subtitle: "Henna, Marigolds & Music",
      dayOfWeek: "Friday",
      dateDisplay: "25 December 2026",
      dayNumber: "25",
      monthLabel: "DECEMBER",
      isoDate: "2026-12-25",
      icsStartISO: "2026-12-25T20:00:00+05:00",
      icsEndISO: "2026-12-26T00:00:00+05:00",
      time: "8:00 PM to 12:00 AM",
      venue: "Home",
      address: "",
      mapLink: "", // Add Google Maps URL here to show the "View location" button
      bgImage: "/images/bg-mehndi.jpg",
      coupleImage: "/images/couple-mehndi.png",
      washColor: "rgba(242, 162, 12, 0.22)",
      accentColor: "#0F5B45",
      dressCode: {
        title: "Vibrant Festive",
        description: "Marigold, emerald, or blush pink festive attire.",
        swatches: [
          { name: "Marigold", hex: "#F2A20C" },
          { name: "Emerald", hex: "#0F5B45" },
          { name: "Blush Pink", hex: "#D84A7A" },
          { name: "Gold", hex: "#C9A24B" },
        ],
      },
    },
    {
      id: "barat",
      name: "Barat",
      subtitle: "The Wedding Ceremony",
      dayOfWeek: "Saturday",
      dateDisplay: "26 December 2026",
      dayNumber: "26",
      monthLabel: "DECEMBER",
      isoDate: "2026-12-26",
      icsStartISO: "2026-12-26T13:00:00+05:00",
      icsEndISO: "2026-12-26T16:00:00+05:00",
      time: "1:00 PM to 4:00 PM",
      venue: "Chand Tara Marquee",
      address: "3P3F+5C3, Lahore - Sargodha Rd, Gulshan E Madina, Sargodha, Pakistan",
      mapLink: "", // Add Google Maps URL here to show the "View location" button
      bgImage: "/images/bg-barat.jpg",
      coupleImage: "/images/couple-barat.png",
      washColor: "rgba(233, 196, 188, 0.42)",
      accentColor: "#6B1426",
      dressCode: {
        title: "Regal Formal",
        description: "Burgundy, maroon, antique gold, or ivory formal wear.",
        swatches: [
          { name: "Burgundy", hex: "#4A0E1C" },
          { name: "Maroon", hex: "#6B1426" },
          { name: "Gold", hex: "#C9A24B" },
          { name: "Ivory", hex: "#F6F0E4" },
        ],
      },
    },
    {
      id: "walima",
      name: "Walima",
      subtitle: "The Wedding Reception",
      dayOfWeek: "Sunday",
      dateDisplay: "27 December 2026",
      dayNumber: "27",
      monthLabel: "DECEMBER",
      isoDate: "2026-12-27",
      icsStartISO: "2026-12-27T13:00:00+05:00",
      icsEndISO: "2026-12-27T16:00:00+05:00",
      time: "1:00 PM to 4:00 PM",
      venue: "Paradise Gold Marquee",
      address: "Near PSO Station, Green Village, West Canal Road, Faisalabad",
      mapLink: "", // Add Google Maps URL here to show the "View location" button
      bgImage: "/images/bg-walima.jpg",
      coupleImage: "/images/couple-walima-pink.png",
      washColor: "rgba(223, 200, 150, 0.36)",
      accentColor: "#7C8560",
      dressCode: {
        title: "Pastel Elegance",
        description: "Ivory, champagne, blush, or soft pastel evening wear.",
        swatches: [
          { name: "Ivory", hex: "#F6F0E4" },
          { name: "Champagne", hex: "#DFC896" },
          { name: "Blush", hex: "#E9C4BC" },
          { name: "Sage", hex: "#7C8560" },
        ],
      },
    },
  ],

  itinerary: {
    heading: "Wedding Itinerary",
    subheading: "Three days of blessings, joy & togetherness",
    items: [
      {
        day: "Friday, 25 Dec 2026",
        event: "Mehndi",
        time: "8:00 PM to 12:00 AM",
        venue: "Home",
      },
      {
        day: "Saturday, 26 Dec 2026",
        event: "Barat",
        time: "1:00 PM to 4:00 PM",
        venue: "Chand Tara Marquee, Sargodha",
      },
      {
        day: "Sunday, 27 Dec 2026",
        event: "Walima",
        time: "1:00 PM to 4:00 PM",
        venue: "Paradise Gold Marquee, Faisalabad",
      },
    ],
  },

  rsvp: {
    heading: "RSVP & Blessings",
    subheading: "Kindly share your attendance via WhatsApp",
    whatsappPhone: "[WHATSAPP_PHONE]",
    submitLabel: "Send RSVP via WhatsApp",
    contactsHeading: "Family Contacts",
    contacts: [
      { label: "Mr. Iftikhar's Family", phone: "[PHONE]" },
      { label: "Mr. Shakeel's Family", phone: "[PHONE]" },
    ],
  },

  closing: {
    eyebrow: "With Gratitude & Duas",
    message:
      "We look forward to your presence and prayers. Jazak Allah Khair.",
    signature: "Aftab & Saba",
    familiesLine: "Families of Mr. Iftikhar & Mr. Shakeel",
    replayLabel: "Replay invitation",
  },

  ui: {
    nextButtonLabel: "Next",
    backButtonLabel: "Back",
    openMapLabel: "View location",
  },
};

export default weddingConfig;
