export type Language = "si" | "en";

export interface GuestInvitation {
  displayName: string;
  displayNameSi?: string;
  seats: number;
  isPersonalized: boolean;
}

export const WEDDING_CARD = {
  couple: {
    brideSi: "කවින්දි",
    groomSi: "දිනෙත්",
    brideEn: "Kavindi",
    groomEn: "Dineth",
    monogram: "K & D",
    whatsappHostPhone: "94710001122",
  },
  parents: {
    brideSideSi: [
      "සරත් බණ්ඩාර මහතා සහ",
      "මල්කාන්ති බණ්ඩාර මැතිණියගේ",
      "ආදරණීය දියණිය",
    ],
    groomSideSi: [
      "ගාමිණී විජේසිංහ මහතා සහ",
      "ශාන්ති විජේසිංහ මැතිණියගේ",
      "ආදරණීය පුත්",
    ],
    brideSideEn: [
      "Mr. Sarath Bandara &",
      "Mrs. Malkanthi Bandara",
      "Beloved daughter",
    ],
    groomSideEn: [
      "Mr. Gamini Wijesinghe &",
      "Mrs. Shanthi Wijesinghe",
      "Beloved son",
    ],
  },
  ceremony: {
    bridgeSi: "සමඟ",
    verseSi: "හෙළ කුල සිරිතට අතිනත ගන්නා ප්‍රීතිය නිමිත්තෙනි",
    dateSi: "වර්ෂ 2027 ක් වූ අගෝස්තු මස 14 වන දින",
    townSi: "යාපහුව, මහව",
    hotelSi: "“යාපහුව පැරඩයිස්” හෝටලයේ දී",
    receptionLineSi: "පැවැත්වෙන දිවා ප්‍රිය සම්භාෂණය සඳහා",
    inviteClosingSi: "වෙත කෙරෙන සෙනෙහසේ ඇරයුමයි..!!",
    poruwaLineSi: "(පෝරුවේ චාරිත්‍ර පෙ.ව. 09.42 ට)",

    bridgeEn: "and",
    verseEn: "joyfully unite in marriage according to cherished traditions",
    dateEn: "Saturday, 14 August 2027",
    townEn: "Yapahuwa, Maho",
    hotelEn: "“Hotel Yapahuwa Paradise”",
    receptionLineEn: "for the Wedding Ceremony & Daytime Reception",
    inviteClosingEn: "are warmly invited with love",
    poruwaLineEn: "(Poruwa Ceremony at 9:42 AM)",
  },
  eventMeta: {
    isoStart: "2027-08-14T08:45:00+05:30",
    isoPoruwa: "2027-08-14T09:42:00+05:30",
    isoEnd: "2027-08-14T16:30:00+05:30",
    venueNameEn: "Hotel Yapahuwa Paradise",
    addressEn: "Kingdom Road, Yapahuwa, Maho 60600, Sri Lanka",
    addressSi: "කිංඩම් පාර, යාපහුව, මහව 60600",
    coordinates: { lat: 7.82876, lng: 80.311 },
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=7.82876,80.31100",
    contacts: [
      { label: "071-0001122", tel: "+94710001122" },
      { label: "077-0003344", tel: "+94770003344" },
    ],
  },
  defaultGuestSi: "ආදරණීය ඔබ සැම",
  defaultGuestEn: "Dear Family & Friends",
  presets: {
    "perera-family": {
      displayName: "Dr. & Mrs. Perera & Family",
      displayNameSi: "වෛද්‍ය පෙරේරා සහ පවුලේ සැම",
      seats: 4,
    },
    amashi: {
      displayName: "Amashi (Ama)",
      displayNameSi: "අමාෂි (අමා)",
      seats: 2,
    },
    kasun: {
      displayName: "Kasun & Nethmi",
      displayNameSi: "කසුන් සහ නෙත්මි",
      seats: 2,
    },
  } as Record<string, { displayName: string; displayNameSi: string; seats: number }>,
};

export function resolveInvitationGuest(params: {
  to?: string;
  guest?: string;
  name?: string;
  seats?: string;
}): GuestInvitation {
  const customName = (params.to || params.name || "").trim();
  const parsedSeats = Math.min(6, Math.max(1, Number(params.seats) || 2));

  if (customName.length > 0) {
    return {
      displayName: customName,
      seats: parsedSeats,
      isPersonalized: true,
    };
  }

  if (params.guest) {
    const preset = WEDDING_CARD.presets[params.guest.trim().toLowerCase()];
    if (preset) {
      return {
        displayName: preset.displayName,
        displayNameSi: preset.displayNameSi,
        seats: preset.seats,
        isPersonalized: true,
      };
    }
  }

  return {
    displayName: "",
    seats: parsedSeats,
    isPersonalized: false,
  };
}
