"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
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

interface CeylonBotanicalModeProps {
  guest: GuestInvitation;
  lang: Language;
}

type DeckCardId = "invite" | "garden" | "reply";

const DECK_ORDER: DeckCardId[] = ["invite", "garden", "reply"];

export function CeylonBotanicalMode({ guest, lang }: CeylonBotanicalModeProps) {
  const [topCard, setTopCard] = useState<DeckCardId>("invite");
  const isSi = lang === "si";
  const countdown = usePoruwaCountdown();
  const rsvp = useInvitationRsvp(guest, lang);

  // Order cards from back to front so the selected card always shuffles smoothly on top
  const stackFromBack = [
    ...DECK_ORDER.filter((id) => id !== topCard),
    topCard,
  ];

  const getStackStyle = (id: DeckCardId) => {
    const rankFromTop = stackFromBack.length - 1 - stackFromBack.indexOf(id);
    if (rankFromTop === 0) {
      return { y: 0, x: 0, rotate: 0, scale: 1, zIndex: 30, opacity: 1 };
    }
    if (rankFromTop === 1) {
      return { y: 18, x: 8, rotate: 1.8, scale: 0.975, zIndex: 20, opacity: 0.96 };
    }
    return { y: 34, x: -7, rotate: -1.6, scale: 0.95, zIndex: 10, opacity: 0.92 };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    rsvp.submitRsvp();
  };

  return (
    <div className="w-full max-w-[432px] flex flex-col items-center">
      {/* Clean Botanical Deck Selector Ribbon */}
      <div className="w-full mb-3.5 grid grid-cols-3 gap-1.5">
        {(
          [
            { id: "invite", en: "Invitation", si: "ඇරයුම" },
            { id: "garden", en: "Yapahuwa", si: "යාපහුව" },
            { id: "reply", en: "Reply Card", si: "පිළිතුරු පත" },
          ] as { id: DeckCardId; en: string; si: string }[]
        ).map((item) => {
          const active = topCard === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTopCard(item.id)}
              data-testid={`botanical-card-btn-${item.id}`}
              className={`py-2 px-2 text-xs transition border cursor-pointer ${
                active
                  ? "bg-[#2A3E30] text-[#F5EFE3] border-[#2A3E30] font-semibold shadow-xs"
                  : "bg-[#F2ECE0]/85 text-[#3B4C40] border-[#2A3E30]/18 hover:bg-[#F2ECE0]"
              }`}
            >
              <span className={isSi ? "font-si-body" : "font-fraunces"}>
                {isSi ? item.si : item.en}
              </span>
            </button>
          );
        })}
      </div>

      {/* Pinned 3-Card Deckled Handmade Paper Stack */}
      <div className="relative w-full pb-12">
        {/* Metallic Brass Paperclip Pinning the Top-Left Corner */}
        <svg
          viewBox="0 0 46 86"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 left-6 w-8 h-16 z-40 drop-shadow-[0_6px_8px_rgba(38,29,16,0.28)]"
        >
          <path
            d="M14 58 V18 C14 9 20 4 26 4 C32 4 38 9 38 18 V64 C38 74 30 81 21 81 C12 81 5 74 5 64 V24"
            stroke="#9B7532"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M14 58 V18 C14 9 20 4 26 4 C32 4 38 9 38 18 V64 C38 74 30 81 21 81 C12 81 5 74 5 64 V24"
            stroke="#DFBD74"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative grid">
          {/* CARD 1: HERBARIUM INVITATION */}
          <motion.article
            animate={getStackStyle("invite")}
            transition={{ type: "spring", stiffness: 250, damping: 24 }}
            onClick={() => topCard !== "invite" && setTopCard("invite")}
            style={{
              clipPath:
                "polygon(0% 0.6%, 14% 0%, 31% 0.7%, 52% 0.1%, 74% 0.6%, 91% 0%, 100% 0.5%, 99.6% 24%, 100% 51%, 99.5% 79%, 100% 99.4%, 82% 100%, 60% 99.5%, 38% 100%, 16% 99.4%, 0% 99.8%, 0.4% 72%, 0% 42%, 0.5% 18%)",
            }}
            className={`col-start-1 row-start-1 handmade-oatmeal px-5 pt-6 pb-7 sm:px-7 text-[#2A3E30] ${
              topCard === "invite" ? "cursor-default" : "cursor-pointer"
            }`}
          >
            {/* Bespoke Watercolor Araliya & Lotus Botanical Plate */}
            <div className="relative w-full aspect-[16/8.2] mx-auto -mt-1">
              <Image
                src="/images/ceylon-botanical-plate.webp"
                alt="Botanical watercolor illustration of Sri Lankan white Araliya frangipani, lotus bud, and maidenhair fern"
                fill
                priority
                sizes="400px"
                className="object-contain mix-blend-multiply"
              />
            </div>

            <div className="mt-2 text-center">
              <p
                className={`text-xs text-[#4C5E50] leading-relaxed max-w-[300px] mx-auto ${
                  isSi ? "font-si-body" : "font-en-serif text-[14.5px]"
                }`}
              >
                {isSi
                  ? "සරත් සහ මල්කාන්ති බණ්ඩාර · ගාමිණී සහ ශාන්ති විජේසිංහ මහත්ම මහත්මියන්ගේ ආශිර්වාදයෙන්"
                  : "Mr. & Mrs. Sarath Bandara and Mr. & Mrs. Gamini Wijesinghe joyfully invite"}
              </p>

              {/* Guest Dedication */}
              <p
                className={`mt-2 text-[#A96963] ${
                  isSi ? "font-si-name text-lg font-bold" : "font-en-serif italic text-xl"
                }`}
              >
                {rsvp.recipientDisplayName}
              </p>

              {/* Couple Names in Expressive Fraunces Soft Serif */}
              <h1
                className={`mt-3 text-[#2A3E30] leading-[1.06] ${
                  isSi
                    ? "font-si-name text-[32px] sm:text-[36px] font-bold"
                    : "font-fraunces text-[34px] sm:text-[38px] font-normal tracking-tight"
                }`}
              >
                {isSi
                  ? `${WEDDING_CARD.couple.brideSi} සහ ${WEDDING_CARD.couple.groomSi}`
                  : `${WEDDING_CARD.couple.brideEn} & ${WEDDING_CARD.couple.groomEn}`}
              </h1>

              {/* Hand-Ruled Botanical Divider */}
              <div className="my-4 flex items-center justify-center gap-3 text-[#C29038]">
                <span className="h-px w-12 bg-[#2A3E30]/18" />
                <span className="font-en-serif italic text-xs text-[#6B5A38]">
                  14 · 08 · 2027
                </span>
                <span className="h-px w-12 bg-[#2A3E30]/18" />
              </div>

              <div className="space-y-1">
                <p
                  className={`font-semibold text-[#2A3E30] ${
                    isSi ? "font-si-name text-base" : "font-fraunces text-lg font-medium"
                  }`}
                >
                  {isSi ? WEDDING_CARD.ceremony.dateSi : WEDDING_CARD.ceremony.dateEn}
                </p>
                <p
                  className={`text-[#3F5345] ${
                    isSi ? "font-si-body text-xs" : "font-en-serif text-[16px]"
                  }`}
                >
                  {isSi
                    ? "යාපහුව පැරඩයිස් හෝටලය, මහව"
                    : "Hotel Yapahuwa Paradise, Maho"}
                </p>
                <p
                  className={`text-xs text-[#8C6423] font-medium pt-0.5 ${
                    isSi ? "font-si-body" : "font-en-serif text-[14.5px]"
                  }`}
                >
                  {isSi
                    ? "පෝරුවේ චාරිත්‍ර පෙ.ව. 09.42 ට · දිවා ප්‍රිය සම්භාෂණය"
                    : "Poruwa Ceremony at 9:42 AM · Daytime Garden Reception"}
                </p>
              </div>

              {/* Subtle Shuffle Cue */}
              <div className="mt-5 pt-3 border-t border-[#2A3E30]/12 flex items-center justify-between text-[11px] text-[#56695B]">
                <button
                  type="button"
                  onClick={() => setTopCard("garden")}
                  className="underline underline-offset-4 hover:text-[#2A3E30] cursor-pointer"
                >
                  {isSi ? "යාපහුව මාර්ග විස්තර" : "View Yapahuwa directions"}
                </button>
                <button
                  type="button"
                  onClick={() => setTopCard("reply")}
                  className="font-semibold text-[#2A3E30] underline underline-offset-4 cursor-pointer"
                >
                  {isSi ? "පිළිතුරු පත" : "Open reply card"}
                </button>
              </div>
            </div>
          </motion.article>

          {/* CARD 2: YAPAHUWA GARDEN & DIRECTIONS */}
          <motion.article
            animate={getStackStyle("garden")}
            transition={{ type: "spring", stiffness: 250, damping: 24 }}
            onClick={() => topCard !== "garden" && setTopCard("garden")}
            style={{
              clipPath:
                "polygon(0% 0.5%, 18% 0.1%, 41% 0.7%, 67% 0%, 89% 0.6%, 100% 0.2%, 99.5% 28%, 100% 60%, 99.6% 99.5%, 78% 100%, 49% 99.4%, 22% 100%, 0.3% 99.5%, 0% 66%, 0.5% 32%)",
            }}
            className={`col-start-1 row-start-1 handmade-oatmeal px-6 pt-8 pb-7 sm:px-7 text-[#2A3E30] flex flex-col justify-between ${
              topCard === "garden" ? "cursor-default" : "cursor-pointer"
            }`}
          >
            <div className="text-center space-y-4">
              {/* Botanical Field Note Compass */}
              <div className="mx-auto w-14 h-14 rounded-full border border-[#2A3E30]/20 flex items-center justify-center text-[#8C6423]">
                <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
                  <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 2" />
                  <path d="M20 5 L22.5 17.5 L35 20 L22.5 22.5 L20 35 L17.5 22.5 L5 20 L17.5 17.5 Z" stroke="#2A3E30" strokeWidth="1" fill="#C29038" fillOpacity="0.22" />
                </svg>
              </div>

              <div>
                <h2
                  className={`text-[#2A3E30] ${
                    isSi ? "font-si-name text-2xl font-bold" : "font-fraunces text-2xl font-normal"
                  }`}
                >
                  {isSi
                    ? WEDDING_CARD.ceremony.hotelSi
                    : WEDDING_CARD.eventMeta.venueNameEn}
                </h2>
                <p className="text-xs text-[#4C5E50] mt-1">
                  {isSi
                    ? WEDDING_CARD.eventMeta.addressSi
                    : WEDDING_CARD.eventMeta.addressEn}
                </p>
                <p className="text-[11px] text-[#8C6423] mt-1 font-en-serif italic">
                  7.8288° N, 80.3110° E · Wayamba Province
                </p>
              </div>

              {/* Pressed Botanical Countdown */}
              <div className="grid grid-cols-4 gap-2 py-3 border-y border-[#2A3E30]/14">
                {[
                  { v: countdown.days, l: isSi ? "දින" : "Days" },
                  { v: countdown.hours, l: isSi ? "පැය" : "Hrs" },
                  { v: countdown.minutes, l: isSi ? "මිනි" : "Min" },
                  { v: countdown.seconds, l: isSi ? "තත්" : "Sec" },
                ].map((u) => (
                  <div key={u.l}>
                    <div
                      suppressHydrationWarning
                      className="font-fraunces text-2xl text-[#2A3E30] tabular-nums leading-none"
                    >
                      {String(u.v).padStart(2, "0")}
                    </div>
                    <div className="text-[10px] text-[#56695B] mt-1">{u.l}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <a
                  href={WEDDING_CARD.eventMeta.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#2A3E30] text-[#F5EFE3] text-xs font-medium hover:bg-[#1E2E23] transition"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#DFBD74]" />
                  <span>{isSi ? "Google සිතියම" : "Open Google Maps"}</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
                <a
                  href={buildGoogleCalendarUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border border-[#2A3E30]/35 text-[#2A3E30] text-xs font-medium hover:bg-[#2A3E30]/6 transition"
                >
                  <CalendarPlus className="w-3.5 h-3.5 text-[#8C6423]" />
                  <span>{isSi ? "Calendar එක් කරන්න" : "Google Calendar"}</span>
                </a>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-[#2A3E30]/12 flex items-center justify-between text-xs text-[#4C5E50]">
              <div className="flex items-center gap-3">
                {WEDDING_CARD.eventMeta.contacts.map((c) => (
                  <a
                    key={c.tel}
                    href={`tel:${c.tel}`}
                    className="inline-flex items-center gap-1 hover:text-[#2A3E30]"
                  >
                    <Phone className="w-3 h-3 text-[#8C6423]" />
                    <span>{c.label}</span>
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setTopCard("reply")}
                className="font-semibold text-[#2A3E30] underline underline-offset-4 cursor-pointer"
              >
                {isSi ? "RSVP" : "Reply"}
              </button>
            </div>
          </motion.article>

          {/* CARD 3: HANDMADE REPLY CARD */}
          <motion.article
            animate={getStackStyle("reply")}
            transition={{ type: "spring", stiffness: 250, damping: 24 }}
            onClick={() => topCard !== "reply" && setTopCard("reply")}
            style={{
              clipPath:
                "polygon(0.2% 0.4%, 25% 0%, 54% 0.6%, 78% 0.1%, 100% 0.5%, 99.6% 35%, 100% 70%, 99.5% 99.6%, 70% 100%, 42% 99.5%, 15% 100%, 0% 99.4%, 0.4% 58%, 0% 24%)",
            }}
            className={`col-start-1 row-start-1 handmade-oatmeal px-6 pt-8 pb-7 sm:px-7 text-[#2A3E30] flex flex-col justify-between ${
              topCard === "reply" ? "cursor-default" : "cursor-pointer"
            }`}
          >
            <div>
              <div className="text-center border-b border-[#2A3E30]/14 pb-3.5">
                <h2
                  className={`text-[#2A3E30] ${
                    isSi ? "font-si-name text-2xl font-bold" : "font-fraunces text-2xl font-normal"
                  }`}
                >
                  {isSi ? "පිළිතුරු පත (RSVP)" : "Kindly Reply"}
                </h2>
                <p className="text-xs text-[#56695B] mt-1 font-en-serif italic">
                  {isSi
                    ? "කවින්දි සහ දිනෙත් — 2027 අගෝස්තු 14"
                    : "Kavindi & Dineth — 14 August 2027"}
                </p>
              </div>

              {rsvp.activeRsvp ? (
                <div className="py-8 text-center space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1 border border-[#2A3E30]/35 text-[#2A3E30] text-xs font-semibold">
                    <Check className="w-3.5 h-3.5 text-[#8C6423]" />
                    <span>{isSi ? "පැමිණීම සටහන් විය" : "Attendance Noted"}</span>
                  </div>
                  <p className="font-en-serif text-lg text-[#2A3E30]">
                    {rsvp.activeRsvp.attending === "yes"
                      ? isSi
                        ? `${rsvp.activeRsvp.name} (${rsvp.activeRsvp.seats} දෙනෙක්) — යාපහුවේදී හමුවෙමු`
                        : `${rsvp.activeRsvp.name} (${rsvp.activeRsvp.seats} ${rsvp.activeRsvp.seats === 1 ? "guest" : "guests"}) — we look forward to welcoming you.`
                      : isSi
                        ? `${rsvp.activeRsvp.name} — ඔබේ ආශිර්වාදයට ස්තුතියි`
                        : `${rsvp.activeRsvp.name} — thank you for your warm wishes.`}
                  </p>
                  <div className="space-y-2.5 pt-1">
                    <a
                      href={rsvp.buildWhatsappConfirmUrl(rsvp.activeRsvp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#1E7E48] text-white text-xs font-medium hover:bg-[#176438] transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>
                        {isSi ? "WhatsApp මගින් දැනුම් දෙන්න" : "Send Confirmation on WhatsApp"}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => rsvp.setIsEditing(true)}
                      className="text-xs text-[#56695B] underline underline-offset-4 cursor-pointer"
                    >
                      {isSi ? "විස්තර වෙනස් කරන්න" : "Change response"}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                  <div>
                    <label className="block text-[11px] text-[#56695B] mb-1">
                      {isSi ? "ඔබේ නම / පවුලේ නම" : "Your Name"}
                    </label>
                    <input
                      type="text"
                      required
                      value={rsvp.name}
                      onChange={(e) => rsvp.setName(e.target.value)}
                      placeholder={rsvp.recipientDisplayName}
                      className="w-full bg-white/50 border-b border-[#2A3E30]/35 px-2.5 py-2 text-sm text-[#2A3E30] focus:outline-none focus:border-[#2A3E30]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => rsvp.setAttending("yes")}
                      className={`py-2.5 px-2.5 border text-xs font-medium transition cursor-pointer ${
                        rsvp.attending === "yes"
                          ? "bg-[#2A3E30] text-[#F5EFE3] border-[#2A3E30]"
                          : "bg-white/40 border-[#2A3E30]/22 text-[#3F5345]"
                      }`}
                    >
                      {isSi ? "සතුටින් සහභාගී වෙමි" : "Joyfully Attending"}
                    </button>
                    <button
                      type="button"
                      onClick={() => rsvp.setAttending("afar")}
                      className={`py-2.5 px-2.5 border text-xs font-medium transition cursor-pointer ${
                        rsvp.attending === "afar"
                          ? "bg-[#2A3E30] text-[#F5EFE3] border-[#2A3E30]"
                          : "bg-white/40 border-[#2A3E30]/22 text-[#3F5345]"
                      }`}
                    >
                      {isSi ? "දුර සිට සුබ පතමි" : "Sending Blessings"}
                    </button>
                  </div>

                  {rsvp.attending === "yes" && (
                    <div className="flex items-center justify-between border-b border-[#2A3E30]/14 pb-2.5">
                      <span className="text-xs text-[#4C5E50]">
                        {isSi ? "පැමිණෙන ගණන" : "Number of seats"}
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
                            className={`w-7 h-7 text-xs border transition cursor-pointer ${
                              rsvp.seats === n
                                ? "bg-[#2A3E30] text-[#F5EFE3] border-[#2A3E30]"
                                : "bg-white/40 border-[#2A3E30]/22 text-[#3F5345]"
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
                      isSi ? "සුබ පැතුමක් (අවශ්‍ය නම්)" : "Write a blessing (optional)"
                    }
                    className="w-full bg-white/50 border-b border-[#2A3E30]/25 px-2.5 py-2 text-sm text-[#2A3E30] focus:outline-none focus:border-[#2A3E30]"
                  />

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#2A3E30] text-[#F5EFE3] text-xs font-medium hover:bg-[#1D2D22] transition cursor-pointer"
                  >
                    {isSi ? "පැමිණීම තහවුරු කරන්න" : "Confirm Attendance"}
                  </button>
                </form>
              )}
            </div>

            <div className="mt-5 pt-3 border-t border-[#2A3E30]/12 flex items-center justify-between text-[11px] text-[#56695B]">
              <button
                type="button"
                onClick={() => setTopCard("invite")}
                className="underline underline-offset-4 hover:text-[#2A3E30] cursor-pointer"
              >
                {isSi ? "ඇරයුම් පතට" : "Back to invitation"}
              </button>
              <span className="font-en-serif italic">Maho · 2027</span>
            </div>
          </motion.article>
        </div>
      </div>
    </div>
  );
}
