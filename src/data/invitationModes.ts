export type InvitationModeId =
  | "kandyan-pearl"
  | "film-folio"
  | "vellum-gatefold"
  | "ceylon-botanical"
  | "maho-express"
  | "wayamba-gazette";

export interface InvitationModeMeta {
  id: InvitationModeId;
  name: string;
  nameSi: string;
  craft: string;
  craftSi: string;
  interactionHint: string;
  swatches: [string, string, string];
  stageBgClass: string;
  isDarkStage: boolean;
}

export const INVITATION_MODES: InvitationModeMeta[] = [
  {
    id: "kandyan-pearl",
    name: "Kandyan Pearl",
    nameSi: "උඩරට මුතු පත",
    craft: "Gold-foil mandala & Kandyan medallion card",
    craftSi: "රන් මණ්ඩල සහ උඩරට සිතුවම් කාඩ්පත",
    interactionHint: "3D Envelope + Card Flip",
    swatches: ["#F6F2E8", "#B48A3C", "#61202C"],
    stageBgClass: "bg-silk-desk",
    isDarkStage: false,
  },
  {
    id: "film-folio",
    name: "35mm Contact Sheet",
    nameSi: "35mm ඡායාරූප පත",
    craft: "Editorial film photographer print & contact strip",
    craftSi: "කලාත්මක 35mm ඡායාරූප ඇරයුම",
    interactionHint: "Film Strip Frames + Loupe",
    swatches: ["#F6F4EF", "#181716", "#A6793D"],
    stageBgClass: "bg-darkroom-stage",
    isDarkStage: true,
  },
  {
    id: "vellum-gatefold",
    name: "Vellum Gatefold",
    nameSi: "වෙලම් ද්වාර පත",
    craft: "Frosted vellum double-doors & 600gsm letterpress",
    craftSi: "පාරදෘශ්‍ය වෙලම් ද්වාර කාඩ්පත",
    interactionHint: "3D Gatefold Doors + Pocket Tabs",
    swatches: ["#EFECE4", "#233028", "#5E5438"],
    stageBgClass: "bg-couture-stone",
    isDarkStage: false,
  },
  {
    id: "ceylon-botanical",
    name: "Ceylon Botanical Press",
    nameSi: "ලංකා උද්‍යාන පත",
    craft: "Hand-torn deckled paper stack & Araliya watercolor",
    craftSi: "අරලිය හා නෙළුම් අතින් නිමැවූ පත",
    interactionHint: "Pinned 3-Card Deck Shuffle",
    swatches: ["#F2ECE0", "#2A3E30", "#C29038"],
    stageBgClass: "bg-botanical-linen",
    isDarkStage: false,
  },
  {
    id: "maho-express",
    name: "Maho Express Ticket",
    nameSi: "මහව දුම්රිය ටිකට්පත",
    craft: "1950s Ceylon Railway first-class keepsake pass",
    craftSi: "පෞරාණික මහව දුම්රිය ප්‍රවේශපත",
    interactionHint: "Conductor Punch + Tear-Off Stub",
    swatches: ["#F2EAD6", "#75222B", "#203647"],
    stageBgClass: "bg-railway-table",
    isDarkStage: true,
  },
  {
    id: "wayamba-gazette",
    name: "The Wayamba Gazette",
    nameSi: "වයඹ මංගල පුවත්පත",
    craft: "Matte newsprint broadsheet & cut-out reply coupon",
    craftSi: "කලාත්මක මංගල පුවත්පත් ඇරයුම",
    interactionHint: "Spine Page Turn + Reply Coupon",
    swatches: ["#EFEBE0", "#171615", "#982522"],
    stageBgClass: "bg-press-desk",
    isDarkStage: false,
  },
];

export function resolveModeId(raw?: string): InvitationModeId {
  if (!raw) return "kandyan-pearl";
  const normalized = raw.trim().toLowerCase();
  const found = INVITATION_MODES.find((m) => m.id === normalized);
  return found ? found.id : "kandyan-pearl";
}

export function getModeMeta(id: InvitationModeId): InvitationModeMeta {
  return INVITATION_MODES.find((m) => m.id === id) ?? INVITATION_MODES[0];
}
