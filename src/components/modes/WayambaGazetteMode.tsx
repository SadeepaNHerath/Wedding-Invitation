"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  BookOpen,
  CalendarPlus,
  Check,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Scissors,
} from "lucide-react";
import { GuestInvitation, Language, WEDDING_CARD } from "@/data/weddingConfig";
import { useInvitationRsvp, usePoruwaCountdown } from "@/hooks/useInvitationRsvp";
import { buildGoogleCalendarUrl } from "@/lib/calendar";

interface WayambaGazetteModeProps {
  guest: GuestInvitation;
  lang: Language;
}

export function WayambaGazetteMode({ guest, lang }: WayambaGazetteModeProps) {
  const [pageTwo, setPageTwo] = useState(false);
  const isSi = lang === "si";
  const countdown = usePoruwaCountdown();
  const rsvp = useInvitationRsvp(guest, lang);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    rsvp.submitRsvp();
  };

  return (
    <div className="w-full max-w-[432px] flex flex-col items-center">
      {/* 3D Broadsheet Newspaper Page Turn Container */}
      <div className="w-full perspective-1400">
        <motion.div
          animate={{ rotateY: pageTwo ? -180 : 0 }}
          transition={{ duration: 0.72, ease: "easeInOut" }}
          className="relative w-full preserve-3d grid"
        >
          {/* ================= PAGE 1: FRONT BROADSHEET ================= */}
          <motion.article
            initial={false}
            animate={{
              opacity: pageTwo ? 0 : 1,
              visibility: pageTwo ? "hidden" : "visible",
            }}
            transition={{ duration: 0.01, delay: 0.35 }}
            style={{
              transform: "rotateY(0deg) translateZ(1px)",
              WebkitBackfaceVisibility: "hidden",
              backfaceVisibility: "hidden",
            }}
            className={`col-start-1 row-start-1 backface-hidden relative w-full newsprint-sheet text-[#171615] px-5 pt-5 pb-5 sm:px-6 ${
              pageTwo ? "pointer-events-none z-0" : "pointer-events-auto z-10"
            }`}
            aria-hidden={pageTwo}
          >
            {/* Classic Broadsheet Masthead */}
            <header className="border-b-[3px] border-double border-[#171615] pb-2 text-center">
              <h1
                className={`text-[#171615] leading-none tracking-tight ${
                  isSi
                    ? "font-si-name text-[26px] sm:text-[30px] font-bold"
                    : "font-playfair text-[27px] sm:text-[31px] font-black uppercase tracking-[0.04em]"
                }`}
              >
                {isSi ? "වයඹ මංගල පුවත්පත" : "The Wayamba Gazette"}
              </h1>
              <div className="mt-2 pt-1.5 border-t border-[#171615]/70 flex items-center justify-between text-[10px] font-newsreader text-[#49443E]">
                <span>{isSi ? "මහව · විශේෂ කලාපය" : "Vol. I, No. 14"}</span>
                <span className="font-semibold text-[#982522]">
                  {isSi ? "2027 අගෝස්තු 14" : "Saturday, 14 August 2027"}
                </span>
                <span>{isSi ? "යාපහුව" : "Maho Edition"}</span>
              </div>
            </header>

            {/* Personalized Subscriber Edition Strip */}
            <div className="py-1.5 border-b border-[#171615]/25 flex items-center justify-between text-[11px] font-newsreader">
              <span className="italic text-[#5D574F]">
                {isSi ? "විශේෂ ආරාධිත පිටපත:" : "Subscriber Edition:"}
              </span>
              <span className="font-semibold text-[#171615] truncate max-w-[230px]">
                {rsvp.recipientDisplayName}
              </span>
            </div>

            {/* Broadsheet Lead Story Headline */}
            <div className="mt-3.5 text-center">
              <h2
                className={`leading-[1.08] text-[#171615] ${
                  isSi
                    ? "font-si-name text-[24px] font-bold"
                    : "font-playfair text-[26px] sm:text-[29px] font-bold"
                }`}
              >
                {isSi
                  ? "කවින්දි සහ දිනෙත් යාපහුවේදී යුගදිවියට"
                  : "Kavindi & Dineth to Wed at Yapahuwa"}
              </h2>
            </div>

            {/* Lead Photojournalism Plate */}
            <figure className="mt-2.5">
              <div className="relative w-full aspect-[4/2.35] border border-[#171615]/80 bg-[#1B1A18] overflow-hidden">
                <Image
                  src="/images/film-couple-hands.webp"
                  alt="Black and white archival photograph of Kavindi and Dineth's hands holding jasmine blossoms"
                  fill
                  priority
                  sizes="400px"
                  className="object-cover object-center grayscale contrast-[1.05]"
                />
              </div>
              <figcaption className="mt-1.5 text-[10.5px] italic text-[#5D574F] font-newsreader text-right">
                {isSi
                  ? "පෝරුවේ චාරිත්‍ර පෙ.ව. 09.42 ට යාපහුව පැරඩයිස් හෝටලයේදී."
                  : "Poruwa ceremony set for 9:42 AM at Hotel Yapahuwa Paradise, Maho."}
              </figcaption>
            </figure>

            {/* Classic Two-Column Newspaper Copy with Drop Cap */}
            <div className="mt-3.5 pt-3 border-t border-[#171615]/30 grid grid-cols-2 gap-3.5 text-[11.5px] leading-[1.52] text-[#242220] font-newsreader">
              <div className="pr-2 border-r border-[#171615]/20">
                <p className={isSi ? "font-si-body text-[11px] leading-[1.6]" : ""}>
                  {!isSi && (
                    <span className="float-left font-playfair font-bold text-[32px] leading-[0.82] pr-1 pt-0.5 text-[#982522]">
                      M
                    </span>
                  )}
                  {isSi
                    ? "සරත් බණ්ඩාර සහ මල්කාන්ති බණ්ඩාර මහත්ම මහත්මියන්ගේ ආදරණීය දියණිය කවින්දි සහ ගාමිණී විජේසිංහ සහ ශාන්ති විජේසිංහ මහත්ම මහත්මියන්ගේ ආදරණීය පුත් දිනෙත් අතිනත ගැනීමේ මංගල උත්සවය පැවැත්වේ."
                    : "r. & Mrs. Sarath Bandara of Maho and Mr. & Mrs. Gamini Wijesinghe of Kurunegala joyfully announce the forthcoming marriage of their children, Kavindi and Dineth."}
                </p>
              </div>

              <div className="space-y-2">
                <p className={isSi ? "font-si-body text-[11px] leading-[1.6]" : ""}>
                  {isSi
                    ? "මහව, යාපහුව කිංඩම් පාරේ “යාපහුව පැරඩයිස්” හෝටලයේදී 2027 අගෝස්තු 14 සෙනසුරාදා පැවැත්වෙන දිවා ප්‍රිය සම්භාෂණයට සෙනෙහසින් ආරාධනා."
                    : "Ceremonial Poruwa rites open promptly at 9:42 AM on Saturday, 14 August 2027 at Hotel Yapahuwa Paradise, followed by a daytime luncheon."}
                </p>
                <div className="pt-1 border-t border-dotted border-[#171615]/35 text-[10.5px] text-[#49443E]">
                  {WEDDING_CARD.eventMeta.contacts.map((c) => (
                    <a
                      key={c.tel}
                      href={`tel:${c.tel}`}
                      className="block hover:text-[#982522] tabular-nums"
                    >
                      Tel: {c.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Page-Turn Fold Trigger */}
            <div className="mt-4 pt-2.5 border-t border-[#171615]/70 flex items-center justify-between">
              <span className="text-[10.5px] font-newsreader italic text-[#5D574F]">
                {isSi ? "පිටුව 1 / 2" : "Page 1 of 2"}
              </span>
              <button
                type="button"
                onClick={() => setPageTwo(true)}
                data-testid="gazette-turn-page-2"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#171615] text-[#EFEBE0] text-xs font-newsreader font-medium hover:bg-[#982522] transition cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>
                  {isSi ? "2 පිටුව — සිතියම සහ RSVP" : "Turn to Page 2 · Reply Coupon"}
                </span>
              </button>
            </div>
          </motion.article>

          {/* ================= PAGE 2: DISPATCH & CUT-OUT REPLY COUPON ================= */}
          <motion.article
            initial={false}
            animate={{
              opacity: pageTwo ? 1 : 0,
              visibility: pageTwo ? "visible" : "hidden",
            }}
            transition={{ duration: 0.01, delay: 0.35 }}
            style={{
              transform: "rotateY(180deg) translateZ(1px)",
              WebkitBackfaceVisibility: "hidden",
              backfaceVisibility: "hidden",
            }}
            className={`col-start-1 row-start-1 backface-hidden relative w-full newsprint-sheet text-[#171615] px-5 pt-5 pb-5 sm:px-6 flex flex-col justify-between ${
              pageTwo ? "pointer-events-auto z-10" : "pointer-events-none z-0"
            }`}
            aria-hidden={!pageTwo}
          >
            <div>
              {/* Running Gazette Header */}
              <div className="flex items-center justify-between border-b-2 border-[#171615] pb-2">
                <button
                  type="button"
                  onClick={() => setPageTwo(false)}
                  data-testid="gazette-turn-page-1"
                  className="text-xs font-newsreader font-semibold text-[#982522] hover:text-[#171615] underline underline-offset-4 cursor-pointer"
                >
                  {isSi ? "මුල් පිටුවට" : "Front Page"}
                </button>
                <span className="font-playfair font-bold text-xs uppercase tracking-[0.08em]">
                  {isSi ? "2 පිටුව · යාපහුව විස්තර" : "Page Two · Maho Dispatch"}
                </span>
              </div>

              {/* Venue & Countdown Notice Box */}
              <div className="mt-3.5 border border-[#171615]/55 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3
                      className={`text-[#171615] font-bold leading-tight ${
                        isSi ? "font-si-name text-base" : "font-playfair text-lg"
                      }`}
                    >
                      {isSi
                        ? WEDDING_CARD.ceremony.hotelSi
                        : WEDDING_CARD.eventMeta.venueNameEn}
                    </h3>
                    <p className="text-[11px] text-[#49443E] font-newsreader mt-0.5">
                      {isSi
                        ? WEDDING_CARD.eventMeta.addressSi
                        : WEDDING_CARD.eventMeta.addressEn}
                    </p>
                  </div>
                  <div className="text-right shrink-0 border-l border-[#171615]/25 pl-2.5">
                    <div
                      suppressHydrationWarning
                      className="font-playfair font-black text-xl leading-none text-[#982522] tabular-nums"
                    >
                      {countdown.days}
                    </div>
                    <div className="text-[9.5px] font-newsreader text-[#5D574F]">
                      {isSi ? "දින ඉතිරියි" : "days left"}
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a
                    href={WEDDING_CARD.eventMeta.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 bg-[#171615] text-[#EFEBE0] text-[11px] font-newsreader font-medium hover:bg-black transition"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{isSi ? "Google සිතියම" : "Google Maps"}</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                  <a
                    href={buildGoogleCalendarUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-2.5 border border-[#171615]/60 text-[#171615] text-[11px] font-newsreader font-medium hover:bg-[#171615]/6 transition"
                  >
                    <CalendarPlus className="w-3.5 h-3.5 text-[#982522]" />
                    <span>{isSi ? "Calendar එක් කරන්න" : "Google Calendar"}</span>
                  </a>
                </div>
              </div>

              {/* Signature Cut-Out Scissor-Border Reply Coupon */}
              <div className="relative mt-5 border-[1.5px] border-dashed border-[#171615]/75 p-4 bg-[#F5F1E7]/70">
                {/* Inline Scissors perched right on the dotted cut line */}
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-4 bg-[#EFEBE0] px-1 text-[#171615]"
                >
                  <Scissors className="w-4 h-4" />
                </span>

                <div className="flex items-baseline justify-between mb-2.5">
                  <h4
                    className={`font-bold text-[#171615] ${
                      isSi ? "font-si-name text-base" : "font-playfair text-base uppercase tracking-wide"
                    }`}
                  >
                    {isSi ? "පිළිතුරු කූපනය (RSVP)" : "Official Reply Coupon"}
                  </h4>
                  <span className="text-[10px] font-newsreader italic text-[#982522]">
                    {isSi ? "කපා එවන්න" : "Clip & Return"}
                  </span>
                </div>

                {rsvp.activeRsvp ? (
                  <div className="py-4 text-center space-y-3">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 border-2 border-[#982522] text-[#982522] text-xs font-playfair font-bold uppercase tracking-wider">
                      <Check className="w-3.5 h-3.5" />
                      <span>
                        {isSi ? "කර්තෘ මණ්ඩලයට ලැබුණි" : "Logged at Press Desk"}
                      </span>
                    </div>

                    <p className="font-newsreader text-sm text-[#171615]">
                      {rsvp.activeRsvp.attending === "yes"
                        ? isSi
                          ? `${rsvp.activeRsvp.name} (${rsvp.activeRsvp.seats} දෙනෙක්) — මහව හමුවෙමු`
                          : `${rsvp.activeRsvp.name} (${rsvp.activeRsvp.seats} ${rsvp.activeRsvp.seats === 1 ? "seat" : "seats"}) confirmed for Maho.`
                        : `${rsvp.activeRsvp.name} — ${isSi ? "සුබ පැතුම් සටහන් විය" : "warm blessings recorded."}`}
                    </p>

                    <div className="space-y-2 pt-1">
                      <a
                        href={rsvp.buildWhatsappConfirmUrl(rsvp.activeRsvp)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-[#1E7E48] text-white text-xs font-medium hover:bg-[#176438] transition"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>
                          {isSi ? "WhatsApp මගින් දැනුම් දෙන්න" : "Dispatch via WhatsApp"}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={() => rsvp.setIsEditing(true)}
                        className="text-[11px] font-newsreader text-[#5D574F] underline underline-offset-4 cursor-pointer"
                      >
                        {isSi ? "විස්තර වෙනස් කරන්න" : "Edit coupon"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-2.5 font-newsreader">
                    <input
                      type="text"
                      required
                      value={rsvp.name}
                      onChange={(e) => rsvp.setName(e.target.value)}
                      placeholder={isSi ? "අමුත්තාගේ නම" : "Subscriber / Guest Name"}
                      className="w-full bg-transparent border-b border-[#171615]/45 py-1.5 text-xs sm:text-sm text-[#171615] focus:outline-none focus:border-[#982522]"
                    />

                    <div className="grid grid-cols-2 gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => rsvp.setAttending("yes")}
                        className={`py-2 px-2 border text-xs transition cursor-pointer ${
                          rsvp.attending === "yes"
                            ? "bg-[#171615] text-[#EFEBE0] border-[#171615] font-semibold"
                            : "border-[#171615]/30 text-[#49443E]"
                        }`}
                      >
                        {isSi ? "සහභාගී වෙමි" : "Attending"}
                      </button>
                      <button
                        type="button"
                        onClick={() => rsvp.setAttending("afar")}
                        className={`py-2 px-2 border text-xs transition cursor-pointer ${
                          rsvp.attending === "afar"
                            ? "bg-[#171615] text-[#EFEBE0] border-[#171615] font-semibold"
                            : "border-[#171615]/30 text-[#49443E]"
                        }`}
                      >
                        {isSi ? "දුර සිට සුබ පතමි" : "Sending Wishes"}
                      </button>
                    </div>

                    {rsvp.attending === "yes" && (
                      <div className="flex items-center justify-between text-xs text-[#49443E]">
                        <span>{isSi ? "ආසන ගණන:" : "Seats reserved:"}</span>
                        <div className="flex gap-1.5">
                          {Array.from(
                            { length: rsvp.maxSelectableSeats },
                            (_, i) => i + 1
                          ).map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => rsvp.setSeats(n)}
                              className={`w-6 h-6 text-xs border transition cursor-pointer ${
                                rsvp.seats === n
                                  ? "bg-[#171615] text-[#EFEBE0] border-[#171615]"
                                  : "border-[#171615]/30 text-[#49443E]"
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
                      placeholder={
                        isSi ? "සුබ පැතුමක් (අවශ්‍ය නම්)" : "Brief note for the couple (optional)"
                      }
                      className="w-full bg-transparent border-b border-[#171615]/30 py-1.5 text-xs sm:text-sm text-[#171615] focus:outline-none focus:border-[#982522]"
                    />

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#982522] text-[#FAF6EE] text-xs font-semibold tracking-wide hover:bg-[#7A1C19] transition cursor-pointer"
                    >
                      {isSi ? "පිළිතුරු කූපනය යවන්න" : "Submit Reply Coupon"}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Gazette Footer */}
            <footer className="mt-4 pt-2 border-t border-[#171615]/40 flex items-center justify-between text-[10.5px] font-newsreader text-[#5D574F]">
              <span>Printed for Kavindi &amp; Dineth</span>
              <div className="flex items-center gap-3">
                {WEDDING_CARD.eventMeta.contacts.map((c) => (
                  <a
                    key={c.tel}
                    href={`tel:${c.tel}`}
                    className="inline-flex items-center gap-1 hover:text-[#171615]"
                  >
                    <Phone className="w-2.5 h-2.5" />
                    <span>{c.label}</span>
                  </a>
                ))}
              </div>
            </footer>
          </motion.article>
        </motion.div>
      </div>
    </div>
  );
}
