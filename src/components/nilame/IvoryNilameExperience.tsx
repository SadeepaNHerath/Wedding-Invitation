"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarPlus,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
} from "lucide-react";
import {
  buildNilameWhatsappUrl,
  getNilameCalendarUrl,
  NILAME_WEDDING,
  type NilameLocale,
} from "@/data/nilameWedding";
import { EnvelopeGate } from "./EnvelopeGate";
import { CoupleWreath, GoldMandala, TwinSwansEmblem } from "./GoldMandala";
import { FallingPetals } from "./FallingPetals";
import { ScratchHeart } from "./ScratchHeart";
import { PoruwaFinale } from "./PoruwaFinale";
import {
  FloatingNilameAudio,
  type NilameAudioHandle,
} from "./FloatingNilameAudio";

interface CountdownParts {
  days: string;
  hours: string;
  mins: string;
  secs: string;
}

function computeCountdown(targetIso: string): CountdownParts {
  const target = new Date(targetIso).getTime();
  const diff = Math.max(0, target - Date.now());
  const d = Math.floor(diff / 86_400_000);
  const h = Math.floor((diff % 86_400_000) / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1_000);
  return {
    days: String(d).padStart(2, "0"),
    hours: String(h).padStart(2, "0"),
    mins: String(m).padStart(2, "0"),
    secs: String(s).padStart(2, "0"),
  };
}

