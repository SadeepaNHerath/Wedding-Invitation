"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarPlus,
  Check,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  RotateCw,
  Send,
} from "lucide-react";
import { GuestInvitation, Language, WEDDING_CARD } from "@/data/weddingConfig";
import { useInvitationRsvp, usePoruwaCountdown } from "@/hooks/useInvitationRsvp";
import { buildGoogleCalendarUrl } from "@/lib/calendar";
import {
  GoldCornerMandala,
  JasmineGoldPetals,
  SilverFiligreeWreath,
  TwinSwansHeartEmblem,
} from "./CardOrnaments";
import { EnvelopeStage } from "./EnvelopeStage";

interface PhysicalCardExperienceProps {
  guest: GuestInvitation;
  lang: Language;
  isOpened: boolean;
  onOpened: (withSound: boolean) => void;
}

export function PhysicalCardExperience({
  guest,
  lang,
  isOpened,
  onOpened,
}: PhysicalCardExperienceProps) {
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [showPetals, setShowPetals] = useState<boolean>(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const isSi = lang === "si";
  const countdown = usePoruwaCountdown();
  const rsvp = useInvitationRsvp(guest, lang);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || isFlipped) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 5.5 });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const handleSubmitRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    rsvp.submitRsvp();
    setShowPetals(true);
    window.setTimeout(() => setShowPetals(false), 3600);
  };

  return (
    <div className="w-full max-w-[432px] flex flex-col items-center">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <EnvelopeStage
            key="envelope-closed"
            guest={guest}
            lang={lang}
            onOpened={(withSound) => {
              setIsFlipped(false);
              onOpened(withSound);
            }}
          />
        ) : (
          <motion.div
            key="pearl-card-open"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex flex-col items-center"
          >
            {/* 3D Flippable Physical Invitation Card */}
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="w-full perspective-1400"
            >
              <motion.div
                animate={{
                  rotateY: isFlipped ? 180 : tilt.ry,
                  rotateX: isFlipped ? 0 : tilt.rx,
                }}
                transition={{
                  rotateY: { duration: 0.72, ease: "easeInOut" },
                  rotateX: { duration: 0.3, ease: "easeOut" },
                }}
                className="relative w-full preserve-3d grid"
              >
                {/* ================= FRONT OF PHYSICAL CARD ================= */}
                <motion.article
                  initial={false}
                  animate={{
                    opacity: isFlipped ? 0 : 1,
                    visibility: isFlipped ? "hidden" : "visible",
                  }}
                  transition={{ duration: 0.01, delay: 0.35 }}
                  style={{
                    transform: "rotateY(0deg) translateZ(1px)",
                    WebkitBackfaceVisibility: "hidden",
                    backfaceVisibility: "hidden",
                  }}
                  className={`col-start-1 row-start-1 backface-hidden relative w-full cardstock-pearl rounded-[6px] overflow-hidden px-5 pt-7 pb-6 sm:px-7 sm:pt-8 sm:pb-7 ${
                    isFlipped ? "pointer-events-none z-0" : "pointer-events-auto z-10"
                  }`}
                  aria-hidden={isFlipped}
                >
                  <div className="pearl-sheen-bar" aria-hidden="true" />

                  <GoldCornerMandala
                    position="top-left"
                    className="absolute top-0 left-0 w-28 h-28 sm:w-32 sm:h-32 z-10"
                  />
                  <GoldCornerMandala
                    position="bottom-right"
                    className="absolute bottom-0 right-0 w-28 h-28 sm:w-32 sm:h-32 z-10"
                  />

                  {/* Top Center: Silver Filigree Wreath + Kandyan Couple Portrait */}
                  <div className="relative z-20 mx-auto w-[134px] h-[134px] sm:w-[152px] sm:h-[152px] flex items-center justify-center">
                    <SilverFiligreeWreath className="absolute inset-0 w-full h-full" />
                    <div className="relative w-[96px] h-[96px] sm:w-[110px] sm:h-[110px] rounded-full overflow-hidden">
                      <Image
                        src="/images/kandyan-couple-medallion.webp"
                        alt="Watercolor portrait of Kandyan groom in maroon Nilame attire and bride in ivory Osariya saree"
                        fill
                        priority
                        sizes="140px"
                        className="object-cover object-center scale-[1.24] mix-blend-multiply"
                      />
                    </div>
                  </div>

                  {/* Two-Column Parents & Names Block */}
                  <div className="relative z-20 mt-4 grid grid-cols-2 gap-3 text-center items-end">
                    <div>
                      <div
                        className={`text-[11px] sm:text-[12px] leading-[1.55] text-charcoal-ink/90 ${
                          isSi
                            ? "font-si-body font-medium"
                            : "font-en-serif text-[13px] leading-[1.35]"
                        }`}
                      >
                        {(isSi
                          ? WEDDING_CARD.parents.brideSideSi
                          : WEDDING_CARD.parents.brideSideEn
                        ).map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                      <h1
                        className={`mt-2 text-charcoal-ink leading-none ${
                          isSi
                            ? "font-si-name text-[28px] sm:text-[32px] font-bold"
                            : "font-en-script text-[40px] sm:text-[44px]"
                        }`}
                      >
                        {isSi ? WEDDING_CARD.couple.brideSi : WEDDING_CARD.couple.brideEn}
                      </h1>
                    </div>

                    <div>
                      <div
                        className={`text-[11px] sm:text-[12px] leading-[1.55] text-charcoal-ink/90 ${
                          isSi
                            ? "font-si-body font-medium"
                            : "font-en-serif text-[13px] leading-[1.35]"
                        }`}
                      >
                        {(isSi
                          ? WEDDING_CARD.parents.groomSideSi
                          : WEDDING_CARD.parents.groomSideEn
                        ).map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                      <h2
                        className={`mt-2 text-charcoal-ink leading-none ${
                          isSi
                            ? "font-si-name text-[28px] sm:text-[32px] font-bold"
                            : "font-en-script text-[40px] sm:text-[44px]"
                        }`}
                      >
                        {isSi ? WEDDING_CARD.couple.groomSi : WEDDING_CARD.couple.groomEn}
                      </h2>
                    </div>
                  </div>

                  {/* Centered Ceremonial Body */}
                  <div
                    className={`relative z-20 mt-2.5 text-center text-charcoal-ink space-y-2 ${
                      isSi ? "font-si-body" : "font-en-serif"
                    }`}
                  >
                    <p
                      className={
                        isSi ? "text-[12px] text-ink-soft" : "text-sm italic text-ink-soft"
                      }
                    >
                      {isSi ? WEDDING_CARD.ceremony.bridgeSi : WEDDING_CARD.ceremony.bridgeEn}
                    </p>

                    <p
                      className={
                        isSi
                          ? "text-[12.5px] sm:text-[13.5px] leading-relaxed"
                          : "text-[15px] italic leading-snug px-3"
                      }
                    >
                      {isSi ? WEDDING_CARD.ceremony.verseSi : WEDDING_CARD.ceremony.verseEn}
                    </p>

                    <p
                      className={`pt-1 font-bold text-charcoal-ink ${
                        isSi
                          ? "font-si-name text-[17px] sm:text-[19px] tracking-wide"
                          : "text-[20px] sm:text-[22px] tracking-wide"
                      }`}
                    >
                      {isSi ? WEDDING_CARD.ceremony.dateSi : WEDDING_CARD.ceremony.dateEn}
                    </p>

                    <div className="pt-0.5 space-y-0.5">
                      <p
                        className={
                          isSi
                            ? "text-[13px] font-medium"
                            : "text-[15px] tracking-wide uppercase text-gold-deep font-semibold"
                        }
                      >
                        {isSi ? WEDDING_CARD.ceremony.townSi : WEDDING_CARD.ceremony.townEn}
                      </p>
                      <p
                        className={
                          isSi
                            ? "text-[14.5px] sm:text-[15.5px] font-bold"
                            : "text-[18px] font-semibold"
                        }
                      >
                        {isSi ? WEDDING_CARD.ceremony.hotelSi : WEDDING_CARD.ceremony.hotelEn}
                      </p>
                    </div>

                    <p
                      className={
                        isSi
                          ? "text-[12.5px] sm:text-[13.5px] pt-0.5"
                          : "text-[14.5px] italic text-ink-soft"
                      }
                    >
                      {isSi
                        ? WEDDING_CARD.ceremony.receptionLineSi
                        : WEDDING_CARD.ceremony.receptionLineEn}
                    </p>

                    {/* Personalized Dotted Guest-Name Line */}
                    <div className="pt-2 pb-1 px-4">
                      <div className="mx-auto max-w-[270px] border-b border-dotted border-charcoal-ink/75 pb-1">
                        <span
                          key={rsvp.recipientDisplayName}
                          className={`inline-block animate-ink-write text-charcoal-ink font-semibold ${
                            isSi
                              ? "font-si-name text-[19px] sm:text-[21px]"
                              : "font-en-serif italic text-[22px] sm:text-[24px]"
                          }`}
                        >
                          {rsvp.recipientDisplayName}
                        </span>
                      </div>
                    </div>

                    <p className={isSi ? "text-[13px] sm:text-[14px] font-medium" : "text-[15px]"}>
                      {isSi
                        ? WEDDING_CARD.ceremony.inviteClosingSi
                        : WEDDING_CARD.ceremony.inviteClosingEn}
                    </p>

                    <p
                      className={
                        isSi
                          ? "text-[12px] sm:text-[13px] text-ink-soft font-medium"
                          : "text-[14px] text-gold-deep font-semibold"
                      }
                    >
                      {isSi
                        ? WEDDING_CARD.ceremony.poruwaLineSi
                        : WEDDING_CARD.ceremony.poruwaLineEn}
                    </p>
                  </div>

                  {/* Bottom Row: Contacts (Left) + Twin Swans Heart Crest (Center) */}
                  <div className="relative z-20 mt-4 pt-1 flex items-end justify-between">
                    <div className="flex flex-col text-left text-[11px] sm:text-[12px] font-en-serif tracking-wider text-charcoal-ink/85 leading-[1.55]">
                      {WEDDING_CARD.eventMeta.contacts.map((c) => (
                        <a
                          key={c.tel}
                          href={`tel:${c.tel}`}
                          className="hover:text-gold-deep transition inline-flex items-center gap-1"
                        >
                          <span>{c.label}</span>
                        </a>
                      ))}
                    </div>

                    <div className="absolute left-1/2 -translate-x-1/2 bottom-0">
                      <TwinSwansHeartEmblem className="w-[104px] h-[64px] sm:w-[116px] sm:h-[72px]" />
                    </div>

                    <div className="w-16" aria-hidden="true" />
                  </div>
                </motion.article>

                {/* ================= BACK OF PHYSICAL CARD (3D FLIP) ================= */}
                <motion.article
                  initial={false}
                  animate={{
                    opacity: isFlipped ? 1 : 0,
                    visibility: isFlipped ? "visible" : "hidden",
                  }}
                  transition={{ duration: 0.01, delay: 0.35 }}
                  style={{
                    transform: "rotateY(180deg) translateZ(1px)",
                    WebkitBackfaceVisibility: "hidden",
                    backfaceVisibility: "hidden",
                  }}
                  className={`col-start-1 row-start-1 backface-hidden relative w-full cardstock-pearl rounded-[6px] overflow-hidden px-5 pt-6 pb-6 sm:px-7 sm:pt-7 sm:pb-7 flex flex-col justify-between ${
                    isFlipped ? "pointer-events-auto z-10" : "pointer-events-none z-0"
                  }`}
                  aria-hidden={!isFlipped}
                >
                  {showPetals && <JasmineGoldPetals />}

                  <GoldCornerMandala
                    position="top-left"
                    className="absolute top-0 left-0 w-24 h-24 opacity-60 z-10"
                  />
                  <GoldCornerMandala
                    position="bottom-right"
                    className="absolute bottom-0 right-0 w-24 h-24 opacity-60 z-10"
                  />

                  <div className="relative z-20 flex items-center justify-between border-b border-dotted border-antique-gold/45 pb-3">
                    <button
                      type="button"
                      onClick={() => setIsFlipped(false)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-pearl-ivory/90 border border-antique-gold/35 text-xs font-semibold text-gold-deep hover:text-charcoal-ink hover:bg-white shadow-2xs transition cursor-pointer"
                    >
                      <RotateCw className="w-3.5 h-3.5 -scale-x-100" />
                      <span>{isSi ? "කාඩ්පතේ ඉදිරිපස" : "Front of Card"}</span>
                    </button>
                    <span className="px-2.5 py-0.5 rounded-full bg-pearl-ivory/85 font-en-serif italic text-sm text-ink-soft">
                      {WEDDING_CARD.couple.monogram}
                    </span>
                  </div>

                  {/* Countdown Strip */}
                  <div className="relative z-20 mt-4 text-center">
                    <p className="text-[11px] font-medium text-gold-deep mb-2">
                      {isSi ? "පෝරුවේ සුබ මොහොතට තව" : "Until the Poruwa Ceremony"}
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { v: countdown.days, l: isSi ? "දින" : "Days" },
                        { v: countdown.hours, l: isSi ? "පැය" : "Hrs" },
                        { v: countdown.minutes, l: isSi ? "මිනි" : "Min" },
                        { v: countdown.seconds, l: isSi ? "තත්" : "Sec" },
                      ].map((u) => (
                        <div
                          key={u.l}
                          className="rounded-lg bg-white/65 border border-antique-gold/30 py-2"
                        >
                          <div
                            suppressHydrationWarning
                            className="font-en-serif text-xl sm:text-2xl font-bold text-charcoal-ink tabular-nums leading-none"
                          >
                            {String(u.v).padStart(2, "0")}
                          </div>
                          <div className="text-[10px] text-ink-soft mt-1">{u.l}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Venue Pin + Google Maps / Google Calendar */}
                  <div className="relative z-20 mt-4 rounded-xl bg-white/60 border border-antique-gold/30 p-3.5 text-center">
                    <p
                      className={`text-xs sm:text-sm font-semibold text-charcoal-ink ${
                        isSi ? "font-si-body" : "font-en-serif text-base"
                      }`}
                    >
                      {isSi ? WEDDING_CARD.ceremony.hotelSi : WEDDING_CARD.eventMeta.venueNameEn}
                    </p>
                    <p className="text-[11px] text-ink-soft mt-0.5">
                      {isSi ? WEDDING_CARD.eventMeta.addressSi : WEDDING_CARD.eventMeta.addressEn}
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <a
                        href={WEDDING_CARD.eventMeta.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-charcoal-ink text-pearl-ivory text-[11px] sm:text-xs font-semibold hover:bg-black transition"
                      >
                        <MapPin className="w-3.5 h-3.5 text-gold-bright" />
                        <span>{isSi ? "Google සිතියම" : "Google Maps"}</span>
                        <ExternalLink className="w-3 h-3 opacity-70" />
                      </a>
                      <a
                        href={buildGoogleCalendarUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-antique-gold/20 border border-antique-gold/55 text-charcoal-ink text-[11px] sm:text-xs font-semibold hover:bg-antique-gold/30 transition"
                      >
                        <CalendarPlus className="w-3.5 h-3.5 text-gold-deep" />
                        <span>{isSi ? "Calendar එක් කරන්න" : "Google Calendar"}</span>
                      </a>
                    </div>
                  </div>

                  {/* RSVP Slip */}
                  <div className="relative z-20 mt-4 pt-3.5 border-t border-dotted border-antique-gold/50">
                    {rsvp.activeRsvp ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.45 }}
                        className="text-center py-3 space-y-3"
                      >
                        <motion.div
                          initial={{ scale: 1.4, rotate: -14, opacity: 0 }}
                          animate={{ scale: 1, rotate: -4, opacity: 1 }}
                          transition={{ type: "spring", stiffness: 260, damping: 18 }}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border-2 border-antique-gold bg-antique-gold/15 text-gold-deep text-xs font-bold uppercase tracking-[0.16em]"
                        >
                          <Check className="w-4 h-4" />
                          <span>{isSi ? "පැමිණීම සටහන් විය" : "RSVP Confirmed"}</span>
                        </motion.div>

                        <p
                          className={`text-sm text-charcoal-ink font-medium ${
                            isSi ? "font-si-body" : "font-en-serif text-base"
                          }`}
                        >
                          {rsvp.activeRsvp.attending === "yes"
                            ? isSi
                              ? `${rsvp.activeRsvp.name} (${rsvp.activeRsvp.seats} දෙනෙක්) — මහව හමුවෙමු!`
                              : `${rsvp.activeRsvp.name} (${rsvp.activeRsvp.seats} ${rsvp.activeRsvp.seats === 1 ? "guest" : "guests"}) — See you in Maho!`
                            : isSi
                              ? `${rsvp.activeRsvp.name} — ඔබේ ආශිර්වාදයට ස්තුතියි!`
                              : `${rsvp.activeRsvp.name} — Thank you for your warm blessings!`}
                        </p>

                        <div className="flex flex-col gap-2 pt-1">
                          <a
                            href={rsvp.buildWhatsappConfirmUrl(rsvp.activeRsvp)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E7E48] text-white text-xs sm:text-sm font-semibold hover:bg-[#176438] shadow-sm transition"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>
                              {isSi ? "WhatsApp මගින් දැනුම් දෙන්න" : "Send Confirmation on WhatsApp"}
                            </span>
                          </a>
                          <button
                            type="button"
                            onClick={() => rsvp.setIsEditing(true)}
                            className="text-[11px] text-ink-soft underline underline-offset-4 hover:text-charcoal-ink cursor-pointer"
                          >
                            {isSi ? "විස්තර වෙනස් කරන්න" : "Edit response"}
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleSubmitRsvp} className="space-y-3">
                        <p className="text-center text-xs font-semibold text-gold-deep">
                          {isSi ? "ඔබේ පැමිණීම දැනුම් දෙන්න (RSVP)" : "Kindly Confirm Attendance"}
                        </p>

                        <input
                          type="text"
                          required
                          value={rsvp.name}
                          onChange={(e) => rsvp.setName(e.target.value)}
                          placeholder={isSi ? "ඔබේ නම / පවුලේ නම" : "Your Name / Family Name"}
                          className="w-full rounded-lg border border-antique-gold/40 bg-white/80 px-3.5 py-2 text-xs sm:text-sm text-charcoal-ink focus:outline-none focus:ring-2 focus:ring-antique-gold"
                        />

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => rsvp.setAttending("yes")}
                            className={`py-2 px-2.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                              rsvp.attending === "yes"
                                ? "border-gold-deep bg-antique-gold/20 text-charcoal-ink"
                                : "border-antique-gold/30 bg-white/55 text-ink-soft"
                            }`}
                          >
                            {isSi ? "✓ සතුටින් එමි" : "✓ Joyfully Attending"}
                          </button>
                          <button
                            type="button"
                            onClick={() => rsvp.setAttending("afar")}
                            className={`py-2 px-2.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                              rsvp.attending === "afar"
                                ? "border-gold-deep bg-antique-gold/20 text-charcoal-ink"
                                : "border-antique-gold/30 bg-white/55 text-ink-soft"
                            }`}
                          >
                            {isSi ? "දුර සිට සුබ පතමි" : "Sending Blessings"}
                          </button>
                        </div>

                        {rsvp.attending === "yes" && (
                          <div className="flex items-center justify-between gap-2 bg-white/55 rounded-lg border border-antique-gold/25 px-3 py-1.5">
                            <span className="text-[11px] font-medium text-ink-soft">
                              {isSi ? "පැමිණෙන ගණන:" : "Guests:"}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {Array.from(
                                { length: rsvp.maxSelectableSeats },
                                (_, i) => i + 1
                              ).map((num) => (
                                <button
                                  key={num}
                                  type="button"
                                  onClick={() => rsvp.setSeats(num)}
                                  className={`w-7 h-7 rounded-full text-xs font-bold transition cursor-pointer ${
                                    rsvp.seats === num
                                      ? "bg-charcoal-ink text-pearl-ivory shadow-xs"
                                      : "bg-pearl-warm text-ink-soft hover:bg-antique-gold/25"
                                  }`}
                                >
                                  {num}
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
                            isSi
                              ? "කෙටි සුබ පැතුමක් (අවශ්‍ය නම්)"
                              : "Short blessing for the couple (optional)"
                          }
                          className="w-full rounded-lg border border-antique-gold/35 bg-white/75 px-3.5 py-2 text-xs sm:text-sm text-charcoal-ink focus:outline-none focus:ring-2 focus:ring-antique-gold"
                        />

                        <button
                          type="submit"
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-charcoal-ink text-pearl-ivory text-xs sm:text-sm font-semibold hover:bg-black transition shadow-sm cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5 text-gold-bright" />
                          <span>{isSi ? "පැමිණීම තහවුරු කරන්න" : "Confirm Attendance"}</span>
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Contact Quick Strip on Back */}
                  <div className="relative z-20 mt-4 pt-2.5 border-t border-dotted border-antique-gold/35 flex items-center justify-center gap-4 text-[11px] text-ink-soft">
                    {WEDDING_CARD.eventMeta.contacts.map((c) => (
                      <a
                        key={c.tel}
                        href={`tel:${c.tel}`}
                        className="inline-flex items-center gap-1 hover:text-charcoal-ink"
                      >
                        <Phone className="w-3 h-3 text-antique-gold" />
                        <span>{c.label}</span>
                      </a>
                    ))}
                  </div>
                </motion.article>
              </motion.div>
            </div>

            {/* Slim 3-Pill Keepsake Action Dock Directly Underneath the Card */}
            <div className="w-full mt-4 grid grid-cols-3 gap-2">
              <a
                href={WEDDING_CARD.eventMeta.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-pearl-ivory/90 border border-antique-gold/40 text-charcoal-ink text-[11px] sm:text-xs font-semibold hover:bg-white shadow-xs transition"
              >
                <MapPin className="w-3.5 h-3.5 text-gold-deep shrink-0" />
                <span>{isSi ? "සිතියම" : "Map"}</span>
              </a>

              <a
                href={buildGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-pearl-ivory/90 border border-antique-gold/40 text-charcoal-ink text-[11px] sm:text-xs font-semibold hover:bg-white shadow-xs transition"
              >
                <CalendarPlus className="w-3.5 h-3.5 text-gold-deep shrink-0" />
                <span>{isSi ? "දින සුරකින්න" : "Save Date"}</span>
              </a>

              <button
                type="button"
                onClick={() => setIsFlipped((prev) => !prev)}
                className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-charcoal-ink text-pearl-ivory text-[11px] sm:text-xs font-semibold hover:bg-black shadow-sm transition cursor-pointer"
              >
                <RotateCw
                  className={`w-3.5 h-3.5 text-gold-bright shrink-0 transition-transform duration-500 ${
                    isFlipped ? "rotate-180" : ""
                  }`}
                />
                <span>
                  {isFlipped
                    ? isSi
                      ? "ඉදිරිපස"
                      : "Front"
                    : isSi
                      ? "RSVP · හරවන්න"
                      : "Flip · RSVP"}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
