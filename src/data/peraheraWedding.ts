export type PeraheraLocale = "en" | "si";

export interface LocalizedText {
  en: string;
  si: string;
}

export interface PeraheraEventItem {
  id: string;
  time: LocalizedText;
  title: LocalizedText;
  location: LocalizedText;
  note: LocalizedText;
}

export interface PeraheraStoryItem {
  id: string;
  year: string;
  title: LocalizedText;
  caption: LocalizedText;
  icon: "lotus" | "tea" | "journey" | "ring";
}

export interface PeraheraSwatch {
  name: LocalizedText;
  hex: string;
}

export interface PeraheraGalleryPhoto {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  date: string;
}

export const PERAHERA_WEDDING = {
  /** URL-friendly monogram & guest fallback */
  monogram: "K & D",
  defaultGuest: {
    en: "Mr & Mrs Silva",
    si: "සිල්වා මහතා සහ මහත්මිය",
  } satisfies LocalizedText,

  /** Couple */
  bride: {
    firstName: { en: "Kavindi", si: "කවිඳි" },
    fullName: { en: "Kavindi Bandara", si: "කවිඳි බණ්ඩාර" },
    relation: { en: "Daughter of", si: "ආදරණීය දියණිය" },
    parents: {
      en: "Mr. Sarath Bandara & Mrs. Malkanthi Bandara",
      si: "සරත් බණ්ඩාර මහතා සහ මල්කාන්ති බණ්ඩාර මහත්මිය",
    },
    phoneDisplay: "+94 71 000 1122",
    phoneHref: "tel:+94710001122",
  },
  groom: {
    firstName: { en: "Dineth", si: "දිනෙත්" },
    fullName: { en: "Dineth Wijesinghe", si: "දිනෙත් විජේසිංහ" },
    relation: { en: "Son of", si: "ආදරණීය පුතණුවන්" },
    parents: {
      en: "Mr. Gamini Wijesinghe & Mrs. Shanthi Wijesinghe",
      si: "ගාමිණී විජේසිංහ මහතා සහ ශාන්ති විජේසිංහ මහත්මිය",
    },
    phoneDisplay: "+94 77 000 3344",
    phoneHref: "tel:+94770003344",
  },

  /** WhatsApp RSVP target (digits only with country code, no +) */
  whatsappNumber: "94770003344",

  /** Background soundtrack — Gajaga Wannama (YouTube ID) or optional direct MP3 path.
   *  If `audioUrl` is set, the local/hosted MP3 is used; otherwise `youtubeAudioId` plays seamlessly. */
  audioUrl: "",
  youtubeAudioId: "QFi4C1EO1NA",

  /** Wedding Date & Nekath Timestamp (Sri Lanka Standard Time +05:30) */
  targetIso: "2027-08-14T09:42:00+05:30",
  dateHeadline: {
    en: "Saturday, 14 August 2027",
    si: "2027 අගෝස්තු 14 සෙනසුරාදා",
  } satisfies LocalizedText,
  dateShort: {
    en: "14 AUGUST 2027",
    si: "2027 . 08 . 14",
  } satisfies LocalizedText,
  dateDots: "14 . 08 . 2027",
  nekathTimeLabel: {
    en: "9:42 AM",
    si: "පෙ.ව. 9:42",
  } satisfies LocalizedText,
  rsvpDeadline: {
    en: "Kindly reply by 15 July 2027",
    si: "2027 ජූලි 15 දිනට පෙර දන්වන්න",
  } satisfies LocalizedText,
  buddhistEra: {
    en: "Sri Buddha Varsha 2571",
    si: "ශ්‍රී බුද්ධ වර්ෂ 2571",
  } satisfies LocalizedText,

  /** Venue & Maps */
  venue: {
    name: {
      en: "Hotel Yapahuwa Paradise",
      si: "හෝටල් යාපහුව පැරඩයිස්",
    },
    address: {
      en: "Kingdom Road, Yapahuwa, Maho 60600, Sri Lanka",
      si: "රාජධානි පාර, යාපහුව, මහව 60600, ශ්‍රී ලංකාව",
    },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=7.82876,80.31100",
    coords: { lat: 7.82876, lng: 80.311 },
  },

  /** Story milestones (dashed-gold vertical trail) */
  story: [
    {
      id: "met",
      year: "2020",
      title: { en: "First Met", si: "පළමු හමුව" },
      caption: {
        en: "A rainy afternoon near the Peradeniya arches that turned a short hello into hours of conversation.",
        si: "පේරාදෙණිය මල්වත්තේ වැසිබර සැන්දෑවක පටන් ගත් කතාබහ අපේ ජීවිතය වෙනස් කළා.",
      },
      icon: "lotus",
    },
    {
      id: "tea",
      year: "2022",
      title: { en: "Ceylon Tea at Four", si: "සවස තේ මොහොත" },
      caption: {
        en: "Countless quiet evenings, shared playlists, and warm cups of hill-country tea.",
        si: "නිහඬ සැන්දෑවන්, බෙදාගත් ගීත සහ උණුසුම් තේ කෝප්ප මැද වැඩුණු අපේ ආදරය.",
      },
      icon: "tea",
    },
    {
      id: "drive",
      year: "2025",
      title: { en: "Road to Yapahuwa", si: "යාපහුවට ගිය ගමන" },
      caption: {
        en: "Watching golden dusk settle behind the ancient rock fortress with both our families.",
        si: "පවුල් දෙකම සමඟ යාපහුව ගල්පව්ව අසල රන්වන් සැන්දෑවක් ගත කළ සුන්දර දවස.",
      },
      icon: "journey",
    },
    {
      id: "yes",
      year: "2026",
      title: { en: "She Said Yes", si: "ආදරයේ පොරොන්දුව" },
      caption: {
        en: "Under the lamps at home, with blessings from our parents, we promised forever.",
        si: "දෙමාපියන්ගේ ආශිර්වාදය මැද සදහටම එකට සිටීමට අපි පොරොන්දු වුණා.",
      },
      icon: "ring",
    },
  ] satisfies PeraheraStoryItem[],

  /** Order of the Day / Nekath (wooden plank badges) */
  events: [
    {
      id: "welcome",
      time: { en: "8:45 AM", si: "පෙ.ව. 8:45" },
      title: { en: "Welcoming Guests", si: "අමුත්තන් පිළිගැනීම" },
      location: { en: "The Courtyard Steps", si: "ප්‍රධාන පිවිසුම" },
      note: {
        en: "Traditional betel welcome & Magul Bera drums",
        si: "බුලත් හුරුල්ලක් දී මඟුල් බෙර හඬ මැද පිළිගනිමු",
      },
    },
    {
      id: "poruwa",
      time: { en: "9:42 AM", si: "පෙ.ව. 9:42" },
      title: { en: "The Poruwa Ceremony", si: "පෝරුවේ චාරිත්‍ර" },
      location: { en: "The Lotus Pavilion", si: "පියුම් මණ්ඩපය" },
      note: {
        en: "Auspicious Nekath · facing East with Jayamangala Gatha",
        si: "සුබ නැකත — නැගෙනහිර දිශාව බලා ජයමංගල ගාථා මැද",
      },
    },
    {
      id: "lamp",
      time: { en: "10:45 AM", si: "පෙ.ව. 10:45" },
      title: { en: "Oil Lamp & Registration", si: "පහන දැල්වීම සහ ලියාපදිංචිය" },
      location: { en: "The Royal Veranda", si: "රාජකීය ආලින්දය" },
      note: {
        en: "With both families and cherished elders",
        si: "පවුල් දෙකේ වැඩිහිටියන්ගේ ආශිර්වාදයෙන්",
      },
    },
    {
      id: "feast",
      time: { en: "12:30 PM", si: "ප.ව. 12:30" },
      title: { en: "Wedding Feast & Music", si: "දිවා ප්‍රිය සම්භාෂණය" },
      location: { en: "Yapahuwa Grand Hall", si: "යාපහුව ප්‍රධාන ශාලාව" },
      note: {
        en: "Traditional luncheon, cake cutting & Kandyan dance",
        si: "සාම්ප්‍රදායික දිවා භෝජනය සහ නර්තන අංග",
      },
    },
  ] satisfies PeraheraEventItem[],

  /** Dress code palette */
  dressCode: {
    heading: {
      en: "Traditional or Formal",
      si: "සාම්ප්‍රදායික හෝ උත්සව ඇඳුම්",
    },
    note: {
      en: "Creams, antique golds, soft sage and champagne. Kindly leave deep maroon for the wedding party.",
      si: "ක්‍රීම්, රන්වන්, ළා කොළ සහ ෂැම්පේන් වර්ණ. තද මෙරූන් වර්ණය මනාල පාර්ශ්වය වෙනුවෙන් තබන්න.",
    },
    swatches: [
      { name: { en: "Ivory", si: "ඇත්දළ" }, hex: "#EFE6CD" },
      { name: { en: "Champagne", si: "ෂැම්පේන්" }, hex: "#DFC89D" },
      { name: { en: "Antique Gold", si: "රන්වන්" }, hex: "#C29B52" },
      { name: { en: "Soft Sage", si: "ළා කොළ" }, hex: "#969D82" },
      { name: { en: "Espresso", si: "තද දුඹුරු" }, hex: "#4D2B22" },
    ] satisfies PeraheraSwatch[],
  },

  /** Gallery photos (reuses existing editorial assets; swap with real pre-shoot photos anytime) */
  gallery: [
    {
      id: "golden",
      src: "/images/film-couple-golden.webp",
      alt: {
        en: "Kavindi and Dineth at golden hour",
        si: "රන්වන් සැන්දෑවේ කවිඳි සහ දිනෙත්",
      },
      caption: {
        en: "Golden hour before the promise",
        si: "පොරොන්දුවට පෙර රන්වන් මොහොත",
      },
      date: "May 2026",
    },
    {
      id: "hands",
      src: "/images/film-couple-hands.webp",
      alt: {
        en: "Held hands portrait",
        si: "අත් අල්ලාගත් මතක සටහන",
      },
      caption: {
        en: "Hand in hand towards Yapahuwa",
        si: "යාපහුව දෙසට අත්වැල් බැඳගෙන",
      },
      date: "August 2026",
    },
    {
      id: "kandyan",
      src: "/images/kandyan-couple-medallion.webp",
      alt: {
        en: "Kandyan heirloom portrait",
        si: "උඩරට සම්ප්‍රදායික චිත්‍රය",
      },
      caption: {
        en: "Honouring our Kandyan heritage",
        si: "අපේ උඩරට උරුමයට උපහාරයක්",
      },
      date: "Portrait",
    },
  ] satisfies PeraheraGalleryPhoto[],

  /** Localized UI Copy */
  ui: {
    dear: { en: "Dear", si: "ආදරණීය" },
    tapToOpen: { en: "Tap to Open", si: "විවෘත කිරීමට ස්පර්ශ කරන්න" },
    skip: { en: "Skip", si: "මඟ හරින්න" },
    togetherWith: {
      en: "Together with their families",
      si: "දෙමාපියන්ගේ ආශිර්වාදය මැද",
    },
    warmlyInvited: {
      en: "You are warmly invited to celebrate this joyous occasion with us as two families become one.",
      si: "අප දෙපාර්ශ්වයේ පවුල් එක්වන මේ සුබ මංගල මොහොත සතුටින් බෙදාගැනීමට ඔබ සැමට ආදරයෙන් ආරාධනා කරමු.",
    },
    countingUntil: { en: "Counting the days until", si: "සුබ මොහොත උදා වන තෙක්" },
    weMarry: { en: "We Marry", si: "විවාහ මංගල්‍යය" },
    days: { en: "Days", si: "දින" },
    hours: { en: "Hours", si: "පැය" },
    mins: { en: "Mins", si: "මිනි" },
    secs: { en: "Secs", si: "තත්" },
    howItBegan: { en: "How it began", si: "ඇරඹුම" },
    ourStory: { en: "Our Story", si: "අපේ කතාව" },
    orderOfDay: { en: "The order of the day", si: "මංගල වැඩසටහන" },
    theCelebration: { en: "The Celebration", si: "සුබ නැකත් හා උත්සවය" },
    saveDate: { en: "Add to Google Calendar", si: "දින දර්ශනයට එක් කරන්න" },
    whatToWear: { en: "What to wear", si: "ඇඳුම් පැළඳුම්" },
    dressCodeTitle: { en: "Dress Code", si: "වර්ණ තේමාව" },
    momentsTreasure: { en: "Moments we treasure", si: "මතක සටහන්" },
    photoGallery: { en: "Photo Gallery", si: "ඡායාරූප එකතුව" },
    whereCelebrate: { en: "Where we celebrate", si: "මංගල ශාලාව" },
    theVenue: { en: "The Venue", si: "ස්ථානය" },
    openMaps: { en: "Open in Google Maps", si: "Google Maps හි මඟ බලන්න" },
    kindlyReply: { en: "Kindly reply", si: "කරුණාකර දන්වන්න" },
    rsvp: { en: "RSVP", si: "පැමිණීම තහවුරු කිරීම" },
    fullName: { en: "Full Name / Family", si: "ඔබගේ නම / පවුලේ නම" },
    willAttend: { en: "Will you join us?", si: "ඔබ පැමිණෙනවාද?" },
    accepts: { en: "Joyfully Accepts", si: "සතුටින් පැමිණෙමි" },
    declines: { en: "Sending Blessings", si: "පැමිණීමට නොහැක" },
    guestCount: { en: "Number of Guests", si: "අමුත්තන් සංඛ්‍යාව" },
    blessingPlaceholder: {
      en: "Write a short blessing (optional)",
      si: "නව යුවළට සුබ පැතුමක් (අත්‍යවශ්‍ය නොවේ)",
    },
    sendWhatsapp: {
      en: "Send Reply on WhatsApp",
      si: "WhatsApp මගින් පිළිතුර යවන්න",
    },
    saveTheDate: { en: "Save the Date", si: "දිනය සිහිතබා ගන්න" },
    withLove: { en: "With all our love", si: "සෙනෙහසින්" },
    callBride: { en: "Call Bride", si: "මනාලිය" },
    callGroom: { en: "Call Groom", si: "මනාලයා" },
    replayIntro: { en: "Replay opening film", si: "ආරම්භය නැවත නරඹන්න" },
    blessingVerse: {
      en: "Bhavatu sabba mangalam — May all auspicious blessings be upon you.",
      si: "භවතු සබ්බ මංගලං — සියලු සුබ මංගල්‍යයන් සැලසේවා.",
    },
    replySentHint: {
      en: "WhatsApp opened with your reply pre-filled. Thank you!",
      si: "ඔබගේ පිළිතුර සමඟ WhatsApp විවෘත විය. ස්තූතියි!",
    },
  },
};