export function IvoryNilameExperience() {
  const searchParams = useSearchParams();
  const audioRef = useRef<NilameAudioHandle | null>(null);

  const initialLocale: NilameLocale =
    searchParams.get("lang") === "en" ? "en" : "si";
  const [locale, setLocale] = useState<NilameLocale>(initialLocale);
  const [gateVisible, setGateVisible] = useState(true);
  const [cardEntered, setCardEntered] = useState(false);

  const rawGuestParam = searchParams.get("to")?.trim();
  const guestName = rawGuestParam || NILAME_WEDDING.defaultGuest[locale];

  const [countdown, setCountdown] = useState<CountdownParts>({
    days: "00",
    hours: "00",
    mins: "00",
    secs: "00",
  });

  useEffect(() => {
    const update = () => setCountdown(computeCountdown(NILAME_WEDDING.targetIso));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Lock both html & body scroll while Envelope Gate is visible
  useEffect(() => {
    if (gateVisible) {
      const prevBody = document.body.style.overflow;
      const prevHtml = document.documentElement.style.overflow;
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevBody;
        document.documentElement.style.overflow = prevHtml;
      };
    }
    return undefined;
  }, [gateVisible]);

  // RSVP state
  const [rsvpName, setRsvpName] = useState(rawGuestParam || "");
  const [attending, setAttending] = useState(true);
  const [guestCount, setGuestCount] = useState(2);
  const [blessing, setBlessing] = useState("");
  const [rsvpSent, setRsvpSent] = useState(false);

  const calendarUrl = useMemo(() => getNilameCalendarUrl(), []);
  const isSi = locale === "si";
  const ui = NILAME_WEDDING.ui;

  const handleUnlockAudio = useCallback(() => {
    audioRef.current?.start();
  }, []);

  const handleFinishOpen = useCallback(() => {
    setGateVisible(false);
    setCardEntered(true);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCardEntered(false);
    setGateVisible(true);
  }, []);

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildNilameWhatsappUrl({
      name: rsvpName || guestName,
      attending,
      guests: guestCount,
      note: blessing,
      locale,
    });
    setRsvpSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen w-full bg-[#CFC0A0] flex justify-center">
      {/* Subtle drifting ivory & gold jasmine petals */}
      <FallingPetals />

      {/* Envelope Opening Gate */}
      <AnimatePresence>
        {gateVisible ? (
          <EnvelopeGate
            key="nilame-gate"
            guestName={guestName}
            locale={locale}
            onUnlockAudio={handleUnlockAudio}
            onFinishOpen={handleFinishOpen}
          />
        ) : null}
      </AnimatePresence>

      {/* Centered Portrait Warm Antique-Gold Lotus Parchment Stage */}
      <main
        className={`relative flex min-h-screen w-full max-w-[460px] flex-col bg-[#E8DCC0] text-[#2F2417] shadow-[0_0_90px_rgba(62,46,16,0.34)] ${
          isSi ? "nl-lang-si" : ""
        }`}
      >
        {/* ---------------------------------------------------------
            1. PHYSICAL CARD HERO (matches uploaded card + image 3 gold vibe!)
               Two rotating antique-gold Mandalas in top-left & bottom-right
            --------------------------------------------------------- */}
        <section
          id="card-hero"
          className="relative min-h-[100dvh] w-full overflow-hidden nl-linen-card px-6 pb-20 pt-10 flex flex-col justify-between shadow-[inset_0_0_0_6px_rgba(182,142,59,0.28),inset_0_0_0_8px_rgba(246,239,224,0.85),inset_0_0_0_9px_rgba(166,130,50,0.48)]"
        >
          {/* Top-Left Rotating Antique-Gold Mandala */}
          <div className="pointer-events-none absolute -left-[92px] -top-[92px] h-[235px] w-[235px] opacity-90">
            <GoldMandala className="h-full w-full" />
          </div>

          {/* Bottom-Right Rotating Antique-Gold Mandala (opposite direction) */}
          <div className="pointer-events-none absolute -bottom-[104px] -right-[98px] h-[250px] w-[250px] opacity-90">
            <GoldMandala className="h-full w-full" reverse />
          </div>

          {/* Main Card Content */}
          <motion.div
            className="relative z-10 flex flex-1 flex-col items-center justify-center text-center"
            initial={{ opacity: 0, y: 16 }}
            animate={cardEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Top-center filigree wreath & Kandyan couple medallion */}
            <CoupleWreath
              src="/images/kandyan-couple-medallion.webp"
              alt="Kandyan Nilame and Osariya couple portrait"
            />

            {/* Two-column parents & couple names (exact layout of physical card) */}
            <div className="mt-7 grid w-full grid-cols-2 gap-3 text-center">
              {/* Left: Bride & parents */}
              <div className="flex flex-col items-center">
                <p
                  className={`text-[#5E5245] leading-snug ${
                    isSi ? "font-si-body text-[11px]" : "font-cormorant text-[13px]"
                  }`}
                >
                  {NILAME_WEDDING.bride.parentsTop[locale]}
                  <br />
                  {NILAME_WEDDING.bride.parentsBottom[locale]}
                </p>
                <p
                  className={`mt-1 text-[#8D7A5E] ${
                    isSi ? "font-si-body text-[10.5px]" : "font-cormorant text-[12px] italic"
                  }`}
                >
                  {NILAME_WEDDING.bride.relation[locale]}
                </p>
                <h1
                  className={`mt-1.5 text-[#8F6A1D] leading-tight ${
                    isSi
                      ? "font-si-display text-[26px] font-bold"
                      : "font-script text-[38px]"
                  }`}
                >
                  {NILAME_WEDDING.bride.firstName[locale]}
                </h1>
              </div>

              {/* Right: Groom & parents */}
              <div className="flex flex-col items-center">
                <p
                  className={`text-[#5E5245] leading-snug ${
                    isSi ? "font-si-body text-[11px]" : "font-cormorant text-[13px]"
                  }`}
                >
                  {NILAME_WEDDING.groom.parentsTop[locale]}
                  <br />
                  {NILAME_WEDDING.groom.parentsBottom[locale]}
                </p>
                <p
                  className={`mt-1 text-[#8D7A5E] ${
                    isSi ? "font-si-body text-[10.5px]" : "font-cormorant text-[12px] italic"
                  }`}
                >
                  {NILAME_WEDDING.groom.relation[locale]}
                </p>
                <h2
                  className={`mt-1.5 text-[#8F6A1D] leading-tight ${
                    isSi
                      ? "font-si-display text-[26px] font-bold"
                      : "font-script text-[38px]"
                  }`}
                >
                  {NILAME_WEDDING.groom.firstName[locale]}
                </h2>
              </div>
            </div>

            {/* Joining line & sacred Kandyan blessing copy */}
            <p
              className={`mt-3 text-[#8E7A5D] ${
                isSi ? "font-si-body text-[12px]" : "font-cormorant text-[14px] italic"
              }`}
            >
              {ui.with[locale]}
            </p>
            <p
              className={`mx-auto mt-1.5 max-w-[320px] text-[#4E4337] ${
                isSi
                  ? "font-si-body text-[12.5px] leading-[1.65]"
                  : "font-cormorant text-[15.5px] leading-[1.45]"
              }`}
            >
              {ui.cardInvite[locale]}
            </p>

            {/* Date & Venue */}
            <p
              className={`mt-4 text-[#61202C] ${
                isSi
                  ? "font-si-display text-[17px] font-bold"
                  : "font-cormorant text-[20px] font-semibold tracking-[0.02em]"
              }`}
            >
              {NILAME_WEDDING.dateHeadline[locale]}
            </p>
            {/* Venue */}
            <p
              className={`mt-1 text-[#5E4A2C] ${
                isSi ? "font-si-body text-[13px]" : "font-mont text-[10px] tracking-[0.18em] uppercase"
              }`}
            >
              {NILAME_WEDDING.venue.area[locale]}
            </p>
            <p
              className={`mt-0.5 text-[#2F2417] ${
                isSi
                  ? "font-si-display text-[17px] font-semibold"
                  : "font-cormorant text-[18px] font-medium"
              }`}
            >
              {NILAME_WEDDING.venue.name[locale]}
            </p>
            <p
              className={`mt-1 text-[#4A3B28] ${
                isSi ? "font-si-body text-[13px]" : "font-cormorant text-[14.5px] italic"
              }`}
            >
              {ui.cardReceptionLine[locale]}
            </p>

            {/* Personalized Guest Name on Dotted Signature Line (exact physical card detail!) */}
            <div className="mt-5 w-full max-w-[260px]">
              <p
                className={`pb-0.5 text-[#3C332B] ${
                  isSi
                    ? "font-si-display text-[19px] font-semibold"
                    : "font-cormorant text-[22px] italic"
                }`}
              >
                {guestName}
              </p>
              <div className="h-0 w-full border-b border-dotted border-[#6B5D4D]/75" />
            </div>

            <p
              className={`mt-3 text-[#4E4337] ${
                isSi ? "font-si-body text-[13px]" : "font-cormorant text-[15px] italic"
              }`}
            >
              {ui.warmInviteEnd[locale]}
            </p>
            <p
              className={`mt-1 font-medium text-[#61202C] ${
                isSi ? "font-si-body text-[12px]" : "font-mont text-[10px] tracking-[0.14em] uppercase"
              }`}
            >
              {NILAME_WEDDING.nekathNote[locale]}
            </p>

            {/* Real Hansa Puttuwa Twin Swans Emblem (center bottom) */}
            <div className="mt-5">
              <TwinSwansEmblem className="h-[68px] w-[116px]" />
            </div>
          </motion.div>

          {/* Subtle Phone Numbers at Bottom-Left (exact physical card detail!) */}
          <div className="relative z-10 flex flex-col items-start gap-0.5 pt-2 text-[#5E5245]">
            <a
              href={NILAME_WEDDING.bride.phoneHref}
              className="font-cormorant text-[13.5px] tracking-[0.06em] hover:text-[#61202C]"
            >
              {NILAME_WEDDING.bride.phoneDisplay}
            </a>
            <a
              href={NILAME_WEDDING.groom.phoneHref}
              className="font-cormorant text-[13.5px] tracking-[0.06em] hover:text-[#61202C]"
            >
              {NILAME_WEDDING.groom.phoneDisplay}
            </a>
          </div>
        </section>

        {/* ---------------------------------------------------------
            2. SCRATCH-TO-REVEAL GOLDEN HEART & COUNTDOWN
            --------------------------------------------------------- */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative px-6 py-14 text-center bg-[#DFD1B0] border-y border-[#C7B07B]"
        >
          <ScratchHeart locale={locale} />

          <div className="mx-auto mt-10 h-px w-20 bg-[#C7B38B]" />

          <p
            className={`mt-7 text-[#8A765C] ${
              isSi ? "font-si-body text-[12px]" : "font-mont text-[9.5px] tracking-[0.26em] uppercase"
            }`}
          >
            {ui.countingDays[locale]}
          </p>

          <div className="mt-5 grid grid-cols-4 gap-2.5">
            {[
              { val: countdown.days, label: ui.days[locale] },
              { val: countdown.hours, label: ui.hours[locale] },
              { val: countdown.mins, label: ui.mins[locale] },
              { val: countdown.secs, label: ui.secs[locale] },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center rounded-[4px] border border-[#D8CBB4] bg-[#FBF8F1] py-3.5 shadow-[0_6px_16px_rgba(70,60,46,0.06)]"
              >
                <span className="font-cormorant text-[26px] font-semibold leading-none text-[#463E36] tabular-nums">
                  {item.val}
                </span>
                <span
                  className={`mt-1.5 text-[#8A765C] ${
                    isSi ? "font-si-body text-[10px]" : "font-mont text-[8.5px] tracking-[0.16em] uppercase"
                  }`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ---------------------------------------------------------
            3. OUR STORY — Serene Minimal Ivory Timeline
            --------------------------------------------------------- */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="px-7 py-14 text-center nl-linen-card"
        >
          <p
            className={`text-[#8A765C] ${
              isSi ? "font-si-body text-[12px]" : "font-mont text-[9.5px] tracking-[0.26em] uppercase"
            }`}
          >
            {ui.howItBegan[locale]}
          </p>
          <h2
            className={`mt-1 text-[#463E36] ${
              isSi ? "font-si-display text-[30px] font-bold" : "font-script text-[44px] leading-tight"
            }`}
          >
            {ui.ourStory[locale]}
          </h2>

          <div className="relative mt-8 flex flex-col gap-6 text-left">
            <span
              className="pointer-events-none absolute left-[11px] top-3 bottom-3 w-px bg-[#CBB896]"
              aria-hidden="true"
            />
            {NILAME_WEDDING.story.map((item) => (
              <div key={item.year} className="relative flex items-start gap-5 pl-8">
                <span
                  className="absolute left-[7px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#A98A4A] bg-[#FBF8F1]"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-mont text-[10px] tracking-[0.22em] text-[#A98A4A]">
                    {item.year}
                  </span>
                  <h3
                    className={`mt-0.5 text-[#463E36] ${
                      isSi ? "font-si-display text-[18px] font-semibold" : "font-cormorant text-[20px] font-semibold"
                    }`}
                  >
                    {item.title[locale]}
                  </h3>
                  <p
                    className={`mt-0.5 text-[#6D5E4C] ${
                      isSi ? "font-si-body text-[13px] leading-[1.6]" : "font-cormorant text-[15.5px] leading-[1.45]"
                    }`}
                  >
                    {item.caption[locale]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ---------------------------------------------------------
            4. THE CELEBRATION — Poruwa & Nekath + Google Calendar
            --------------------------------------------------------- */}
        <motion.section
          id="celebration"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="px-6 py-14 text-center bg-[#DFD1B0] border-y border-[#C7B07B]"
        >
          <p
            className={`text-[#8A765C] ${
              isSi ? "font-si-body text-[12px]" : "font-mont text-[9.5px] tracking-[0.26em] uppercase"
            }`}
          >
            {NILAME_WEDDING.dateShort[locale]}
          </p>
          <h2
            className={`mt-1 text-[#463E36] ${
              isSi ? "font-si-display text-[28px] font-bold" : "font-script text-[42px] leading-tight"
            }`}
          >
            {ui.theCelebration[locale]}
          </h2>

          <div className="mt-7 flex flex-col gap-5">
            {NILAME_WEDDING.events.map((ev) => (
              <div
                key={ev.id}
                className="rounded-[4px] border border-[#D8CBB4] bg-[#FBF8F1] px-5 py-4 shadow-[0_6px_16px_rgba(70,60,46,0.06)]"
              >
                <span
                  className={`inline-block rounded-full border border-[#C7B38B]/60 bg-[#F3EBD9] px-3.5 py-0.5 text-[#61202C] ${
                    isSi ? "font-si-display text-[12.5px] font-semibold" : "font-mont text-[10px] tracking-[0.18em] uppercase"
                  }`}
                >
                  {ev.time[locale]}
                </span>
                <h3
                  className={`mt-2 text-[#463E36] ${
                    isSi ? "font-si-display text-[18px] font-semibold" : "font-cormorant text-[21px] font-semibold"
                  }`}
                >
                  {ev.title[locale]}
                </h3>
                <p
                  className={`text-[#7D6C56] ${
                    isSi ? "font-si-body text-[13px]" : "font-cormorant text-[15.5px]"
                  }`}
                >
                  {ev.location[locale]}
                </p>
                <p
                  className={`mt-0.5 text-[#8A765C] ${
                    isSi ? "font-si-body text-[12px]" : "font-cormorant text-[14.5px] italic"
                  }`}
                >
                  {ev.note[locale]}
                </p>
              </div>
            ))}
          </div>

          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-7 inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#4E4335] px-6 py-3 text-[#FBF7EE] shadow-[0_8px_20px_rgba(70,58,42,0.22)] transition hover:bg-[#61202C] ${
              isSi ? "font-si-body text-[13px]" : "font-mont text-[10px] tracking-[0.2em] uppercase"
            }`}
          >
            <CalendarPlus className="h-4 w-4 text-[#DFC487]" />
            {ui.saveCalendar[locale]}
          </a>
        </motion.section>

        {/* ---------------------------------------------------------
            5. VENUE — Hotel Yapahuwa Paradise + Google Maps
            --------------------------------------------------------- */}
        <motion.section
          id="venue"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="px-6 py-14 text-center nl-linen-card"
        >
          <h2
            className={`text-[#463E36] ${
              isSi ? "font-si-display text-[28px] font-bold" : "font-script text-[42px] leading-tight"
            }`}
          >
            {ui.theVenue[locale]}
          </h2>
          <p
            className={`mt-2 text-[#463E36] font-semibold ${
              isSi ? "font-si-display text-[18px]" : "font-cormorant text-[21px]"
            }`}
          >
            {NILAME_WEDDING.venue.name[locale]}
          </p>
          <p
            className={`mx-auto mt-1 max-w-[270px] text-[#6D5E4C] ${
              isSi ? "font-si-body text-[13px]" : "font-cormorant text-[15.5px]"
            }`}
          >
            {NILAME_WEDDING.venue.address[locale]}
          </p>

          <div className="relative mt-5 overflow-hidden rounded-[4px] border border-[#BDA36E] bg-[#DDD0B2] p-1">
            <iframe
              title={NILAME_WEDDING.venue.name.en}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(NILAME_WEDDING.venue.embedQuery)}&z=14&output=embed`}
              className="h-44 w-full border-0 grayscale-[.28] sepia-[.18]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <a
            href={NILAME_WEDDING.venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-5 inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#BFA87E] bg-[#FAF6EE] px-6 py-2.5 text-[#4E4335] transition hover:bg-[#EFE5D1] ${
              isSi ? "font-si-body text-[13px]" : "font-mont text-[10px] tracking-[0.2em] uppercase"
            }`}
          >
            <MapPin className="h-4 w-4 text-[#A98A4A]" />
            {ui.openMaps[locale]}
          </a>
        </motion.section>

        {/* ---------------------------------------------------------
            6. RSVP — WhatsApp Pre-filled Reply
            --------------------------------------------------------- */}
        <motion.section
          id="rsvp"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="px-6 py-14 text-center bg-[#DFD1B0] border-y border-[#C7B07B]"
        >
          <p
            className={`text-[#8A765C] ${
              isSi ? "font-si-body text-[12px]" : "font-mont text-[9.5px] tracking-[0.26em] uppercase"
            }`}
          >
            {ui.kindlyReply[locale]}
          </p>
          <h2
            className={`mt-1 text-[#463E36] ${
              isSi ? "font-si-display text-[28px] font-bold" : "font-script text-[42px] leading-tight"
            }`}
          >
            {ui.rsvp[locale]}
          </h2>
          <p
            className={`mt-1 text-[#7D6C56] ${
              isSi ? "font-si-body text-[12.5px]" : "font-cormorant text-[15px] italic"
            }`}
          >
            {NILAME_WEDDING.rsvpDeadline[locale]}
          </p>

          <form onSubmit={handleRsvpSubmit} className="mt-6 flex flex-col gap-3.5 text-left">
            <div>
              <label
                htmlFor="nl-rsvp-name"
                className={`mb-1 block text-[#6E5F4E] ${
                  isSi ? "font-si-body text-[12px]" : "font-mont text-[9.5px] tracking-[0.18em] uppercase"
                }`}
              >
                {ui.fullName[locale]}
              </label>
              <input
                id="nl-rsvp-name"
                type="text"
                required
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder={guestName}
                className="w-full rounded-[2px] border border-[#CBB896] bg-[#FBF8F1] px-3.5 py-2.5 text-[15px] text-[#463E36] placeholder-[#9B8C78] focus:border-[#A98A4A] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setAttending(true)}
                className={`rounded-[2px] border px-3 py-2.5 transition ${
                  attending
                    ? "border-[#4E4335] bg-[#4E4335] text-[#FBF8F1]"
                    : "border-[#CBB896] bg-[#FBF8F1] text-[#5C5042]"
                } ${
                  isSi ? "font-si-body text-[12px]" : "font-mont text-[9.5px] tracking-[0.1em] uppercase"
                }`}
              >
                {ui.accepts[locale]}
              </button>
              <button
                type="button"
                onClick={() => setAttending(false)}
                className={`rounded-[2px] border px-3 py-2.5 transition ${
                  !attending
                    ? "border-[#61202C] bg-[#61202C] text-[#FBF8F1]"
                    : "border-[#CBB896] bg-[#FBF8F1] text-[#5C5042]"
                } ${
                  isSi ? "font-si-body text-[12px]" : "font-mont text-[9.5px] tracking-[0.1em] uppercase"
                }`}
              >
                {ui.declines[locale]}
              </button>
            </div>

            {attending ? (
              <div className="flex items-center justify-between border-y border-[#DED2BC] py-2.5">
                <span
                  className={`text-[#6E5F4E] ${
                    isSi ? "font-si-body text-[12.5px]" : "font-mont text-[10px] tracking-[0.16em] uppercase"
                  }`}
                >
                  {ui.guestsLabel[locale]}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                    aria-label="Decrease guests"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#BFA87E] text-[#4E4335]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-6 text-center font-cormorant text-[18px] font-semibold text-[#463E36] tabular-nums">
                    {guestCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuestCount((c) => Math.min(10, c + 1))}
                    aria-label="Increase guests"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#BFA87E] text-[#4E4335]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : null}

            <textarea
              rows={2}
              value={blessing}
              onChange={(e) => setBlessing(e.target.value)}
              placeholder={ui.blessingPlaceholder[locale]}
              className="w-full rounded-[2px] border border-[#CBB896] bg-[#FBF8F1] px-3.5 py-2.5 text-[14.5px] text-[#463E36] placeholder-[#9B8C78] focus:border-[#A98A4A] focus:outline-none"
            />

            <button
              type="submit"
              className={`mt-1 inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#4E4335] px-5 py-3 text-[#FBF8F1] shadow-[0_8px_20px_rgba(70,58,42,0.22)] transition hover:bg-[#61202C] ${
                isSi ? "font-si-body text-[13.5px]" : "font-mont text-[10.5px] tracking-[0.18em] uppercase"
              }`}
            >
              <MessageCircle className="h-4 w-4 text-[#DFC487]" />
              {ui.sendWhatsapp[locale]}
            </button>

            {rsvpSent ? (
              <p className="text-center font-cormorant text-[14.5px] italic text-[#61202C]">
                {ui.replySentHint[locale]}
              </p>
            ) : null}
          </form>
        </motion.section>

        {/* ---------------------------------------------------------
            7. SCROLL-DRIVEN PORUWA ASCENT & EMBRACE FINALE
            --------------------------------------------------------- */}
        <div className="nl-linen-card">
          <PoruwaFinale locale={locale} onReplay={handleReplay} />
        </div>
      </main>

      {/* Subtle Frosted Gold Bottom Quick-Nav Pill (inspired by image 3, no gallery!) */}
      {!gateVisible ? (
        <nav
          aria-label="Invitation sections"
          className="fixed bottom-4 left-4 z-40 flex items-center gap-1 rounded-full border border-[#C8A85C] bg-[#FAF4E4]/92 p-1 shadow-[0_8px_24px_rgba(92,70,28,0.18)] backdrop-blur-md"
        >
          <a
            href="#card-hero"
            aria-label="Home"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#C49A3E] to-[#987224] text-white shadow-sm"
          >
            <Home className="h-4 w-4" strokeWidth={1.8} />
          </a>
          <a
            href="#celebration"
            aria-label="Schedule"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#8F6A1D] transition hover:bg-[#EFE4C7]"
          >
            <CalendarPlus className="h-4 w-4" strokeWidth={1.8} />
          </a>
          <a
            href="#venue"
            aria-label="Venue"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#8F6A1D] transition hover:bg-[#EFE4C7]"
          >
            <MapPin className="h-4 w-4" strokeWidth={1.8} />
          </a>
          <a
            href="#rsvp"
            aria-label="RSVP"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#8F6A1D] transition hover:bg-[#EFE4C7]"
          >
            <Mail className="h-4 w-4" strokeWidth={1.8} />
          </a>
        </nav>
      ) : null}

      {/* Corner Audio (same Kula Gedarin track as perahera) + EN/Sinhala Toggle */}
      <FloatingNilameAudio
        ref={audioRef}
        audioUrl={NILAME_WEDDING.audioUrl}
        youtubeAudioId={NILAME_WEDDING.youtubeAudioId}
        locale={locale}
        onToggleLocale={() => setLocale((l) => (l === "en" ? "si" : "en"))}
        showControls={!gateVisible}
      />
    </div>
  );
}
