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
  monogram: "K & D",
  defaultGuest: {
    en: "Mr & Mrs Silva",
    si: "සිල්වා මහතා සහ මහත්මිය",
  } satisfies LocalizedText,

  /** Same soundtrack used in https://invitation.lk/samples/ivory-nilame */
  audioUrl:
    "https://invitation-lk-receipts-v2.sgp1.digitaloceanspaces.com/site/music/kandy-perahera-drums.mp3",

  bride: {
    firstName: { en: "Kavindi", si: "කවිඳි" },
    fullName: { en: "Kavindi Bandara", si: "කවිඳි බණ්ඩාර" },
    parentsTop: {
      en: "Mr. Sarath Bandara &",
      si: "සරත් බණ්ඩාර මහතා සහ",
    },
    parentsBottom: {
      en: "Mrs. Malkanthi Bandara",
      si: "මල්කාන්ති බණ්ඩාර මහත්මියගේ",
    },
    relation: {
      en: "Beloved daughter of",
      si: "ආදරණීය දියණිය",
    },
    phoneDisplay: "071-0001122",
    phoneHref: "tel:+94710001122",
  },
  groom: {
    firstName: { en: "Dineth", si: "දිනෙත්" },
    fullName: { en: "Dineth Wijesinghe", si: "දිනෙත් විජේසිංහ" },
    parentsTop: {
      en: "Mr. Gamini Wijesinghe &",
      si: "ගාමිණී විජේසිංහ මහතා සහ",
    },
    parentsBottom: {
      en: "Mrs. Shanthi Wijesinghe",
      si: "ශාන්ති විජේසිංහ මහත්මියගේ",
    },
    relation: {
      en: "Beloved son of",
      si: "ආදරණීය පුතණුවන්",
    },
    phoneDisplay: "077-0003344",
    phoneHref: "tel:+94770003344",
  },

  whatsappNumber: "94770003344",

  targetIso: "2027-08-14T09:42:00+05:30",
  dateHeadline: {
    en: "Saturday, 14 August 2027",
    si: "වර්ෂ 2027 ක් වූ අගෝස්තු මස 14 වන දින",
  } satisfies LocalizedText,
  dateShort: {
    en: "14 August 2027",
    si: "2027 . 08 . 14",
  } satisfies LocalizedText,
  dateDots: "14 . 08 . 2027",
  nekathTime: {
    en: "9:42 AM",
    si: "පෙ.ව. 9.42",
  } satisfies LocalizedText,
  nekathNote: {
    en: "(Poruwa Ceremony at 9:42 AM)",
    si: "(පෝරුවේ චාරිත්‍ර පෙ.ව. 09.42 ට)",
  } satisfies LocalizedText,
  rsvpDeadline: {
    en: "Kindly reply by 15 July 2027",
    si: "2027 ජූලි 15 දිනට පෙර දන්වන්න",
  } satisfies LocalizedText,

  venue: {
    name: {
      en: "Hotel Yapahuwa Paradise",
      si: "හෝටල් යාපහුව පැරඩයිස්",
    },
    area: {
      en: "Yapahuwa, Maho",
      si: "යාපහුව, මහව",
    },
    address: {
      en: "Kingdom Road, Yapahuwa, Maho 60600, Sri Lanka",
      si: "රාජධානි පාර, යාපහුව, මහව 60600, ශ්‍රී ලංකාව",
    },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=7.82876,80.31100",
    coords: { lat: 7.82876, lng: 80.311 },
  },

  events: [
    {
      id: "poruwa",
      time: { en: "9:42 AM", si: "පෙ.ව. 9:42" },
      title: { en: "Poruwa Ceremony", si: "පෝරුවේ චාරිත්‍ර" },
      location: { en: "The Lotus Courtyard", si: "පියුම් මණ්ඩපය" },
      note: {
        en: "Facing East · with Magul Bera drums & Jayamangala Gatha",
        si: "නැගෙනහිර දිශාව බලා · මඟුල් බෙර හා ජයමංගල ගාථා මැද",
      },
    },
    {
      id: "registration",
      time: { en: "10:45 AM", si: "පෙ.ව. 10:45" },
      title: { en: "Oil Lamp & Registration", si: "පහන දැල්වීම සහ ලියාපදිංචිය" },
      location: { en: "The Ivory Veranda", si: "ඇත්දළ ආලින්දය" },
      note: {
        en: "Blessings with both families and cherished elders",
        si: "දෙපාර්ශ්වයේ වැඩිහිටියන්ගේ ආශිර්වාදය මැද",
      },
    },
    {
      id: "reception",
      time: { en: "12:30 PM", si: "ප.ව. 12:30" },
      title: { en: "Wedding Luncheon", si: "දිවා ප්‍රිය සම්භාෂණය" },
      location: { en: "Yapahuwa Grand Hall", si: "යාපහුව ප්‍රධාන ශාලාව" },
      note: {
        en: "Traditional feast, cake cutting & Kandyan dance troupe",
        si: "සාම්ප්‍රදායික දිවා භෝජනය සහ උඩරට නර්තන අංග",
      },
    },
  ] satisfies NilameEventItem[],

  story: [
    {
      year: "2020",
      title: { en: "First Met", si: "පළමු හමුව" },
      caption: {
        en: "A quiet afternoon in Peradeniya where a brief greeting grew into hours of laughter.",
        si: "පේරාදෙණියේ සැන්දෑවක කෙටි හමුවක් දිගු ආදර කතාවකට මුලපිරුවා.",
      },
    },
    {
      year: "2023",
      title: { en: "Promises Shared", si: "ආදරයේ පොරොන්දුව" },
      caption: {
        en: "Seasons of quiet evenings, Ceylon tea, and journeys home together.",
        si: "නිහඬ සැන්දෑවන් සහ සුන්දර ගමන් මැද වැඩුණු අපේ බැඳීම.",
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
      en: "In celebration of sacred Kandyan tradition, warmly invite you to the Wedding Ceremony & Daytime Reception of",
      si: "හෙළ කුල සිරිතට අතිනත ගන්නා ප්‍රීතිය නිමිත්තෙන් පැවැත්වෙන දිවා ප්‍රිය සම්භාෂණය සඳහා",
    },
    warmInviteEnd: {
      en: "With love and blessings, we joyfully await your presence.",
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
    callBride: { en: "Call Bride", si: "මනාලිය" },
    callGroom: { en: "Call Groom", si: "මනාලයා" },
    replay: { en: "Replay Envelope", si: "නැවත විවෘත කරන්න" },
    replySentHint: {
      en: "WhatsApp opened with your reply pre-filled. Thank you!",
      si: "ඔබගේ පිළිතුර සමඟ WhatsApp විවෘත විය. ස්තූතියි!",
    },
  },
};

export function getNilameCalendarUrl(): string {
  const title = encodeURIComponent(
    `${NILAME_WEDDING.bride.firstName.en} & ${NILAME_WEDDING.groom.firstName.en} — Kandyan Wedding & Poruwa Ceremony`
  );
  const dates = "20270814T031500Z/20270814T100000Z";
  const details = encodeURIComponent(
    `Poruwa Ceremony at ${NILAME_WEDDING.nekathTime.en} followed by Wedding Luncheon at ${NILAME_WEDDING.venue.name.en}, Maho.\n\nMaps: ${NILAME_WEDDING.venue.mapsUrl}`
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
