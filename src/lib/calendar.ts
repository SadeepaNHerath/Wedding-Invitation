import { WEDDING_CARD } from "@/data/weddingConfig";

function toGoogleCalUtc(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function buildGoogleCalendarUrl(): string {
  const { couple, eventMeta, ceremony } = WEDDING_CARD;
  const qs = new URLSearchParams({
    action: "TEMPLATE",
    text: `${couple.brideEn} & ${couple.groomEn} — Wedding & Poruwa Ceremony (Maho)`,
    dates: `${toGoogleCalUtc(eventMeta.isoStart)}/${toGoogleCalUtc(eventMeta.isoEnd)}`,
    location: `${eventMeta.venueNameEn}, ${eventMeta.addressEn}`,
    details: `${ceremony.poruwaLineEn}\nVenue: ${eventMeta.venueNameEn}, ${eventMeta.addressEn}\nGoogle Maps: ${eventMeta.mapsUrl}`,
    ctz: "Asia/Colombo",
  });
  return `https://calendar.google.com/calendar/render?${qs.toString()}`;
}
