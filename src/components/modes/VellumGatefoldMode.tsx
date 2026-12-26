"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarPlus,
  Check,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { GuestInvitation, Language, WEDDING_CARD } from "@/data/weddingConfig";
import { useInvitationRsvp, usePoruwaCountdown } from "@/hooks/useInvitationRsvp";
import { buildGoogleCalendarUrl } from "@/lib/calendar";

interface VellumGatefoldModeProps {
  guest: GuestInvitation;
  lang: Language;
  isOpened: boolean;
  onOpened: () => void;
}

type PocketTab = "ceremony" | "directions" | "rsvp";

export function VellumGatefoldMode({
  guest,
  lang,
  isOpened,
  onOpened,
}: VellumGatefoldModeProps) {
  const [activeTab, setActiveTab] = useState<PocketTab>("ceremony");
  const isSi = lang === "si";
  const countdown = usePoruwaCountdown();
  const rsvp = useInvitationRsvp(guest, lang);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    rsvp.submitRsvp();
  };

  return (
    <div className="w-full max-w-[432px] flex flex-col items-center">
      {/* Main 600gsm Cotton Folio with 3D Frosted Vellum Double Doors */}
      <div className="relative w-full perspective-1400">
        <article className="relative w-full cotton-600gsm rounded-[2px] min-h-[612px] flex flex-col justify-between overflow-hidden px-6 pt-7 pb-6 sm:px-8 sm:pt-8">
          {/* Blind-Debossed Architectural Yapahuwa Arch (Background Paper Relief) */}
          <svg
            viewBox="0 0 360 520"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-4 bottom-4 w-[calc(100%-32px)] h-[calc(100%-32px)]"
          >
            <path
              d="M36 504 V178 C36 86 100 26 180 26 C260 26 324 86 324 178 V504"
              stroke="#D8D2C5"
              strokeWidth="1.5"
            />
            <path
              d="M44 504 V182 C44 95 104 36 180 36 C256 36 316 95 316 182 V504"
              stroke="#FAF8F2"
              strokeWidth="1.2"
            />
            <path
              d="M64 494 V190 C64 114 114 60 180 60 C246 60 296 114 296 190 V494"
              stroke="#DFD9CC"
              strokeWidth="0.9"
            />
          </svg>

          {/* Inner Letterpress Invitation Content */}
          <div className="relative z-10 text-center pt-5 text-[#233028]">
            {/* Parents' Blessing */}
            <p
              className={`text-[12.5px] leading-[1.6] text-[#455249] max-w-[300px] mx-auto ${
                isSi ? "font-si-body" : "font-en-serif text-[14.5px]"
              }`}
            >
              {isSi
                ? "සරත් සහ මල්කාන්ති බණ්ඩාර මහත්ම මහත්මියන් හා ගාමිණී සහ ශාන්ති විජේසිංහ මහත්ම මහත්මියන්ගේ ආදරණීය දූපුතුන් වන"
                : "Together with their families, Mr. & Mrs. Sarath Bandara and Mr. & Mrs. Gamini Wijesinghe"}
            </p>

            {/* Single-Family Sculptural Typography: Cormorant Garamond Mastery */}
            <div className="mt-5 mb-4">
              <h1
                className={`letterpress-text text-[#233028] leading-[0.98] ${
                  isSi
                    ? "font-si-name text-[34px] sm:text-[38px] font-bold"
                    : "font-en-serif text-[46px] sm:text-[50px] font-normal tracking-tight"
                }`}
              >
                {isSi ? WEDDING_CARD.couple.brideSi : WEDDING_CARD.couple.brideEn}
              </h1>
              <p className="font-en-serif italic text-xl text-[#5E5438] my-1">
                {isSi ? "සහ" : "and"}
              </p>
              <p
                className={`letterpress-text text-[#233028] leading-[0.98] ${
                  isSi
                    ? "font-si-name text-[34px] sm:text-[38px] font-bold"
                    : "font-en-serif text-[46px] sm:text-[50px] font-normal tracking-tight"
                }`}
              >
                {isSi ? WEDDING_CARD.couple.groomSi : WEDDING_CARD.couple.groomEn}
              </p>
            </div>

            <p
              className={`text-xs text-[#4C5950] max-w-[270px] mx-auto ${
                isSi ? "font-si-body leading-relaxed" : "font-en-serif italic text-[15px]"
              }`}
            >
              {isSi
                ? "හෙළ කුල සිරිතට අතිනත ගන්නා මංගල උත්සවය සඳහා සෙනෙහසින් ඇරයුම් කර සිටිති"
                : "request the pleasure of your company at their Poruwa ceremony and luncheon"}
            </p>

            {/* Date & Venue Architectural Hairline */}
            <div className="mt-5 pt-4 border-t border-[#233028]/14 max-w-[290px] mx-auto space-y-1">
              <p
                className={`font-semibold text-[#233028] ${
                  isSi ? "font-si-name text-base" : "font-en-serif text-[20px]"
                }`}
              >
                {isSi ? WEDDING_CARD.ceremony.dateSi : WEDDING_CARD.ceremony.dateEn}
              </p>
              <p
                className={`text-[#455249] ${
                  isSi ? "font-si-body text-xs" : "font-en-serif text-[15.5px]"
                }`}
              >
                {isSi
                  ? "යාපහුව පැරඩයිස් හෝටලය, මහව — පෝරුව පෙ.ව. 09.42"
                  : "Hotel Yapahuwa Paradise, Maho — Poruwa at 9:42 AM"}
              </p>
            </div>

            {/* Guest Name Printed Quietly */}
            <p
              className={`mt-4 text-[#5E5438] ${
                isSi ? "font-si-name text-lg" : "font-en-serif italic text-xl"
              }`}
            >
              {rsvp.recipientDisplayName}
            </p>
          </div>

          {/* Physical 3-Tab Stationery Pocketfold Insert Area */}
          <div className="relative z-10 mt-6 pt-3">
            {/* Three stepped paper insert tabs peeking out of the cotton pocket */}
            <div className="grid grid-cols-3 gap-1.5 items-end px-1">
              {(
                [
                  { id: "ceremony", en: "Ceremony", si: "චාරිත්‍ර" },
                  { id: "directions", en: "Directions", si: "මාර්ගය" },
                  { id: "rsvp", en: "Reply", si: "RSVP" },
                ] as { id: PocketTab; en: string; si: string }[]
              ).map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    data-testid={`vellum-tab-${tab.id}`}
                    className={`relative text-center py-2 px-2 border border-b-0 transition cursor-pointer ${
                      selected
                        ? "bg-[#FAF8F3] border-[#233028]/22 text-[#233028] -mb-px z-20 pt-2.5 font-semibold"
                        : "bg-[#E4DFD4] border-[#233028]/14 text-[#535D56] hover:bg-[#EAE6DC] z-10"
                    }`}
                  >
                    <span className={isSi ? "font-si-body text-xs" : "font-en-serif text-sm"}>
                      {isSi ? tab.si : tab.en}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Pocket Insert Card Surface */}
            <div className="relative z-10 bg-[#FAF8F3] border border-[#233028]/20 p-4 shadow-[0_-6px_18px_rgba(35,48,40,0.06)]">
              <AnimatePresence mode="wait">
                {activeTab === "ceremony" && (
                  <motion.div
                    key="tab-ceremony"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-3 text-center text-[#233028]"
                  >
                    <div className="grid grid-cols-4 gap-1 py-1.5 border-b border-[#233028]/10">
                      {[
                        { v: countdown.days, l: isSi ? "දින" : "Days" },
                        { v: countdown.hours, l: isSi ? "පැය" : "Hrs" },
                        { v: countdown.minutes, l: isSi ? "මිනි" : "Min" },
                        { v: countdown.seconds, l: isSi ? "තත්" : "Sec" },
                      ].map((u) => (
                        <div key={u.l}>
                          <div
                            suppressHydrationWarning
                            className="font-en-serif text-xl font-semibold tabular-nums leading-none"
                          >
                            {String(u.v).padStart(2, "0")}
                          </div>
                          <div className="text-[10px] text-[#5B675F] mt-0.5">{u.l}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs text-[#455249] px-1">
                      <span>{isSi ? "පැමිණීම" : "Arrival"}</span>
                      <span className="font-en-serif text-sm font-semibold text-[#233028]">
                        8:45 AM
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#455249] px-1">
                      <span>{isSi ? "පෝරුවේ සුබ මොහොත" : "Poruwa Auspicious Hour"}</span>
                      <span className="font-en-serif text-sm font-semibold text-[#5E5438]">
                        9:42 AM
                      </span>
                    </div>
                    <div className="pt-2 border-t border-[#233028]/10 flex items-center justify-center gap-4 text-xs text-[#455249]">
                      {WEDDING_CARD.eventMeta.contacts.map((c) => (
                        <a
                          key={c.tel}
                          href={`tel:${c.tel}`}
                          className="inline-flex items-center gap-1 hover:text-[#233028]"
                        >
                          <Phone className="w-3 h-3 text-[#5E5438]" />
                          <span>{c.label}</span>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === "directions" && (
                  <motion.div
                    key="tab-directions"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-3 text-center"
                  >
                    <p
                      className={`text-[#233028] font-semibold ${
                        isSi ? "font-si-body text-sm" : "font-en-serif text-lg"
                      }`}
                    >
                      {isSi
                        ? WEDDING_CARD.ceremony.hotelSi
                        : WEDDING_CARD.eventMeta.venueNameEn}
                    </p>
                    <p className="text-xs text-[#4C5950]">
                      {isSi
                        ? WEDDING_CARD.eventMeta.addressSi
                        : WEDDING_CARD.eventMeta.addressEn}
                    </p>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <a
                        href={WEDDING_CARD.eventMeta.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#233028] text-[#FAF8F3] text-xs font-medium hover:bg-[#18221C] transition"
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#D8C79D]" />
                        <span>{isSi ? "Google සිතියම" : "Google Maps"}</span>
                        <ExternalLink className="w-3 h-3 opacity-65" />
                      </a>
                      <a
                        href={buildGoogleCalendarUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border border-[#233028]/30 text-[#233028] text-xs font-medium hover:bg-[#233028]/5 transition"
                      >
                        <CalendarPlus className="w-3.5 h-3.5 text-[#5E5438]" />
                        <span>{isSi ? "Calendar එක් කරන්න" : "Google Calendar"}</span>
                      </a>
                    </div>
                  </motion.div>
                )}

                {activeTab === "rsvp" && (
                  <motion.div
                    key="tab-rsvp"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                  >
                    {rsvp.activeRsvp ? (
                      <div className="text-center py-2 space-y-3">
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5E5438]">
                          <Check className="w-4 h-4" />
                          <span>{isSi ? "පැමිණීම සටහන් විය" : "Reply Received"}</span>
                        </div>
                        <p className="font-en-serif text-base text-[#233028]">
                          {rsvp.activeRsvp.attending === "yes"
                            ? isSi
                              ? `${rsvp.activeRsvp.name} (${rsvp.activeRsvp.seats} දෙනෙක්)`
                              : `${rsvp.activeRsvp.name} — ${rsvp.activeRsvp.seats} ${rsvp.activeRsvp.seats === 1 ? "guest" : "guests"}`
                            : `${rsvp.activeRsvp.name} — ${isSi ? "ආශිර්වාද සහිතව" : "Sending blessings"}`}
                        </p>
                        <a
                          href={rsvp.buildWhatsappConfirmUrl(rsvp.activeRsvp)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#1E7E48] text-white text-xs font-medium hover:bg-[#176438] transition"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>
                            {isSi ? "WhatsApp මගින් දැනුම් දෙන්න" : "Confirm via WhatsApp"}
                          </span>
                        </a>
                        <button
                          type="button"
                          onClick={() => rsvp.setIsEditing(true)}
                          className="text-[11px] text-[#5B675F] underline underline-offset-4 cursor-pointer"
                        >
                          {isSi ? "විස්තර වෙනස් කරන්න" : "Edit reply"}
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-2.5">
                        <input
                          type="text"
                          required
                          value={rsvp.name}
                          onChange={(e) => rsvp.setName(e.target.value)}
                          placeholder={isSi ? "ඔබේ නම" : "Guest or Family Name"}
                          className="w-full bg-transparent border-b border-[#233028]/30 py-1.5 text-xs sm:text-sm text-[#233028] focus:outline-none focus:border-[#233028]"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => rsvp.setAttending("yes")}
                            className={`py-2 border text-xs transition cursor-pointer ${
                              rsvp.attending === "yes"
                                ? "bg-[#233028] text-[#FAF8F3] border-[#233028]"
                                : "border-[#233028]/22 text-[#455249]"
                            }`}
                          >
                            {isSi ? "සහභාගී වෙමි" : "Accepts"}
                          </button>
                          <button
                            type="button"
                            onClick={() => rsvp.setAttending("afar")}
                            className={`py-2 border text-xs transition cursor-pointer ${
                              rsvp.attending === "afar"
                                ? "bg-[#233028] text-[#FAF8F3] border-[#233028]"
                                : "border-[#233028]/22 text-[#455249]"
                            }`}
                          >
                            {isSi ? "දුර සිට සුබ පතමි" : "Sends Blessings"}
                          </button>
                        </div>

                        {rsvp.attending === "yes" && (
                          <div className="flex items-center justify-between text-xs text-[#455249]">
                            <span>{isSi ? "ආසන" : "Guests"}</span>
                            <div className="flex gap-1.5">
                              {Array.from(
                                { length: rsvp.maxSelectableSeats },
                                (_, i) => i + 1
                              ).map((num) => (
                                <button
                                  key={num}
                                  type="button"
                                  onClick={() => rsvp.setSeats(num)}
                                  className={`w-7 h-7 text-xs border transition cursor-pointer ${
                                    rsvp.seats === num
                                      ? "bg-[#233028] text-[#FAF8F3] border-[#233028]"
                                      : "border-[#233028]/20 text-[#455249]"
                                  }`}
                                >
                                  {num}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        <button
                          type="submit"
                          className="w-full py-2.5 bg-[#233028] text-[#FAF8F3] text-xs font-medium hover:bg-[#161F19] transition cursor-pointer"
                        >
                          {isSi ? "පැමිණීම තහවුරු කරන්න" : "Confirm Attendance"}
                        </button>
                      </form>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ==========================================================
              3D TRANSLUCENT FROSTED VELLUM DOUBLE GATEFOLD DOORS
              ========================================================== */}
          {/* Left Vellum Door */}
          <motion.div
            initial={false}
            animate={{
              rotateY: isOpened ? -136 : 0,
              opacity: isOpened ? 0 : 1,
            }}
            transition={{
              rotateY: { duration: 0.92, ease: [0.22, 1, 0.36, 1], delay: isOpened ? 0.14 : 0 },
              opacity: { duration: 0.32, delay: isOpened ? 0.62 : 0 },
            }}
            style={{ transformOrigin: "left center" }}
            className={`vellum-door absolute inset-y-0 left-0 w-1/2 z-30 border-r border-[#233028]/14 ${
              isOpened ? "pointer-events-none" : "pointer-events-auto"
            }`}
            aria-hidden={isOpened}
          />

          {/* Right Vellum Door */}
          <motion.div
            initial={false}
            animate={{
              rotateY: isOpened ? 136 : 0,
              opacity: isOpened ? 0 : 1,
            }}
            transition={{
              rotateY: { duration: 0.92, ease: [0.22, 1, 0.36, 1], delay: isOpened ? 0.14 : 0 },
              opacity: { duration: 0.32, delay: isOpened ? 0.62 : 0 },
            }}
            style={{ transformOrigin: "right center" }}
            className={`vellum-door absolute inset-y-0 right-0 w-1/2 z-30 border-l border-[#233028]/10 ${
              isOpened ? "pointer-events-none" : "pointer-events-auto"
            }`}
            aria-hidden={isOpened}
          />

          {/* Horizontal Linen Belly Band + Olive-Bronze Wax Seal */}
          <AnimatePresence>
            {!isOpened && (
              <motion.div
                key="vellum-belly-band"
                initial={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -42, transition: { duration: 0.36, ease: "easeIn" } }}
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center"
              >
                {/* Translucent Linen Strap */}
                <div className="w-full bg-[#E8E2D4]/94 border-y border-[#5E5438]/28 py-4 px-5 shadow-[0_12px_28px_rgba(28,36,30,0.14)] flex flex-col items-center text-center">
                  <p
                    className={`text-[#233028] ${
                      isSi ? "font-si-name text-lg font-bold" : "font-en-serif italic text-xl"
                    }`}
                  >
                    {rsvp.recipientDisplayName}
                  </p>
                  <p className="text-[11px] text-[#5E5438] mt-0.5 font-en-serif tracking-wide">
                    {isSi ? "2027 අගෝස්තු 14 · මහව" : "14 August 2027 · Yapahuwa, Maho"}
                  </p>
                </div>

                {/* Olive-Bronze Wax Monogram Seal Button */}
                <motion.button
                  type="button"
                  onClick={onOpened}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  data-testid="vellum-open-seal"
                  aria-label="Open frosted vellum gatefold doors"
                  className="-mt-3.5 w-[74px] h-[74px] rounded-full bg-gradient-to-br from-[#7B6E4A] via-[#5E5438] to-[#3E3724] text-[#F5EFE0] border-2 border-[#A79871]/60 shadow-[0_14px_26px_rgba(32,36,28,0.34),inset_0_2px_6px_rgba(255,250,235,0.3)] flex flex-col items-center justify-center cursor-pointer"
                >
                  <span className="font-en-serif text-lg tracking-wider leading-none">
                    K&amp;D
                  </span>
                </motion.button>

                <button
                  type="button"
                  onClick={onOpened}
                  className="mt-4 px-4 py-1.5 bg-[#233028] text-[#FAF8F3] text-xs font-medium shadow-sm hover:bg-[#17211B] transition cursor-pointer"
                >
                  {isSi ? "වෙලම් ද්වාරය විවෘත කරන්න" : "Open Vellum Gatefold"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </article>
      </div>
    </div>
  );
}
