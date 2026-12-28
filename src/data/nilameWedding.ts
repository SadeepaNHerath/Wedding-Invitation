export type NilameLocale = "en" | "si";

export interface LocalizedText {
  en: string;
  si: string;
}

export interface NilameEventItem {
  id: string;
  time: LocalizedText;
  title: LocalizedText;
  location: LocalizedText;
  note: LocalizedText;
}

export const NILAME_WEDDING = {
  monogram: "T & N",
  defaultGuest: {
    en: "Dear Family & Friends",
    si: "ආදරණීය ඔබ සැමට",
  } satisfies LocalizedText,

  /** Same soundtrack used in the perahera branch ("Kula Gedarin Dumbara Kanduwetiye" — Bandula Wijeweera) */
  audioUrl: "",
  youtubeAudioId: "06aEsz1aYo0",

  bride: {
    firstName: { en: "Thenuki", si: "තේනූකී" },
    fullName: { en: "Thenuki Weerasekara", si: "තේනූකී වීරසේකර" },
    parentsTop: {
      en: "Mr. Chinthaka Weerasekara &",
      si: "චින්තක වීරසේකර මහතා සහ",
    },
    parentsBottom: {
      en: "Mrs. Tharanga Kumarihamy",
      si: "තරංගා කුමාරිහාමි මැතිණියගේ",
    },
    relation: {
      en: "Beloved daughter of",
      si: "ආදරණීය දියණිය",
    },
    phoneDisplay: "071-7088196",
    phoneHref: "tel:+94717088196",
  },
  groom: {
    firstName: { en: "Nipuna", si: "නිපුන" },
    fullName: { en: "Nipuna Rajarathna", si: "නිපුන රාජරත්න" },
    parentsTop: {
      en: "Mr. Ananda Rajarathna &",
      si: "ආනන්ද රාජරත්න මහතා සහ",
    },
    parentsBottom: {
      en: "Mrs. Vijitha Swarnamali",
      si: "විජිතා ස්වර්ණමාලි මැතිණියගේ",
    },
    relation: {
      en: "Beloved son of",
      si: "ආදරණීය පුත්",
    },
    phoneDisplay: "071-6088196",
    phoneHref: "tel:+94716088196",
  },

  whatsappNumber: "94717088196",

  targetIso: "2027-01-11T09:25:00+05:30",
  dateHeadline: {
    en: "Monday, 11 January 2027",
    si: "වර්ෂ 2027 ක් වූ ජනවාරි මස 11 වන දින",
  } satisfies LocalizedText,
  dateShort: {
    en: "11 January 2027",
    si: "2027 . 01 . 11",
  } satisfies LocalizedText,
  dateDots: "11 . 01 . 2027",
  nekathTime: {
    en: "9:25 AM",
    si: "පෙ.ව. 09.25",
  } satisfies LocalizedText,
  nekathNote: {
    en: "(Poruwa Ceremony at 9:25 AM)",
    si: "(පෝරුවේ චාරිත්‍ර පෙ.ව 09.25 ට)",
  } satisfies LocalizedText,
  rsvpDeadline: {
    en: "Kindly reply by 25 December 2026",
    si: "2026 දෙසැම්බර් 25 දිනට පෙර දන්වන්න",
  } satisfies LocalizedText,

  venue: {
    name: {
      en: "Asliya Golden Cassandra Hotel",
      si: "“අසලිය ගෝල්ඩන් කැසෙන්ඩ්‍රා” හෝටලයේ දී",
    },
    area: {
      en: "Dambokka, Kurunegala",
      si: "දම්බොක්ක, කුරුණෑගල",
    },
    address: {
      en: "Katupitiya Road, Dambokka, Kurunegala, Sri Lanka",
      si: "කටුපිටිය පාර, දම්බොක්ක, කුරුණෑගල, ශ්‍රී ලංකාව",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Asliya+Golden+Cassandra+Dambokka+Kurunegala+Sri+Lanka",
    embedQuery: "Asliya Golden Cassandra, Dambokka, Kurunegala, Sri Lanka",
  },

  events: [
    {
      id: "poruwa",
      time: { en: "9:25 AM", si: "පෙ.ව. 09.25" },
      title: { en: "Poruwa Ceremony", si: "පෝරුවේ චාරිත්‍ර" },
      location: { en: "Asliya Golden Cassandra", si: "අසලිය ගෝල්ඩන් කැසෙන්ඩ්‍රා" },
      note: {
        en: "Auspicious Nekath · with Magul Bera drums & Jayamangala Gatha",
        si: "සුබ නැකත · මඟුල් බෙර හා ජයමංගල ගාථා මැද",
      },
    },
    {
      id: "registration",
      time: { en: "10:30 AM", si: "පෙ.ව. 10.30" },
      title: { en: "Oil Lamp & Registration", si: "පහන දැල්වීම සහ ලියාපදිංචිය" },
      location: { en: "Dambokka, Kurunegala", si: "දම්බොක්ක, කුරුණෑගල" },
      note: {
        en: "Blessings with both families and cherished elders",
        si: "දෙපාර්ශ්වයේ වැඩිහිටියන්ගේ ආශිර්වාදය මැද",
      },
    },
    {
      id: "reception",
      time: { en: "12:15 PM", si: "ප.ව. 12.15" },
      title: { en: "Daytime Wedding Reception", si: "දිවා ප්‍රිය සම්භාෂණය" },
      location: { en: "Asliya Golden Cassandra Ballroom", si: "අසලිය ගෝල්ඩන් කැසෙන්ඩ්‍රා ශාලාව" },
      note: {
        en: "Traditional luncheon, cake cutting & celebration",
        si: "සාම්ප්‍රදායික දිවා භෝජනය සහ උත්සවය",
      },
    },
  ] satisfies NilameEventItem[],

  story: [
    {
      year: "2020",
      title: { en: "First Met", si: "පළමු හමුව" },
      caption: {
        en: "A quiet beginning that slowly blossomed into years of laughter and care.",
        si: "නිහඬව ඇරඹුණු හමුවක් ආදරය හා සෙනෙහස පිරි සුන්දර ගමනකට මුලපිරුවා.",
      },
    },
    {
      year: "2023",
      title: { en: "Promises Shared", si: "ආදරයේ පොරොන්දුව" },
      caption: {
        en: "Seasons of quiet evenings, shared dreams, and walking side by side.",
        si: "එකිනෙකාගේ සිහින බෙදාගනිමින් අත්වැල් බැඳගත් සුන්දර කාලය.",
      },
    },
    {
      year: "2026",
      title: { en: "Blessed by Family", si: "පවුල්වල ආශිර්වාදය" },
      caption: {
        en: "With the warm consent of both parents, we chose our auspicious day.",
        si: "දෙමාපියන්ගේ ආශිර්වාදය මැද අපේ සුබ මංගල දිනය තෝරාගත්තා.",
      },
    },
  ],

  ui: {
    dear: { en: "Dear", si: "ආදරණීය" },
    tapSeal: { en: "Tap the seal to open", si: "විවෘත කිරීමට මුද්‍රාව ස්පර්ශ කරන්න" },
    with: { en: "with", si: "සමඟ" },
    cardInvite: {
      en: "In celebration of cherished Sinhala traditions, warmly invite you to the daytime wedding reception at",
      si: "හෙළ කුල සිරිතට අතිනත ගන්නා ප්‍රීතිය නිමිත්තෙන්",
    },
    cardReceptionLine: {
      en: "for the daytime wedding reception of",
      si: "පැවැත්වෙන දිවා ප්‍රිය සම්භාෂණය සඳහා",
    },
    warmInviteEnd: {
      en: "With love and blessings, we warmly invite you!",
      si: "වෙත කෙරෙන සෙනෙහසේ ඇරයුමයි..!!",
    },
    scratchPrompt: {
      en: "Scratch the golden heart to reveal our date",
      si: "සුබ දිනය දැකගැනීමට රන් හදවත සූරන්න",
    },
    revealFallback: { en: "Tap to reveal", si: "දිනය පෙන්වන්න" },
    countingDays: { en: "Until we unite on the Poruwa", si: "සුබ මොහොත උදා වන තෙක්" },
    days: { en: "Days", si: "දින" },
    hours: { en: "Hours", si: "පැය" },
    mins: { en: "Mins", si: "මිනි" },
    secs: { en: "Secs", si: "තත්" },
    howItBegan: { en: "How it began", si: "ඇරඹුම" },
    ourStory: { en: "Our Story", si: "අපේ කතාව" },
    theCelebration: { en: "The Celebration", si: "සුබ නැකත් හා වැඩසටහන" },
    saveCalendar: { en: "Add to Google Calendar", si: "දින දර්ශනයට එක් කරන්න" },
    theVenue: { en: "The Venue", si: "මංගල ශාලාව" },
    openMaps: { en: "Open in Google Maps", si: "Google Maps හි මඟ බලන්න" },
    kindlyReply: { en: "Kindly Reply", si: "කරුණාකර දන්වන්න" },
    rsvp: { en: "Will You Join Us?", si: "ඔබ පැමිණෙනවාද?" },
    fullName: { en: "Full Name", si: "ඔබගේ නම" },
    accepts: { en: "Joyfully Accepts", si: "සතුටින් පැමිණෙමි" },
    declines: { en: "Regretfully Declines", si: "පැමිණීමට නොහැක" },
    guestsLabel: { en: "Guests", si: "අමුත්තන්" },
    blessingPlaceholder: {
      en: "Short blessing for the couple (optional)",
      si: "නව යුවළට සුබ පැතුමක් (අත්‍යවශ්‍ය නොවේ)",
    },
    sendWhatsapp: { en: "Send Reply on WhatsApp", si: "WhatsApp මගින් යවන්න" },
    poruwaFinaleHint: {
      en: "Scroll gently to walk us onto the Poruwa",
      si: "පෝරුව මතට පියවර නගන්නට පහළට යන්න",
    },
    poruwaFinaleTitle: {
      en: "Forever Begins on the Poruwa",
      si: "ඉර හඳ පවතින තුරු",
    },
    poruwaFinaleSub: {
      en: "Two hearts, blessed by tradition and family, stepping into one lifelong journey.",
      si: "හෙළ සිරිතට අතිනත ගෙන දෙමාපිය ආශිර්වාදය මැද සදහටම එකට.",
    },
    callBride: { en: "Call Family", si: "දුරකථන 1" },
    callGroom: { en: "Call Family", si: "දුරකථන 2" },
    replay: { en: "Replay Envelope", si: "නැවත විවෘත කරන්න" },
    replySentHint: {
      en: "WhatsApp opened with your reply pre-filled. Thank you!",
      si: "ඔබගේ පිළිතුර සමඟ WhatsApp විවෘත විය. ස්තූතියි!",
    },
  },
};

export function getNilameCalendarUrl(): string {
  const title = encodeURIComponent(
    `${NILAME_WEDDING.bride.firstName.en} & ${NILAME_WEDDING.groom.firstName.en} — Wedding & Poruwa Ceremony`
  );
  // 2027-01-11 09:00 AM to 03:30 PM IST (UTC+5:30) => 03:30Z to 10:00Z
  const dates = "20270111T033000Z/20270111T100000Z";
  const details = encodeURIComponent(
    `Poruwa Ceremony at ${NILAME_WEDDING.nekathTime.en} followed by Daytime Reception at ${NILAME_WEDDING.venue.name.en}, ${NILAME_WEDDING.venue.area.en}.\n\nMaps: ${NILAME_WEDDING.venue.mapsUrl}`
  );
  const location = encodeURIComponent(
    `${NILAME_WEDDING.venue.name.en}, ${NILAME_WEDDING.venue.address.en}`
  );
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
}

export function buildNilameWhatsappUrl(params: {
  name: string;
  attending: boolean;
  guests: number;
  note: string;
  locale: NilameLocale;
}): string {
  const { name, attending, guests, note, locale } = params;
  const cleanName = name.trim() || NILAME_WEDDING.defaultGuest[locale];
  const lines =
    locale === "si"
      ? [
          `ආයුබෝවන් ${NILAME_WEDDING.bride.firstName.si} සහ ${NILAME_WEDDING.groom.firstName.si}!`,
          `නම: ${cleanName}`,
          `පැමිණීම: ${attending ? `සතුටින් පැමිණෙමි (${guests} දෙනෙක්)` : "පැමිණීමට නොහැක — සුබ පැතුම්!"}`,
          note.trim() ? `සුබ පැතුම: ${note.trim()}` : "",
        ]
      : [
          `Warm greetings ${NILAME_WEDDING.bride.firstName.en} & ${NILAME_WEDDING.groom.firstName.en}!`,
          `Guest: ${cleanName}`,
          `RSVP: ${attending ? `Joyfully accepting (${guests} guest${guests === 1 ? "" : "s"})` : "Sending warm blessings from afar"}`,
          note.trim() ? `Blessing: ${note.trim()}` : "",
        ];
  return `https://wa.me/${NILAME_WEDDING.whatsappNumber}?text=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`;
}
