"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CalendarPlus,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { GuestInvitation, Language, WEDDING_CARD } from "@/data/weddingConfig";
import { useInvitationRsvp, usePoruwaCountdown } from "@/hooks/useInvitationRsvp";
import { buildGoogleCalendarUrl } from "@/lib/calendar";

interface MahoExpressModeProps {
  guest: GuestInvitation;
  lang: Language;
}

export function MahoExpressMode({ guest, lang }: MahoExpressModeProps) {
  const isSi = lang === "si";
  const countdown = usePoruwaCountdown();
  const rsvp = useInvitationRsvp(guest, lang);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    rsvp.submitRsvp();
  };

  const isValidated = Boolean(rsvp.activeRsvp);

  return (
    <div className="w-full max-w-[432px] flex flex-col items-center">
      {/* 1950s Ceylon Heritage Railway First-Class Ticket */}
      <article className="relative w-full railway-buff text-[#203647] border-2 border-[#75222B]/80 overflow-hidden">
        {/* Engraved Guilloché Top & Bottom Trim Strips */}
        <svg
          viewBox="0 0 432 16"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="w-full h-3.5 block bg-[#75222B]"
        >
          <pattern
            id="guillocheWave"
            width="24"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 8 Q6 2 12 8 T24 8"
              fill="none"
              stroke="#E4C88B"
              strokeWidth="0.85"
              strokeOpacity="0.65"
            />
            <path
              d="M0 8 Q6 14 12 8 T24 8"
              fill="none"
              stroke="#E4C88B"
              strokeWidth="0.85"
              strokeOpacity="0.45"
            />
          </pattern>
          <rect width="432" height="16" fill="url(#guillocheWave)" />
        </svg>

        {/* ================= MAIN UPPER TICKET PASS ================= */}
        <div className="px-5 pt-4 pb-5 sm:px-6 relative">
          {/* Inner engraved hairline border */}
          <div className="border border-[#75222B]/35 p-4 relative">
            {/* Ticket Issuer & Serial Header */}
            <div className="flex items-center justify-between border-b border-[#75222B]/30 pb-2 text-[10px] font-oswald tracking-[0.16em] text-[#75222B] uppercase">
              <span>
                {isSi ? "ලංකා උරුම දුම්රිය · පළමු පන්තිය" : "Ceylon Heritage Line · First Class"}
              </span>
              <span className="tabular-nums text-[#203647]">NO. 0814-27</span>
            </div>

            {/* Iconic Route Display: MAHO JCT — FOREVER */}
            <div className="mt-4 mb-3 flex items-center justify-between gap-2 text-center">
              <div className="text-left">
                <p className="font-oswald text-[26px] sm:text-[30px] leading-none font-semibold text-[#75222B] tracking-tight">
                  {isSi ? "මහව" : "MAHO JCT"}
                </p>
                <p className="text-[10px] font-baskerville text-[#4D5E6B] mt-1">
                  {isSi ? "යාපහුව දුම්රියපළ" : "Yapahuwa Station"}
                </p>
              </div>

              {/* Vintage Brass Track Emblem */}
              <div className="flex-1 flex flex-col items-center px-1">
                <div className="w-full flex items-center gap-1">
                  <span className="h-px flex-1 bg-[#9E7630]" />
                  <svg
                    viewBox="0 0 28 20"
                    className="w-6 h-4 text-[#75222B] shrink-0"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect x="4" y="4" width="20" height="10" rx="2" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M8 14 L6 18 M20 14 L22 18 M9 8 H19" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    <circle cx="9.5" cy="11.5" r="1" fill="currentColor" />
                    <circle cx="18.5" cy="11.5" r="1" fill="currentColor" />
                  </svg>
                  <span className="h-px flex-1 bg-[#9E7630]" />
                </div>
                <span className="text-[9px] font-oswald tracking-[0.18em] text-[#9E7630] mt-0.5 uppercase">
                  EXPRESS
                </span>
              </div>

              <div className="text-right">
                <p className="font-oswald text-[26px] sm:text-[30px] leading-none font-semibold text-[#203647] tracking-tight">
                  {isSi ? "සදාකල්" : "FOREVER"}
                </p>
                <p className="text-[10px] font-baskerville text-[#4D5E6B] mt-1">
                  {isSi ? "මංගල ගමන" : "Non-Stop Union"}
                </p>
              </div>
            </div>

            {/* Couple Charter Box */}
            <div className="my-3.5 py-3 border-y border-dashed border-[#75222B]/35 text-center">
              <p
                className={`text-[#203647] leading-tight ${
                  isSi
                    ? "font-si-name text-2xl font-bold"
                    : "font-baskerville text-lg sm:text-xl font-bold tracking-tight"
                }`}
              >
                {isSi
                  ? `${WEDDING_CARD.couple.brideSi} බණ්ඩාර සහ ${WEDDING_CARD.couple.groomSi} විජේසිංහ`
                  : "Kavindi Bandara & Dineth Wijesinghe"}
              </p>
              <p
                className={`mt-1.5 text-[11px] leading-relaxed text-[#475966] ${
                  isSi ? "font-si-body" : "font-baskerville italic"
                }`}
              >
                {isSi
                  ? "සරත් සහ මල්කාන්ති බණ්ඩාර · ගාමිණී සහ ශාන්ති විජේසිංහ මහත්ම මහත්මියන්ගේ ආශිර්වාදයෙන්"
                  : "With Mr. & Mrs. Sarath Bandara and Mr. & Mrs. Gamini Wijesinghe"}
              </p>
            </div>

            {/* Printed Railway Timetable Grid */}
            <div className="grid grid-cols-3 border border-[#203647]/30 divide-x divide-[#203647]/30 text-center bg-[#F8F2E4]/75">
              <div className="py-2 px-1.5">
                <span className="block text-[9px] font-oswald tracking-[0.14em] text-[#75222B] uppercase">
                  {isSi ? "දිනය" : "Date"}
                </span>
                <span className="block font-oswald text-sm sm:text-base font-semibold text-[#203647] mt-0.5 tabular-nums">
                  14 AUG 2027
                </span>
              </div>
              <div className="py-2 px-1.5">
                <span className="block text-[9px] font-oswald tracking-[0.14em] text-[#75222B] uppercase">
                  {isSi ? "පෝරුව" : "Poruwa"}
                </span>
                <span className="block font-oswald text-sm sm:text-base font-semibold text-[#203647] mt-0.5 tabular-nums">
                  09:42 AM
                </span>
              </div>
              <div className="py-2 px-1.5">
                <span className="block text-[9px] font-oswald tracking-[0.14em] text-[#75222B] uppercase">
                  {isSi ? "ආසන" : "Seats"}
                </span>
                <span className="block font-oswald text-sm sm:text-base font-semibold text-[#203647] mt-0.5 tabular-nums">
                  {String(rsvp.activeRsvp ? rsvp.activeRsvp.seats : guest.seats).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Passenger & Platform Details */}
            <div className="mt-3.5 space-y-2 text-xs">
              <div className="flex items-baseline justify-between gap-2 border-b border-dotted border-[#203647]/30 pb-1.5">
                <span className="text-[10px] font-oswald tracking-[0.14em] text-[#75222B] uppercase shrink-0">
                  {isSi ? "ආරාධිතයා" : "Passenger"}
                </span>
                <span
                  className={`font-semibold text-[#203647] text-right truncate ${
                    isSi ? "font-si-name text-base" : "font-baskerville text-sm"
                  }`}
                >
                  {rsvp.recipientDisplayName}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2 border-b border-dotted border-[#203647]/30 pb-1.5">
                <span className="text-[10px] font-oswald tracking-[0.14em] text-[#75222B] uppercase shrink-0">
                  {isSi ? "ස්ථානය" : "Venue"}
                </span>
                <span
                  className={`text-[#203647] text-right ${
                    isSi ? "font-si-body text-xs font-medium" : "font-baskerville text-[11.5px]"
                  }`}
                >
                  {isSi ? "යාපහුව පැරඩයිස් හෝටලය, මහව" : "Hotel Yapahuwa Paradise, Maho"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#475966] pt-0.5">
                <span suppressHydrationWarning className="font-oswald tracking-wider tabular-nums text-[#75222B]">
                  {isSi
                    ? `තව දින ${countdown.days} · පැය ${String(countdown.hours).padStart(2, "0")} · මිනි ${String(countdown.minutes).padStart(2, "0")}`
                    : `DEPARTURE IN ${countdown.days}D ${String(countdown.hours).padStart(2, "0")}H ${String(countdown.minutes).padStart(2, "0")}M`}
                </span>
                <div className="flex items-center gap-2.5">
                  {WEDDING_CARD.eventMeta.contacts.map((c) => (
                    <a
                      key={c.tel}
                      href={`tel:${c.tel}`}
                      className="inline-flex items-center gap-0.5 hover:text-[#75222B] tabular-nums"
                    >
                      <Phone className="w-2.5 h-2.5" />
                      <span>{c.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Station Map & Calendar Quick Stamps */}
            <div className="mt-3.5 grid grid-cols-2 gap-2">
              <a
                href={WEDDING_CARD.eventMeta.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 bg-[#203647] text-[#F2EAD6] text-[11px] font-oswald tracking-[0.1em] uppercase hover:bg-[#162633] transition"
              >
                <MapPin className="w-3.5 h-3.5 text-[#DFBD74]" />
                <span>{isSi ? "Google සිතියම" : "Station Map"}</span>
                <ExternalLink className="w-3 h-3 opacity-65" />
              </a>
              <a
                href={buildGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 border border-[#75222B]/55 text-[#75222B] text-[11px] font-oswald tracking-[0.1em] uppercase hover:bg-[#75222B]/8 transition"
              >
                <CalendarPlus className="w-3.5 h-3.5" />
                <span>{isSi ? "Calendar එක් කරන්න" : "Google Calendar"}</span>
              </a>
            </div>
          </div>
        </div>

        {/* ================= PERFORATION NOTCHES LINE ================= */}
        <div className="relative h-6 flex items-center" aria-hidden="true">
          {/* Left semicircular bite revealing mahogany table */}
          <span className="absolute -left-3.5 w-7 h-7 rounded-full bg-[#2B2421] border-r-2 border-[#75222B]/70" />
          {/* Perforated tear dashes */}
          <div className="w-full mx-5 border-t-2 border-dashed border-[#75222B]/45" />
          {/* Right semicircular bite revealing mahogany table */}
          <span className="absolute -right-3.5 w-7 h-7 rounded-full bg-[#2B2421] border-l-2 border-[#75222B]/70" />
        </div>

        {/* ================= DETACHABLE CONDUCTOR RSVP STUB ================= */}
        <div className="relative px-5 pt-2 pb-5 sm:px-6">
          {/* Animated Physical Conductor's Circular Hole-Punch on Right Margin! */}
          {isValidated && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 360, damping: 22 }}
              data-testid="railway-hole-punch"
              aria-hidden="true"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#2B2421] ring-2 ring-[#9E7630]/45 shadow-[inset_0_2px_6px_rgba(0,0,0,0.85)] z-20"
            />
          )}

          <div className="border border-[#75222B]/35 bg-[#EDE2C9]/65 p-4 relative">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-oswald tracking-[0.18em] text-[#75222B] uppercase font-semibold">
                {isSi ? "පැමිණීම තහවුරු කිරීමේ කොටස" : "Conductor Validation Stub · RSVP"}
              </span>
              <span className="text-[10px] font-oswald tracking-wider text-[#4D5E6B]">
                {isValidated ? "PUNCHED" : "UNVALIDATED"}
              </span>
            </div>

            {rsvp.activeRsvp ? (
              <div className="relative py-2 pr-5 text-center space-y-3">
                {/* Slanted Heritage Burgundy Conductor Validation Ink Stamp */}
                <motion.div
                  initial={{ scale: 1.8, rotate: -18, opacity: 0 }}
                  animate={{ scale: 1, rotate: -6, opacity: 0.94 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18 }}
                  data-testid="railway-validated-stamp"
                  className="inline-block border-[2.5px] border-[#75222B] px-3.5 py-1.5 text-[#75222B] font-oswald tracking-[0.2em] uppercase"
                >
                  <div className="text-xs font-bold leading-none">
                    {isSi ? "තහවුරු කරන ලදී" : "VALIDATED · MAHO 2027"}
                  </div>
                  <div className="text-[9px] tracking-[0.14em] mt-0.5">
                    {rsvp.activeRsvp.attending === "yes"
                      ? `BOARDING · ${rsvp.activeRsvp.seats} ${rsvp.activeRsvp.seats === 1 ? "SEAT" : "SEATS"}`
                      : "BLESSINGS RECORDED"}
                  </div>
                </motion.div>

                <p className="font-baskerville text-xs text-[#203647]">
                  {rsvp.activeRsvp.name}
                  {rsvp.activeRsvp.note ? ` — “${rsvp.activeRsvp.note}”` : ""}
                </p>

                <div className="flex flex-col gap-2 pt-1">
                  <a
                    href={rsvp.buildWhatsappConfirmUrl(rsvp.activeRsvp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-[#1E7E48] text-white text-xs font-semibold hover:bg-[#176438] transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {isSi ? "WhatsApp මගින් දැනුම් දෙන්න" : "Send Boarding Pass on WhatsApp"}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => rsvp.setIsEditing(true)}
                    className="text-[11px] text-[#475966] underline underline-offset-4 hover:text-[#203647] cursor-pointer"
                  >
                    {isSi ? "විස්තර වෙනස් කරන්න" : "Modify passenger details"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <input
                  type="text"
                  required
                  value={rsvp.name}
                  onChange={(e) => rsvp.setName(e.target.value)}
                  placeholder={isSi ? "ආරාධිතයාගේ නම" : "Passenger / Family Name"}
                  className="w-full bg-[#F8F3E6] border border-[#203647]/30 px-3 py-2 text-xs text-[#203647] focus:outline-none focus:border-[#75222B]"
                />

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => rsvp.setAttending("yes")}
                    className={`py-2 px-2 border text-[11px] font-oswald tracking-[0.08em] uppercase transition cursor-pointer ${
                      rsvp.attending === "yes"
                        ? "bg-[#75222B] text-[#F2EAD6] border-[#75222B]"
                        : "bg-[#F8F3E6] border-[#203647]/25 text-[#203647]"
                    }`}
                  >
                    {isSi ? "මහව ගමනට එමි" : "Boarding in Maho"}
                  </button>
                  <button
                    type="button"
                    onClick={() => rsvp.setAttending("afar")}
                    className={`py-2 px-2 border text-[11px] font-oswald tracking-[0.08em] uppercase transition cursor-pointer ${
                      rsvp.attending === "afar"
                        ? "bg-[#75222B] text-[#F2EAD6] border-[#75222B]"
                        : "bg-[#F8F3E6] border-[#203647]/25 text-[#203647]"
                    }`}
                  >
                    {isSi ? "දුර සිට සුබ පතමි" : "Waving from Afar"}
                  </button>
                </div>

                {rsvp.attending === "yes" && (
                  <div className="flex items-center justify-between bg-[#F8F3E6] border border-[#203647]/22 px-3 py-1.5">
                    <span className="text-[11px] font-oswald tracking-wider uppercase text-[#475966]">
                      {isSi ? "ආසන ගණන" : "Seats"}
                    </span>
                    <div className="flex gap-1.5">
                      {Array.from(
                        { length: rsvp.maxSelectableSeats },
                        (_, i) => i + 1
                      ).map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => rsvp.setSeats(n)}
                          className={`w-6 h-6 text-xs font-oswald font-semibold border transition cursor-pointer ${
                            rsvp.seats === n
                              ? "bg-[#203647] text-[#F2EAD6] border-[#203647]"
                              : "border-[#203647]/25 text-[#203647]"
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <input
                  type="text"
                  value={rsvp.note}
                  onChange={(e) => rsvp.setNote(e.target.value)}
                  placeholder={isSi ? "කෙටි සුබ පැතුමක් (අවශ්‍ය නම්)" : "Short note for the couple (optional)"}
                  className="w-full bg-[#F8F3E6] border border-[#203647]/25 px-3 py-2 text-xs text-[#203647] focus:outline-none focus:border-[#75222B]"
                />

                <button
                  type="submit"
                  data-testid="railway-validate-submit"
                  className="w-full py-2.5 bg-[#75222B] text-[#F2EAD6] font-oswald text-xs tracking-[0.16em] uppercase hover:bg-[#5E1A22] transition cursor-pointer"
                >
                  {isSi ? "ටිකට්පත තහවුරු කරන්න" : "Punch & Validate Ticket"}
                </button>
              </form>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
