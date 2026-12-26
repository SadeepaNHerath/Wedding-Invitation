"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { GuestInvitation, Language, WEDDING_CARD } from "@/data/weddingConfig";

export interface SavedRsvp {
  name: string;
  attending: "yes" | "afar";
  seats: number;
  note: string;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const RSVP_STORAGE_KEY = "kd_physical_card_rsvp_v2";
const RSVP_EVENT = "kd-rsvp-v2-update";

function subscribeRsvp(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(RSVP_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(RSVP_EVENT, cb);
  };
}

function computeCountdown(targetIso: string): CountdownParts {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function usePoruwaCountdown(): CountdownParts {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(WEDDING_CARD.eventMeta.isoPoruwa)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(computeCountdown(WEDDING_CARD.eventMeta.isoPoruwa));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return countdown;
}

export function useInvitationRsvp(guest: GuestInvitation, lang: Language) {
  const isSi = lang === "si";
  const storageKey = `${RSVP_STORAGE_KEY}_${(guest.displayName || "guest")
    .toLowerCase()
    .replace(/\W+/g, "_")}`;

  const rawSavedRsvp = useSyncExternalStore(
    subscribeRsvp,
    () => {
      try {
        return window.localStorage.getItem(storageKey);
      } catch {
        return null;
      }
    },
    () => null
  );

  const persistedRsvp = useMemo<SavedRsvp | null>(() => {
    if (!rawSavedRsvp) return null;
    try {
      return JSON.parse(rawSavedRsvp) as SavedRsvp;
    } catch {
      return null;
    }
  }, [rawSavedRsvp]);

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [name, setName] = useState<string>(guest.displayName);
  const [attending, setAttending] = useState<"yes" | "afar">("yes");
  const [seats, setSeats] = useState<number>(Math.min(2, guest.seats));
  const [note, setNote] = useState<string>("");

  const activeRsvp = isEditing ? null : persistedRsvp;
  const maxSelectableSeats = guest.isPersonalized ? guest.seats : 4;

  const recipientDisplayName =
    (isSi && guest.displayNameSi ? guest.displayNameSi : guest.displayName) ||
    (isSi ? WEDDING_CARD.defaultGuestSi : WEDDING_CARD.defaultGuestEn);

  const submitRsvp = () => {
    const record: SavedRsvp = {
      name: name.trim() || recipientDisplayName,
      attending,
      seats: attending === "yes" ? seats : 0,
      note: note.trim(),
    };
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(record));
      window.dispatchEvent(new Event(RSVP_EVENT));
    } catch {
      // ignore storage errors
    }
    setIsEditing(false);
    return record;
  };

  const buildWhatsappConfirmUrl = (rsvp: SavedRsvp) => {
    const text = isSi
      ? rsvp.attending === "yes"
        ? `ආයුබෝවන් කවින්දි සහ දිනෙත්! 💛\nRSVP තහවුරු කිරීම:\n• නම: ${rsvp.name}\n• පැමිණීම: සතුටින් සහභාගී වෙමි (${rsvp.seats} දෙනෙක්)\n• ස්ථානය: යාපහුව පැරඩයිස්, මහව (2027 අගෝ. 14)${
            rsvp.note ? `\n• සුබ පැතුම: "${rsvp.note}"` : ""
          }`
        : `ආයුබෝවන් කවින්දි සහ දිනෙත්! 💛\n• නම: ${rsvp.name}\n• දුර සිට හදවතින් සුබ පතමි!${
            rsvp.note ? `\n• සුබ පැතුම: "${rsvp.note}"` : ""
          }`
      : rsvp.attending === "yes"
        ? `Ayubowan Kavindi & Dineth! 💛\nRSVP Confirmation:\n• Name: ${rsvp.name}\n• Status: Joyfully Attending (${rsvp.seats} ${rsvp.seats === 1 ? "guest" : "guests"})\n• Venue: Hotel Yapahuwa Paradise, Maho (14 Aug 2027)${
            rsvp.note ? `\n• Blessing: "${rsvp.note}"` : ""
          }`
        : `Ayubowan Kavindi & Dineth! 💛\n• Name: ${rsvp.name}\n• Sending our warmest love & blessings from afar!${
            rsvp.note ? `\n• Blessing: "${rsvp.note}"` : ""
          }`;
    return `https://wa.me/${WEDDING_CARD.couple.whatsappHostPhone}?text=${encodeURIComponent(text)}`;
  };

  return {
    activeRsvp,
    isEditing,
    setIsEditing,
    name,
    setName,
    attending,
    setAttending,
    seats,
    setSeats,
    note,
    setNote,
    maxSelectableSeats,
    recipientDisplayName,
    submitRsvp,
    buildWhatsappConfirmUrl,
  };
}