export function getGoogleCalendarUrl(): string {
  const title = encodeURIComponent(
    `${PERAHERA_WEDDING.bride.firstName.en} & ${PERAHERA_WEDDING.groom.firstName.en} — Wedding & Poruwa Ceremony`
  );
  // 2027-08-14 08:45 AM to 03:30 PM IST (UTC+5:30) => 03:15Z to 10:00Z
  const dates = "20270814T031500Z/20270814T100000Z";
  const details = encodeURIComponent(
    `Poruwa Ceremony at ${PERAHERA_WEDDING.nekathTimeLabel.en} followed by Wedding Reception at ${PERAHERA_WEDDING.venue.name.en}, Maho.\n\nMaps: ${PERAHERA_WEDDING.venue.mapsUrl}`
  );
  const location = encodeURIComponent(
    `${PERAHERA_WEDDING.venue.name.en}, ${PERAHERA_WEDDING.venue.address.en}`
  );
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
}

export function buildWhatsappRsvpUrl(params: {
  name: string;
  attending: boolean;
  guests: number;
  note: string;
  locale: PeraheraLocale;
}): string {
  const { name, attending, guests, note, locale } = params;
  const cleanName = name.trim() || PERAHERA_WEDDING.defaultGuest[locale];
  const lines =
    locale === "si"
      ? [
          `ආයුබෝවන් ${PERAHERA_WEDDING.bride.firstName.si} සහ ${PERAHERA_WEDDING.groom.firstName.si}!`,
          `නම: ${cleanName}`,
          `පැමිණීම: ${attending ? `සතුටින් පැමිණෙමි (${guests} දෙනෙක්)` : "පැමිණීමට නොහැක — සුබ පැතුම්!"}`,
          note.trim() ? `සුබ පැතුම: ${note.trim()}` : "",
        ]
      : [
          `Warm greetings ${PERAHERA_WEDDING.bride.firstName.en} & ${PERAHERA_WEDDING.groom.firstName.en}!`,
          `Guest: ${cleanName}`,
          `RSVP: ${attending ? `Joyfully accepting (${guests} guest${guests === 1 ? "" : "s"})` : "Sending warm blessings from afar"}`,
          note.trim() ? `Blessing: ${note.trim()}` : "",
        ];
  return `https://wa.me/${PERAHERA_WEDDING.whatsappNumber}?text=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`;
}
