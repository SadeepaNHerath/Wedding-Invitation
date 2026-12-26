"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarPlus,
  Check,
  ExternalLink,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { GuestInvitation, Language, WEDDING_CARD } from "@/data/weddingConfig";
import { useInvitationRsvp, usePoruwaCountdown } from "@/hooks/useInvitationRsvp";
import { buildGoogleCalendarUrl } from "@/lib/calendar";

interface FilmFolioModeProps {
  guest: GuestInvitation;
  lang: Language;
}

type FilmFrameId = "01A" | "02A" | "03A";

export function FilmFolioMode({ guest, lang }: FilmFolioModeProps) {
  const [activeFrame, setActiveFrame] = useState<FilmFrameId>("01A");
  const [loupeImage, setLoupeImage] = useState<{
    src: string;
    caption: string;
    stock: string;
  } | null>(null);

  const isSi = lang === "si";
  const countdown = usePoruwaCountdown();
  const rsvp = useInvitationRsvp(guest, lang);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    rsvp.submitRsvp();
  };

  return (
    <div className="w-full max-w-[432px] flex flex-col items-center">
      {/* Archival Baryta Exhibition Plate */}
      <article className="w-full baryta-print rounded-[2px] p-4 sm:p-5 text-[#141312]">
        <AnimatePresence mode="wait">
          {activeFrame === "01A" && (
            <motion.div
              key="frame-01a"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="flex flex-col"
            >
              {/* Exhibition Photograph with Darkroom Loupe Trigger */}
              <div className="relative w-full aspect-[4/4.2] sm:aspect-[4/3.8] bg-[#E5E1D8] overflow-hidden group">
                <Image
                  src="/images/film-couple-golden.webp"
                  alt="Kavindi and Dineth walking in golden sunlight near Yapahuwa"
                  fill
                  priority
                  sizes="400px"
                  className="object-cover object-center"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLoupeImage({
                      src: "/images/film-couple-golden.webp",
                      caption: isSi
                        ? "කවින්දි සහ දිනෙත් — යාපහුව, මහව"
                        : "Kavindi & Dineth — Yapahuwa, Maho",
                      stock: "KODAK PORTRA 400 · FRAME 01A",
                    })
                  }
                  aria-label="Inspect full photograph in loupe"
                  className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#141312]/72 hover:bg-[#141312]/90 text-[#F6F4EF] text-[11px] backdrop-blur-xs transition cursor-pointer"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span>{isSi ? "විශාලනය" : "Loupe"}</span>
                </button>
              </div>

              {/* Museum Typography Colophon */}
              <div className="pt-5 pb-1 px-1">
                <div className="flex items-baseline justify-between gap-2 border-b border-[#141312]/14 pb-3.5">
                  <h1
                    className={`leading-[1.05] text-[#141312] ${
                      isSi
                        ? "font-si-name text-[28px] sm:text-[31px] font-bold"
                        : "font-bodoni text-[33px] sm:text-[37px] tracking-tight"
                    }`}
                  >
                    {isSi
                      ? `${WEDDING_CARD.couple.brideSi} සහ ${WEDDING_CARD.couple.groomSi}`
                      : `${WEDDING_CARD.couple.brideEn} & ${WEDDING_CARD.couple.groomEn}`}
                  </h1>
                  <span className="font-dm text-xs text-[#6B655D] shrink-0 tabular-nums">
                    14.08.27
                  </span>
                </div>

                {/* Essential Ceremony Lines — Quiet, Editorial, Zero Repetition */}
                <div className="mt-3.5 grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-[13px] leading-relaxed">
                  <div>
                    <p
                      className={`font-medium text-[#141312] ${
                        isSi ? "font-si-body" : "font-dm"
                      }`}
                    >
                      {isSi ? WEDDING_CARD.ceremony.dateSi : WEDDING_CARD.ceremony.dateEn}
                    </p>
                    <p
                      className={`text-[#59534B] text-xs mt-0.5 ${
                        isSi ? "font-si-body" : "font-dm"
                      }`}
                    >
                      {isSi
                        ? "යාපහුව පැරඩයිස් හෝටලය, මහව"
                        : "Hotel Yapahuwa Paradise, Maho"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bodoni text-lg leading-none text-[#141312] tabular-nums">
                      09:42
                    </p>
                    <p className="font-dm text-[11px] text-[#7D6033] mt-0.5">
                      {isSi ? "පෝරුවේ චාරිත්‍ර" : "Poruwa AM"}
                    </p>
                  </div>
                </div>

                {/* Families & Dedicated Guest Print Line */}
                <div className="mt-4 pt-3.5 border-t border-[#141312]/10 flex flex-col gap-2">
                  <p
                    className={`text-[11.5px] leading-relaxed text-[#59534B] ${
                      isSi ? "font-si-body" : "font-dm"
                    }`}
                  >
                    {isSi
                      ? "සරත් සහ මල්කාන්ති බණ්ඩාර මහත්ම මහත්මියන්ගේ සහ ගාමිණී සහ ශාන්ති විජේසිංහ මහත්ම මහත්මියන්ගේ ආශිර්වාදයෙන්."
                      : "With the blessings of Mr. & Mrs. Sarath Bandara and Mr. & Mrs. Gamini Wijesinghe."}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-[#7A746C] font-dm">
                      {isSi ? "සෙනෙහසින් ආරාධනා" : "Prepared for"}
                    </span>
                    <span
                      className={`text-sm font-medium text-[#141312] ${
                        isSi ? "font-si-name text-base" : "font-bodoni italic text-base"
                      }`}
                    >
                      {rsvp.recipientDisplayName}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeFrame === "02A" && (
            <motion.div
              key="frame-02a"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="flex flex-col"
            >
              {/* Monochrome Silver-Gelatin Photograph */}
              <div className="relative w-full aspect-[4/3] bg-[#1E1D1B] overflow-hidden">
                <Image
                  src="/images/film-couple-hands.webp"
                  alt="Black and white film close-up of clasped hands with jasmine buds"
                  fill
                  sizes="400px"
                  className="object-cover object-center"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLoupeImage({
                      src: "/images/film-couple-hands.webp",
                      caption: isSi
                        ? "පෝරුවේ චාරිත්‍ර — පෙ.ව. 09.42, යාපහුව"
                        : "Poruwa Ceremony — 9:42 AM, Yapahuwa",
                      stock: "ILFORD HP5 PLUS · FRAME 02A",
                    })
                  }
                  aria-label="Inspect monochrome photograph in loupe"
                  className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#141312]/72 hover:bg-[#141312]/90 text-[#F6F4EF] text-[11px] backdrop-blur-xs transition cursor-pointer"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span>{isSi ? "විශාලනය" : "Loupe"}</span>
                </button>
              </div>

              {/* Clean Gallery Venue Sheet */}
              <div className="pt-5 px-1 space-y-4">
                <div>
                  <h2
                    className={`text-[#141312] leading-tight ${
                      isSi ? "font-si-name text-2xl font-bold" : "font-bodoni text-2xl"
                    }`}
                  >
                    {isSi
                      ? WEDDING_CARD.ceremony.hotelSi
                      : WEDDING_CARD.eventMeta.venueNameEn}
                  </h2>
                  <p
                    className={`text-xs text-[#59534B] mt-1 ${
                      isSi ? "font-si-body" : "font-dm"
                    }`}
                  >
                    {isSi
                      ? WEDDING_CARD.eventMeta.addressSi
                      : WEDDING_CARD.eventMeta.addressEn}
                  </p>
                </div>

                {/* Hairline Divided Countdown — No Rounded Boxes */}
                <div className="grid grid-cols-4 border-y border-[#141312]/16 divide-x divide-[#141312]/14 py-3 text-center">
                  {[
                    { v: countdown.days, l: isSi ? "දින" : "Days" },
                    { v: countdown.hours, l: isSi ? "පැය" : "Hours" },
                    { v: countdown.minutes, l: isSi ? "මිනි" : "Minutes" },
                    { v: countdown.seconds, l: isSi ? "තත්" : "Seconds" },
                  ].map((item) => (
                    <div key={item.l} className="px-1">
                      <div
                        suppressHydrationWarning
                        className="font-bodoni text-xl sm:text-2xl text-[#141312] tabular-nums leading-none"
                      >
                        {String(item.v).padStart(2, "0")}
                      </div>
                      <div className="font-dm text-[10px] text-[#6B655D] mt-1">
                        {item.l}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Direct Action Links */}
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={WEDDING_CARD.eventMeta.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#141312] text-[#F6F4EF] text-xs font-medium hover:bg-black transition"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#D1A964]" />
                    <span>{isSi ? "Google සිතියම" : "Google Maps"}</span>
                    <ExternalLink className="w-3 h-3 opacity-65" />
                  </a>
                  <a
                    href={buildGoogleCalendarUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border border-[#141312]/28 text-[#141312] text-xs font-medium hover:bg-[#141312]/5 transition"
                  >
                    <CalendarPlus className="w-3.5 h-3.5 text-[#7D6033]" />
                    <span>{isSi ? "Calendar එක් කරන්න" : "Google Calendar"}</span>
                  </a>
                </div>

                {/* Family Contacts */}
                <div className="pt-2 flex items-center justify-between text-xs text-[#59534B] font-dm">
                  <span>{isSi ? "විමසීම්" : "Enquiries"}</span>
                  <div className="flex items-center gap-3.5">
                    {WEDDING_CARD.eventMeta.contacts.map((c) => (
                      <a
                        key={c.tel}
                        href={`tel:${c.tel}`}
                        className="inline-flex items-center gap-1 hover:text-[#141312] tabular-nums"
                      >
                        <Phone className="w-3 h-3 text-[#7D6033]" />
                        <span>{c.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeFrame === "03A" && (
            <motion.div
              key="frame-03a"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="py-2 px-1 flex flex-col justify-between min-h-[456px]"
            >
              <div>
                <div className="flex items-baseline justify-between border-b border-[#141312]/16 pb-3">
                  <h2
                    className={`text-[#141312] ${
                      isSi ? "font-si-name text-2xl font-bold" : "font-bodoni text-3xl"
                    }`}
                  >
                    {isSi ? "පැමිණීම දැනුම් දෙන්න" : "Reply Card"}
                  </h2>
                  <span className="font-dm text-xs text-[#7D6033]">
                    {isSi ? "2027 අගෝ. 14" : "14 Aug 2027"}
                  </span>
                </div>

                <p
                  className={`mt-3 text-xs leading-relaxed text-[#59534B] ${
                    isSi ? "font-si-body" : "font-dm"
                  }`}
                >
                  {isSi
                    ? "යාපහුව පැරඩයිස් හෝටලයේ පැවැත්වෙන දිවා ප්‍රිය සම්භාෂණය සඳහා ඔබේ පැමිණීම තහවුරු කරන්න."
                    : "Kindly let us know if you will join us at Hotel Yapahuwa Paradise for the Poruwa ceremony and luncheon."}
                </p>

                {rsvp.activeRsvp ? (
                  <div className="mt-8 border border-[#141312]/18 p-5 text-center space-y-4">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7D6033]">
                      <Check className="w-4 h-4" />
                      <span>{isSi ? "පැමිණීම සටහන් විය" : "Response Recorded"}</span>
                    </div>
                    <p
                      className={`text-base text-[#141312] ${
                        isSi ? "font-si-body" : "font-bodoni text-xl"
                      }`}
                    >
                      {rsvp.activeRsvp.attending === "yes"
                        ? isSi
                          ? `${rsvp.activeRsvp.name} (${rsvp.activeRsvp.seats} දෙනෙක්) — මහව හමුවෙමු`
                          : `${rsvp.activeRsvp.name}, ${rsvp.activeRsvp.seats} ${rsvp.activeRsvp.seats === 1 ? "seat" : "seats"} reserved.`
                        : isSi
                          ? `${rsvp.activeRsvp.name} — ඔබේ සුබ පැතුමට ස්තුතියි`
                          : `${rsvp.activeRsvp.name} — thank you for your blessings.`}
                    </p>

                    <div className="pt-2 space-y-2.5">
                      <a
                        href={rsvp.buildWhatsappConfirmUrl(rsvp.activeRsvp)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#1E7E48] text-white text-xs font-medium hover:bg-[#176539] transition"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>
                          {isSi ? "WhatsApp මගින් දැනුම් දෙන්න" : "Confirm via WhatsApp"}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={() => rsvp.setIsEditing(true)}
                        className="text-xs text-[#6B655D] underline underline-offset-4 hover:text-[#141312] cursor-pointer"
                      >
                        {isSi ? "විස්තර වෙනස් කරන්න" : "Update response"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <label className="block text-[11px] text-[#6B655D] font-dm mb-1">
                        {isSi ? "අමුත්තාගේ නම" : "Guest or Family Name"}
                      </label>
                      <input
                        type="text"
                        required
                        value={rsvp.name}
                        onChange={(e) => rsvp.setName(e.target.value)}
                        placeholder={rsvp.recipientDisplayName}
                        className="w-full bg-transparent border-b border-[#141312]/35 py-2 text-sm text-[#141312] focus:outline-none focus:border-[#141312]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => rsvp.setAttending("yes")}
                        className={`py-2.5 px-3 border text-xs font-medium transition cursor-pointer ${
                          rsvp.attending === "yes"
                            ? "bg-[#141312] text-[#F6F4EF] border-[#141312]"
                            : "border-[#141312]/22 text-[#59534B] hover:border-[#141312]/50"
                        }`}
                      >
                        {isSi ? "සතුටින් සහභාගී වෙමි" : "Will Attend"}
                      </button>
                      <button
                        type="button"
                        onClick={() => rsvp.setAttending("afar")}
                        className={`py-2.5 px-3 border text-xs font-medium transition cursor-pointer ${
                          rsvp.attending === "afar"
                            ? "bg-[#141312] text-[#F6F4EF] border-[#141312]"
                            : "border-[#141312]/22 text-[#59534B] hover:border-[#141312]/50"
                        }`}
                      >
                        {isSi ? "දුර සිට සුබ පතමි" : "With Blessings"}
                      </button>
                    </div>

                    {rsvp.attending === "yes" && (
                      <div className="flex items-center justify-between border-b border-[#141312]/16 pb-3">
                        <span className="text-xs text-[#59534B] font-dm">
                          {isSi ? "පැමිණෙන ගණන" : "Number of guests"}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {Array.from(
                            { length: rsvp.maxSelectableSeats },
                            (_, i) => i + 1
                          ).map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => rsvp.setSeats(n)}
                              className={`w-7 h-7 text-xs font-medium border transition cursor-pointer ${
                                rsvp.seats === n
                                  ? "bg-[#141312] text-[#F6F4EF] border-[#141312]"
                                  : "border-[#141312]/20 text-[#59534B] hover:border-[#141312]"
                              }`}
                            >
                              {n}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-[11px] text-[#6B655D] font-dm mb-1">
                        {isSi ? "සුබ පැතුම (අවශ්‍ය නම්)" : "Note for Kavindi & Dineth (optional)"}
                      </label>
                      <input
                        type="text"
                        value={rsvp.note}
                        onChange={(e) => rsvp.setNote(e.target.value)}
                        placeholder={isSi ? "ඔබේ ආශිර්වාදය මෙහි ලියන්න" : "A short wish"}
                        className="w-full bg-transparent border-b border-[#141312]/25 py-2 text-sm text-[#141312] focus:outline-none focus:border-[#141312]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-[#141312] text-[#F6F4EF] text-xs font-medium tracking-wide hover:bg-black transition cursor-pointer"
                    >
                      {isSi ? "පැමිණීම තහවුරු කරන්න" : "Confirm Attendance"}
                    </button>
                  </form>
                )}
              </div>

              <div className="pt-5 flex items-center justify-between text-[11px] text-[#7A746C] font-dm">
                <span>Hotel Yapahuwa Paradise</span>
                <span>Maho 60600</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>

      {/* Signature Control: Physical 35mm Kodak Portra Film Contact Strip */}
      <div className="w-full mt-3.5 bg-[#121110] border border-white/10 shadow-[0_20px_40px_-14px_rgba(0,0,0,0.75)] select-none">
        {/* Top sprocket perforation strip + amber film stock print */}
        <div className="flex items-center justify-between px-3 pt-1.5 pb-1">
          <span className="text-[9px] tracking-[0.18em] text-[#C89A54]/85 font-dm font-semibold">
            PORTRA 400
          </span>
          <div className="flex-1 mx-3 h-2 film-sprocket-row" aria-hidden="true" />
          <span className="text-[9px] tracking-[0.18em] text-[#C89A54]/85 font-dm font-semibold">
            MAHO 27
          </span>
        </div>

        {/* 3 Selectable Contact Sheet Frames */}
        <div className="grid grid-cols-3 gap-2 px-2.5 py-1.5">
          {[
            {
              id: "01A" as FilmFrameId,
              label: isSi ? "ඇරයුම" : "Portrait",
              thumb: "/images/film-couple-golden.webp",
            },
            {
              id: "02A" as FilmFrameId,
              label: isSi ? "ස්ථානය" : "Venue",
              thumb: "/images/film-couple-hands.webp",
            },
            {
              id: "03A" as FilmFrameId,
              label: "RSVP",
              thumb: null,
            },
          ].map((frame) => {
            const selected = activeFrame === frame.id;
            return (
              <button
                key={frame.id}
                type="button"
                onClick={() => setActiveFrame(frame.id)}
                data-testid={`film-frame-${frame.id}`}
                className={`group relative flex flex-col text-left transition cursor-pointer ${
                  selected ? "opacity-100" : "opacity-65 hover:opacity-90"
                }`}
              >
                <div
                  className={`relative w-full aspect-[4/2.6] overflow-hidden border ${
                    selected
                      ? "border-[#D6A65C] ring-1 ring-[#D6A65C]/60"
                      : "border-white/18"
                  }`}
                >
                  {frame.thumb ? (
                    <Image
                      src={frame.thumb}
                      alt={frame.label}
                      fill
                      sizes="130px"
                      className="object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#1F1D1B] flex flex-col items-center justify-center text-[#F6F4EF] px-2">
                      <span className="font-bodoni text-sm tracking-wide">
                        {rsvp.activeRsvp ? "✓ Saved" : "R.S.V.P."}
                      </span>
                      <span className="text-[9px] text-[#C89A54] mt-0.5">
                        14 · 08 · 27
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-1 flex items-center justify-between px-0.5">
                  <span
                    className={`text-[9px] font-dm font-semibold tabular-nums ${
                      selected ? "text-[#E2B56B]" : "text-[#9A9288]"
                    }`}
                  >
                    {frame.id}
                  </span>
                  <span
                    className={`text-[10px] font-dm ${
                      selected ? "text-[#F6F4EF]" : "text-[#9A9288]"
                    }`}
                  >
                    {frame.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom sprocket perforation strip */}
        <div className="px-3 pt-1 pb-2">
          <div className="w-full h-2 film-sprocket-row" aria-hidden="true" />
        </div>
      </div>

      {/* Fullscreen Darkroom Loupe Lightbox */}
      <AnimatePresence>
        {loupeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLoupeImage(null)}
            className="fixed inset-0 z-[90] bg-[#0B0A09]/92 backdrop-blur-sm flex flex-col items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[440px] flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setLoupeImage(null)}
                aria-label="Close photograph loupe"
                className="self-end mb-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/18 text-[#F6F4EF] text-xs transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>{isSi ? "වසන්න" : "Close"}</span>
              </button>
              <div className="relative w-full aspect-[4/4.6] bg-[#161514] border border-white/15 overflow-hidden">
                <Image
                  src={loupeImage.src}
                  alt={loupeImage.caption}
                  fill
                  sizes="440px"
                  className="object-contain"
                />
              </div>
              <div className="w-full mt-3 flex items-center justify-between text-xs text-[#D6D0C6]">
                <span className={isSi ? "font-si-body" : "font-bodoni text-sm"}>
                  {loupeImage.caption}
                </span>
                <span className="text-[10px] text-[#C89A54] font-dm">
                  {loupeImage.stock}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
