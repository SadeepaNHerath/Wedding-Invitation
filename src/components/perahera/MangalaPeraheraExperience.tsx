"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarPlus,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  RotateCcw,
} from "lucide-react";
import {
  buildWhatsappRsvpUrl,
  getGoogleCalendarUrl,
  PERAHERA_WEDDING,
  type PeraheraLocale,
} from "@/data/peraheraWedding";
import { LiyawelFrame, LotusCrest } from "./LiyawelFrame";
import { OpeningGate } from "./OpeningGate";
import { PeraheraParade } from "./PeraheraParade";
import { StoryCoinIcon, WoodMedallion } from "./WoodMedallion";
import { EventPlank } from "./EventPlank";
import { GalleryCarousel } from "./GalleryCarousel";
import {
  FloatingAudioToggle,
  type AudioControllerHandle,
} from "./FloatingAudioToggle";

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

export function MangalaPeraheraExperience() {
  const searchParams = useSearchParams();
  const audioRef = useRef<AudioControllerHandle | null>(null);

  const initialLocale: PeraheraLocale =
    searchParams.get("lang") === "si" ? "si" : "en";
  const [locale, setLocale] = useState<PeraheraLocale>(initialLocale);
  const [gateVisible, setGateVisible] = useState(true);
  const [heroEntered, setHeroEntered] = useState(false);

  // Personalized guest name via ?to=Mr+%26+Mrs+Silva
  const rawGuestParam = searchParams.get("to")?.trim();
  const guestName = rawGuestParam || PERAHERA_WEDDING.defaultGuest[locale];

  // Live countdown (client-mounted to avoid hydration mismatch)
  const [countdown, setCountdown] = useState<CountdownParts>({
    days: "00",
    hours: "00",
    mins: "00",
    secs: "00",
  });

  useEffect(() => {
    const update = () => setCountdown(computeCountdown(PERAHERA_WEDDING.targetIso));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Lock both html & body scroll while the opening gate is active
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

  const googleCalendarUrl = useMemo(() => getGoogleCalendarUrl(), []);
  const isSi = locale === "si";
  const ui = PERAHERA_WEDDING.ui;

  const handleUnlockAudio = useCallback(() => {
    audioRef.current?.start();
  }, []);

  const handleFinishOpen = useCallback(() => {
    setGateVisible(false);
    setHeroEntered(true);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setHeroEntered(false);
    setGateVisible(true);
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsappRsvpUrl({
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
    <div className="min-h-screen w-full bg-[#2A0209] flex justify-center">
      {/* Opening Gate Overlay (Act 0 -> Act 1) */}
      <AnimatePresence>
        {gateVisible ? (
          <OpeningGate
            key="gate"
            guestName={guestName}
            locale={locale}
            onUnlockAudio={handleUnlockAudio}
            onFinishOpen={handleFinishOpen}
          />
        ) : null}
      </AnimatePresence>

      {/* Centered Portrait Film Stage (full-bleed mobile, 460px velvet-framed desktop) */}
      <main
        className={`relative flex min-h-screen w-full max-w-[460px] flex-col gap-7 pb-14 pt-3 mp-silk-cloth shadow-[0_0_90px_rgba(0,0,0,0.72)] ${
          isSi ? "mp-lang-si" : ""
        }`}
      >
        {/* ---------------------------------------------------------
            1. HERO — Ira Handa, Parents, Couple Names, Living Parade
            --------------------------------------------------------- */}
        <LiyawelFrame id="hero" variant="maroon" staticFrame className="overflow-hidden">
          <div className="flex flex-col items-center text-center pt-1 pb-28">
                {/* Sun & Moon medallions */}
                <motion.div
                  className="flex w-full items-center justify-between gap-2 mb-5"
                  initial={{ opacity: 0, y: 10 }}
                  animate={heroEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 1.0, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/perahera/ira.webp"
                    alt="Ira sun"
                    className="h-14 w-14 object-contain mp-wood-drop"
                  />
                  <LotusCrest color="#E5C48E" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/perahera/handa.webp"
                    alt="Handa moon"
                    className="h-14 w-14 object-contain mp-wood-drop"
                  />
                </motion.div>

                <motion.p
                  className={
                    isSi
                      ? "font-si-body text-[13px] text-[#E5C48E]"
                      : "font-marcellus text-[10.5px] tracking-[0.28em] text-[#E5C48E] uppercase"
                  }
                  initial={{ opacity: 0, y: 8, filter: "blur(3px)" }}
                  animate={heroEntered ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                  transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ui.togetherWith[locale]}
                </motion.p>

                {/* Bride */}
                <motion.div
                  className="mt-5"
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={heroEntered ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                  transition={{ duration: 1.2, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h1
                    className={`leading-[1.05] text-[#F6E7C8] ${
                      isSi
                        ? "font-si-display text-[40px] font-bold"
                        : "font-pinyon text-[56px] sm:text-[62px]"
                    }`}
                  >
                    {PERAHERA_WEDDING.bride.firstName[locale]}
                  </h1>
                  <p
                    className={`mt-1 text-[#E5C48E]/85 ${
                      isSi
                        ? "font-si-body text-[11px]"
                        : "font-marcellus text-[9.5px] tracking-[0.22em] uppercase"
                    }`}
                  >
                    {PERAHERA_WEDDING.bride.relation[locale]}
                  </p>
                  <p
                    className={`mt-0.5 text-[#F6E7C8]/90 ${
                      isSi ? "font-si-body text-[13px]" : "font-garamond text-[16px]"
                    }`}
                  >
                    {PERAHERA_WEDDING.bride.parents[locale]}
                  </p>
                </motion.div>

                {/* Ampersand */}
                <motion.span
                  className={`my-2 block text-[#E5C48E] ${
                    isSi ? "font-si-display text-[22px]" : "font-pinyon text-[36px]"
                  }`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={heroEntered ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.9, delay: 0.65 }}
                >
                  {isSi ? "සහ" : "&"}
                </motion.span>

                {/* Groom */}
                <motion.div
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={heroEntered ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                  transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h2
                    className={`leading-[1.05] text-[#F6E7C8] ${
                      isSi
                        ? "font-si-display text-[40px] font-bold"
                        : "font-pinyon text-[56px] sm:text-[62px]"
                    }`}
                  >
                    {PERAHERA_WEDDING.groom.firstName[locale]}
                  </h2>
                  <p
                    className={`mt-1 text-[#E5C48E]/85 ${
                      isSi
                        ? "font-si-body text-[11px]"
                        : "font-marcellus text-[9.5px] tracking-[0.22em] uppercase"
                    }`}
                  >
                    {PERAHERA_WEDDING.groom.relation[locale]}
                  </p>
                  <p
                    className={`mt-0.5 text-[#F6E7C8]/90 ${
                      isSi ? "font-si-body text-[13px]" : "font-garamond text-[16px]"
                    }`}
                  >
                    {PERAHERA_WEDDING.groom.parents[locale]}
                  </p>
                </motion.div>

                {/* Hairline diamond divider */}
                <motion.div
                  className="my-5 flex w-44 items-center gap-2.5"
                  initial={{ opacity: 0, scaleX: 0.4 }}
                  animate={heroEntered ? { opacity: 1, scaleX: 1 } : {}}
                  transition={{ duration: 0.9, delay: 1.0 }}
                >
                  <span className="h-[1px] flex-1 bg-[#E5C48E]/45" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#E5C48E]" />
                  <span className="h-[1px] flex-1 bg-[#E5C48E]/45" />
                </motion.div>

                {/* Date & Venue summary */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={heroEntered ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1.0, delay: 1.15 }}
                >
                  <p
                    className={
                      isSi
                        ? "font-si-display text-[17px] font-semibold text-[#F6E7C8]"
                        : "font-marcellus text-[14px] tracking-[0.22em] text-[#F6E7C8] uppercase"
                    }
                  >
                    {PERAHERA_WEDDING.dateShort[locale]}
                  </p>
                  <p
                    className={`mt-1 text-[#E5C48E] ${
                      isSi
                        ? "font-si-body text-[13px]"
                        : "font-marcellus text-[11px] tracking-[0.22em] uppercase"
                    }`}
                  >
                    {PERAHERA_WEDDING.nekathTimeLabel[locale]} ·{" "}
                    {PERAHERA_WEDDING.venue.name[locale]}
                  </p>
                </motion.div>
              </div>

            {/* Continuous Looping Articulated Perahera Procession along bottom of Hero */}
            <motion.div
              className="pointer-events-none absolute inset-x-[-28px] bottom-1 z-20 sm:inset-x-[-36px]"
              initial={{ opacity: 0 }}
              animate={heroEntered ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1.0, delay: 0.7 }}
            >
              <PeraheraParade variant="hero" />
            </motion.div>
        </LiyawelFrame>

        {/* ---------------------------------------------------------
            2. GUEST CARD — Personalized Warm Invitation (Cream)
            --------------------------------------------------------- */}
        <LiyawelFrame id="guest" variant="cream">
          <div className="text-center">
            <LotusCrest color="#85061F" />
            <p
              className={`mt-4 text-[#6E071B] ${
                isSi
                  ? "font-si-display text-[26px] font-semibold leading-snug"
                  : "font-pinyon text-[40px] leading-[1.15]"
              }`}
            >
              {guestName}
            </p>
            <p
              className={`mx-auto mt-3 max-w-[280px] text-[#3A1410] ${
                isSi
                  ? "font-si-body text-[15px] leading-[1.7]"
                  : "font-garamond text-[17.5px] leading-[1.55]"
              }`}
            >
              {ui.warmlyInvited[locale]}
            </p>
            <p
              className={`mt-4 text-[#85061F]/85 italic ${
                isSi
                  ? "font-si-body text-[13px] not-italic"
                  : "font-garamond text-[14.5px]"
              }`}
            >
              “{ui.blessingVerse[locale]}”
            </p>
          </div>
        </LiyawelFrame>

        {/* Living Perahera divider motif */}
        <PeraheraParade variant="divider" className="-my-3 opacity-95" />

        {/* ---------------------------------------------------------
            3. COUNTDOWN — Embossed Birch-Wood Coin Medallions
            --------------------------------------------------------- */}
        <LiyawelFrame id="countdown" variant="cream">
          <div className="text-center">
            <LotusCrest color="#85061F" />
            <p
              className={`mt-3 text-[#85061F] ${
                isSi
                  ? "font-si-body text-[12px]"
                  : "font-marcellus text-[10.5px] tracking-[0.26em] uppercase"
              }`}
            >
              {ui.countingUntil[locale]}
            </p>
            <h2
              className={`mt-1 text-[#6E071B] ${
                isSi
                  ? "font-si-display text-[32px] font-bold"
                  : "font-pinyon text-[44px] leading-tight"
              }`}
            >
              {ui.weMarry[locale]}
            </h2>
            <p
              className={`mt-1 text-[#3A1410] ${
                isSi ? "font-si-body text-[14px]" : "font-garamond text-[17px]"
              }`}
            >
              {PERAHERA_WEDDING.dateHeadline[locale]}
            </p>
            <p
              className={`mt-0.5 text-[#85061F]/75 ${
                isSi ? "font-si-body text-[12px]" : "font-marcellus text-[10px] tracking-[0.2em] uppercase"
              }`}
            >
              {PERAHERA_WEDDING.buddhistEra[locale]}
            </p>

            {/* 4 Birch-Wood Coin Medallions */}
            <div className="mt-6 grid grid-cols-4 gap-2 place-items-center">
              {[
                { val: countdown.days, label: ui.days[locale] },
                { val: countdown.hours, label: ui.hours[locale] },
                { val: countdown.mins, label: ui.mins[locale] },
                { val: countdown.secs, label: ui.secs[locale] },
              ].map((item) => (
                <WoodMedallion key={item.label} size="md">
                  <span className="font-marcellus text-[21px] leading-none text-[#3A1410] tabular-nums">
                    {item.val}
                  </span>
                  <span
                    className={`mt-1 text-[#6E071B] ${
                      isSi
                        ? "font-si-body text-[10px]"
                        : "font-marcellus text-[8.5px] tracking-[0.14em] uppercase"
                    }`}
                  >
                    {item.label}
                  </span>
                </WoodMedallion>
              ))}
            </div>
          </div>
        </LiyawelFrame>

        {/* ---------------------------------------------------------
            4. OUR STORY — Dashed Gold Trail & Coin Icons (Maroon)
            --------------------------------------------------------- */}
        <LiyawelFrame id="story" variant="maroon">
          <div className="text-center">
            <LotusCrest color="#E5C48E" />
            <p
              className={`mt-3 text-[#E5C48E] ${
                isSi
                  ? "font-si-body text-[12px]"
                  : "font-marcellus text-[10.5px] tracking-[0.26em] uppercase"
              }`}
            >
              {ui.howItBegan[locale]}
            </p>
            <h2
              className={`mt-1 text-[#F6E7C8] ${
                isSi
                  ? "font-si-display text-[32px] font-bold"
                  : "font-pinyon text-[46px] leading-tight"
              }`}
            >
              {ui.ourStory[locale]}
            </h2>

            <div className="relative mt-7 flex flex-col gap-6 text-left">
              {/* Central dashed gold vertical trail spanning all 4 medallions */}
              <span
                className="pointer-events-none absolute left-[23px] top-6 bottom-12 w-0 border-l-[1.5px] border-dashed border-[#E5C48E]/50"
                aria-hidden="true"
              />

              {PERAHERA_WEDDING.story.map((step, idx) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -12 : 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                  className="relative flex items-start gap-4"
                >
                  <WoodMedallion size="sm">
                    <StoryCoinIcon icon={step.icon} />
                  </WoodMedallion>
                  <div className="pt-0.5">
                    <span className="font-marcellus text-[11px] tracking-[0.22em] text-[#E5C48E]">
                      {step.year}
                    </span>
                    <h3
                      className={`mt-0.5 text-[#F6E7C8] ${
                        isSi
                          ? "font-si-display text-[19px] font-semibold"
                          : "font-marcellus text-[16px] tracking-[0.06em]"
                      }`}
                    >
                      {step.title[locale]}
                    </h3>
                    <p
                      className={`mt-1 text-[#F6E7C8]/82 ${
                        isSi
                          ? "font-si-body text-[13.5px] leading-[1.6]"
                          : "font-garamond text-[15.5px] leading-[1.45]"
                      }`}
                    >
                      {step.caption[locale]}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </LiyawelFrame>

        {/* ---------------------------------------------------------
            5. THE CELEBRATION — Carved Wood Planks + Google Calendar
            --------------------------------------------------------- */}
        <LiyawelFrame id="events" variant="cream">
          <div className="text-center">
            <LotusCrest color="#85061F" />
            <p
              className={`mt-3 text-[#85061F] ${
                isSi
                  ? "font-si-body text-[12px]"
                  : "font-marcellus text-[10.5px] tracking-[0.26em] uppercase"
              }`}
            >
              {ui.orderOfDay[locale]}
            </p>
            <h2
              className={`mt-1 text-[#6E071B] ${
                isSi
                  ? "font-si-display text-[30px] font-bold leading-snug"
                  : "font-pinyon text-[44px] leading-tight"
              }`}
            >
              {ui.theCelebration[locale]}
            </h2>

            <div className="mt-7 flex flex-col gap-7">
              {PERAHERA_WEDDING.events.map((ev) => (
                <div key={ev.id} className="flex flex-col items-center">
                  <EventPlank time={ev.time[locale]} isSinhala={isSi} />
                  <h3
                    className={`mt-2.5 text-[#6E071B] ${
                      isSi
                        ? "font-si-display text-[19px] font-semibold"
                        : "font-marcellus text-[17px] tracking-[0.06em]"
                    }`}
                  >
                    {ev.title[locale]}
                  </h3>
                  <p
                    className={`mt-0.5 text-[#3A1410] font-medium ${
                      isSi ? "font-si-body text-[13.5px]" : "font-garamond text-[15.5px]"
                    }`}
                  >
                    {ev.location[locale]}
                  </p>
                  <p
                    className={`mt-0.5 max-w-[270px] text-[#3A1410]/80 ${
                      isSi
                        ? "font-si-body text-[13px] leading-[1.55]"
                        : "font-garamond text-[15px] italic leading-[1.4]"
                    }`}
                  >
                    {ev.note[locale]}
                  </p>
                </div>
              ))}
            </div>

            <a
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#E5C48E]/70 bg-[#6E071B] px-6 py-3 text-[#F6E7C8] shadow-[0_8px_20px_rgba(74,4,18,0.28)] transition hover:bg-[#85061F] active:scale-[0.98] ${
                isSi
                  ? "font-si-body text-[13.5px]"
                  : "font-marcellus text-[11.5px] tracking-[0.18em] uppercase"
              }`}
            >
              <CalendarPlus className="h-4 w-4 text-[#E5C48E]" />
              {ui.saveDate[locale]}
            </a>
          </div>
        </LiyawelFrame>

        {/* ---------------------------------------------------------
            6. DRESS CODE — 5 Silk Swatches + Ves Dancer Woodcut
            --------------------------------------------------------- */}
        <LiyawelFrame id="dresscode" variant="cream">
          <div className="text-center">
            <LotusCrest color="#85061F" />
            <p
              className={`mt-3 text-[#85061F] ${
                isSi
                  ? "font-si-body text-[12px]"
                  : "font-marcellus text-[10.5px] tracking-[0.26em] uppercase"
              }`}
            >
              {ui.whatToWear[locale]}
            </p>
            <h2
              className={`mt-1 text-[#6E071B] ${
                isSi
                  ? "font-si-display text-[30px] font-bold"
                  : "font-pinyon text-[44px] leading-tight"
              }`}
            >
              {ui.dressCodeTitle[locale]}
            </h2>
            <p
              className={`mt-1 font-medium text-[#3A1410] ${
                isSi
                  ? "font-si-display text-[17px]"
                  : "font-marcellus text-[14px] tracking-[0.14em] uppercase"
              }`}
            >
              {PERAHERA_WEDDING.dressCode.heading[locale]}
            </p>
            <p
              className={`mx-auto mt-2.5 max-w-[280px] text-[#3A1410]/85 ${
                isSi
                  ? "font-si-body text-[13.5px] leading-[1.6]"
                  : "font-garamond text-[15.5px] leading-[1.45]"
              }`}
            >
              {PERAHERA_WEDDING.dressCode.note[locale]}
            </p>

            {/* 5 Circular silk swatches */}
            <div className="mt-5 flex items-start justify-center gap-3">
              {PERAHERA_WEDDING.dressCode.swatches.map((s) => (
                <div key={s.hex} className="flex flex-col items-center gap-1.5">
                  <span
                    className="h-9 w-9 rounded-full border border-[#6E071B]/30 shadow-[0_4px_10px_rgba(58,20,16,0.2)]"
                    style={{ backgroundColor: s.hex }}
                    title={s.name[locale]}
                  />
                  <span
                    className={`max-w-[60px] text-center leading-tight text-[#3A1410]/80 ${
                      isSi
                        ? "font-si-body text-[9.5px]"
                        : "font-marcellus text-[8px] tracking-[0.04em] uppercase"
                    }`}
                  >
                    {s.name[locale]}
                  </span>
                </div>
              ))}
            </div>

            {/* Decorative Ves Dancer woodcut */}
            <div className="mt-5 flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/perahera/dancer.webp"
                alt="Traditional Kandyan Ves dancer"
                className="h-24 w-auto object-contain mp-wood-drop mp-step-dance"
              />
            </div>
          </div>
        </LiyawelFrame>

        {/* ---------------------------------------------------------
            7. PHOTO GALLERY — Matted Polaroid Carousel (Maroon)
            --------------------------------------------------------- */}
        <LiyawelFrame id="gallery" variant="maroon">
          <div className="text-center">
            <LotusCrest color="#E5C48E" />
            <p
              className={`mt-3 text-[#E5C48E] ${
                isSi
                  ? "font-si-body text-[12px]"
                  : "font-marcellus text-[10.5px] tracking-[0.26em] uppercase"
              }`}
            >
              {ui.momentsTreasure[locale]}
            </p>
            <h2
              className={`mt-1 mb-6 text-[#F6E7C8] ${
                isSi
                  ? "font-si-display text-[30px] font-bold"
                  : "font-pinyon text-[46px] leading-tight"
              }`}
            >
              {ui.photoGallery[locale]}
            </h2>
          </div>

          <GalleryCarousel photos={PERAHERA_WEDDING.gallery} locale={locale} />
        </LiyawelFrame>

        {/* ---------------------------------------------------------
            8. VENUE — Hotel Yapahuwa Paradise + Google Maps (Cream)
            --------------------------------------------------------- */}
        <LiyawelFrame id="venue" variant="cream">
          <div className="text-center">
            <LotusCrest color="#85061F" />
            <p
              className={`mt-3 text-[#85061F] ${
                isSi
                  ? "font-si-body text-[12px]"
                  : "font-marcellus text-[10.5px] tracking-[0.26em] uppercase"
              }`}
            >
              {ui.whereCelebrate[locale]}
            </p>
            <h2
              className={`mt-1 text-[#6E071B] ${
                isSi
                  ? "font-si-display text-[30px] font-bold"
                  : "font-pinyon text-[44px] leading-tight"
              }`}
            >
              {ui.theVenue[locale]}
            </h2>
            <p
              className={`mt-3 font-medium text-[#3A1410] ${
                isSi
                  ? "font-si-display text-[19px]"
                  : "font-marcellus text-[17px] tracking-[0.06em]"
              }`}
            >
              {PERAHERA_WEDDING.venue.name[locale]}
            </p>
            <p
              className={`mx-auto mt-1 max-w-[260px] text-[#3A1410]/85 ${
                isSi ? "font-si-body text-[13.5px]" : "font-garamond text-[16px]"
              }`}
            >
              {PERAHERA_WEDDING.venue.address[locale]}
            </p>

            {/* Clean embedded Google Map iframe with graceful ornate fallback behind it */}
            <div className="relative mt-5 overflow-hidden border border-[#85061F]/40 bg-[#E6DAC0] p-1 shadow-inner">
              <div className="relative h-44 w-full overflow-hidden bg-[#EDE3CA]">
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-[#6E071B]/75"
                  aria-hidden="true"
                >
                  <MapPin className="h-6 w-6 text-[#85061F]/60" />
                  <span className="font-marcellus text-[11px] tracking-[0.16em] uppercase">
                    Yapahuwa · Maho
                  </span>
                  <span className="font-garamond text-[13px] italic">
                    7.82876° N, 80.31100° E
                  </span>
                </div>
                <iframe
                  title={PERAHERA_WEDDING.venue.name.en}
                  src={`https://maps.google.com/maps?q=${PERAHERA_WEDDING.venue.coords.lat},${PERAHERA_WEDDING.venue.coords.lng}&z=14&output=embed`}
                  className="relative z-10 h-44 w-full border-0 sepia-[.2] contrast-[.98]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <a
              href={PERAHERA_WEDDING.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-5 inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#E5C48E]/70 bg-[#6E071B] px-6 py-3 text-[#F6E7C8] shadow-[0_8px_20px_rgba(74,4,18,0.28)] transition hover:bg-[#85061F] active:scale-[0.98] ${
                isSi
                  ? "font-si-body text-[13.5px]"
                  : "font-marcellus text-[11.5px] tracking-[0.18em] uppercase"
              }`}
            >
              <MapPin className="h-4 w-4 text-[#E5C48E]" />
              {ui.openMaps[locale]}
            </a>
          </div>
        </LiyawelFrame>

        {/* ---------------------------------------------------------
            9. RSVP — WhatsApp Pre-filled Reply Form (Maroon)
            --------------------------------------------------------- */}
        <LiyawelFrame id="rsvp" variant="maroon">
          <div className="text-center">
            <LotusCrest color="#E5C48E" />
            <p
              className={`mt-3 text-[#E5C48E] ${
                isSi
                  ? "font-si-body text-[12px]"
                  : "font-marcellus text-[10.5px] tracking-[0.26em] uppercase"
              }`}
            >
              {ui.kindlyReply[locale]}
            </p>
            <h2
              className={`mt-1 text-[#F6E7C8] ${
                isSi
                  ? "font-si-display text-[28px] font-bold leading-snug"
                  : "font-pinyon text-[46px] leading-tight"
              }`}
            >
              {ui.rsvp[locale]}
            </h2>
            <p
              className={`mt-1 text-[#E5C48E]/90 ${
                isSi ? "font-si-body text-[13px]" : "font-garamond text-[15.5px] italic"
              }`}
            >
              {PERAHERA_WEDDING.rsvpDeadline[locale]}
            </p>
          </div>

          <form onSubmit={handleRsvpSubmit} className="mt-6 flex flex-col gap-4 text-left">
            <div>
              <label
                htmlFor="mp-rsvp-name"
                className={`mb-1.5 block text-[#E5C48E] ${
                  isSi
                    ? "font-si-body text-[12px]"
                    : "font-marcellus text-[10px] tracking-[0.2em] uppercase"
                }`}
              >
                {ui.fullName[locale]}
              </label>
              <input
                id="mp-rsvp-name"
                type="text"
                required
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder={guestName}
                className="w-full rounded-[2px] border border-[#E5C48E]/50 bg-[#3B030E]/75 px-3.5 py-2.5 text-[15px] text-[#F6E7C8] placeholder-[#F6E7C8]/45 focus:border-[#E5C48E] focus:outline-none"
              />
            </div>

            <div>
              <span
                className={`mb-1.5 block text-[#E5C48E] ${
                  isSi
                    ? "font-si-body text-[12px]"
                    : "font-marcellus text-[10px] tracking-[0.2em] uppercase"
                }`}
              >
                {ui.willAttend[locale]}
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setAttending(true)}
                  className={`rounded-[2px] border px-3 py-2.5 text-center transition ${
                    attending
                      ? "border-[#E5C48E] bg-[#E5C48E] text-[#3A1410] font-semibold"
                      : "border-[#E5C48E]/40 bg-transparent text-[#F6E7C8]/85 hover:border-[#E5C48E]/75"
                  } ${
                    isSi
                      ? "font-si-body text-[12.5px]"
                      : "font-marcellus text-[10px] tracking-[0.1em] uppercase"
                  }`}
                >
                  {ui.accepts[locale]}
                </button>
                <button
                  type="button"
                  onClick={() => setAttending(false)}
                  className={`rounded-[2px] border px-3 py-2.5 text-center transition ${
                    !attending
                      ? "border-[#E5C48E] bg-[#E5C48E] text-[#3A1410] font-semibold"
                      : "border-[#E5C48E]/40 bg-transparent text-[#F6E7C8]/85 hover:border-[#E5C48E]/75"
                  } ${
                    isSi
                      ? "font-si-body text-[12.5px]"
                      : "font-marcellus text-[10px] tracking-[0.1em] uppercase"
                  }`}
                >
                  {ui.declines[locale]}
                </button>
              </div>
            </div>

            {attending ? (
              <div className="flex items-center justify-between border-y border-[#E5C48E]/25 py-3">
                <span
                  className={`text-[#E5C48E] ${
                    isSi
                      ? "font-si-body text-[13px]"
                      : "font-marcellus text-[10.5px] tracking-[0.16em] uppercase"
                  }`}
                >
                  {ui.guestCount[locale]}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                    aria-label="Decrease guests"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5C48E]/60 text-[#F6E7C8] hover:bg-[#85061F]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-6 text-center font-marcellus text-[17px] text-[#F6E7C8] tabular-nums">
                    {guestCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuestCount((c) => Math.min(10, c + 1))}
                    aria-label="Increase guests"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5C48E]/60 text-[#F6E7C8] hover:bg-[#85061F]"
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
              className="w-full rounded-[2px] border border-[#E5C48E]/45 bg-[#3B030E]/75 px-3.5 py-2.5 text-[14.5px] text-[#F6E7C8] placeholder-[#F6E7C8]/45 focus:border-[#E5C48E] focus:outline-none"
            />

            <button
              type="submit"
              className={`mt-1 inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#E5C48E] px-5 py-3 font-semibold text-[#3A1410] shadow-[0_10px_24px_rgba(12,0,3,0.45)] transition hover:bg-[#f0d3a2] active:scale-[0.98] ${
                isSi
                  ? "font-si-body text-[14px]"
                  : "font-marcellus text-[11.5px] tracking-[0.18em] uppercase"
              }`}
            >
              <MessageCircle className="h-4 w-4" />
              {ui.sendWhatsapp[locale]}
            </button>

            {rsvpSent ? (
              <p
                className={`text-center text-[#E5C48E] ${
                  isSi ? "font-si-body text-[12.5px]" : "font-garamond text-[14.5px] italic"
                }`}
              >
                {ui.replySentHint[locale]}
              </p>
            ) : null}
          </form>
        </LiyawelFrame>

        {/* ---------------------------------------------------------
            10. CLOSING CARD — Palanquin Topper + Call Buttons
            --------------------------------------------------------- */}
        <div className="relative pt-12">
          {/* Royal Palanquin woodcut perched atop the closing cream card */}
          <div className="pointer-events-none relative z-20 -mb-14 flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/perahera/palanquin.webp"
              alt="Ceremonial palanquin bearers"
              className="h-24 w-auto object-contain mp-wood-drop mp-step-palanquin"
            />
          </div>

          <LiyawelFrame id="footer" variant="cream" topAllowance>
            <div className="pt-2 text-center">
              <p
                className={`text-[#85061F] ${
                  isSi
                    ? "font-si-body text-[12px]"
                    : "font-marcellus text-[10.5px] tracking-[0.26em] uppercase"
                }`}
              >
                {ui.saveTheDate[locale]}
              </p>
              <p className="mt-1 font-marcellus text-[20px] tracking-[0.24em] text-[#3A1410]">
                {PERAHERA_WEDDING.dateDots}
              </p>
              <p
                className={`mt-4 text-[#3A1410]/80 ${
                  isSi
                    ? "font-si-body text-[13px]"
                    : "font-garamond text-[16px] italic"
                }`}
              >
                {ui.withLove[locale]}
              </p>
              <p
                className={`mt-1 text-[#6E071B] ${
                  isSi
                    ? "font-si-display text-[30px] font-bold"
                    : "font-pinyon text-[42px] leading-tight"
                }`}
              >
                {PERAHERA_WEDDING.bride.firstName[locale]}{" "}
                {isSi ? "සහ" : "&"}{" "}
                {PERAHERA_WEDDING.groom.firstName[locale]}
              </p>

              {/* Bride & Groom direct call buttons */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <a
                  href={PERAHERA_WEDDING.bride.phoneHref}
                  className="flex flex-col items-center gap-1 rounded-[2px] border border-[#85061F]/40 bg-[#F8F2E2] px-3 py-2.5 text-[#6E071B] transition hover:bg-[#EFE6CD]"
                >
                  <span
                    className={`inline-flex items-center gap-1.5 ${
                      isSi
                        ? "font-si-body text-[12px] font-semibold"
                        : "font-marcellus text-[10px] tracking-[0.18em] uppercase"
                    }`}
                  >
                    <Phone className="h-3 w-3" />
                    {ui.callBride[locale]}
                  </span>
                  <span className="font-garamond text-[13px] text-[#3A1410]">
                    {PERAHERA_WEDDING.bride.phoneDisplay}
                  </span>
                </a>
                <a
                  href={PERAHERA_WEDDING.groom.phoneHref}
                  className="flex flex-col items-center gap-1 rounded-[2px] border border-[#85061F]/40 bg-[#F8F2E2] px-3 py-2.5 text-[#6E071B] transition hover:bg-[#EFE6CD]"
                >
                  <span
                    className={`inline-flex items-center gap-1.5 ${
                      isSi
                        ? "font-si-body text-[12px] font-semibold"
                        : "font-marcellus text-[10px] tracking-[0.18em] uppercase"
                    }`}
                  >
                    <Phone className="h-3 w-3" />
                    {ui.callGroom[locale]}
                  </span>
                  <span className="font-garamond text-[13px] text-[#3A1410]">
                    {PERAHERA_WEDDING.groom.phoneDisplay}
                  </span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleReplay}
                className={`mt-6 inline-flex items-center gap-1.5 text-[#85061F]/80 underline-offset-4 transition hover:text-[#6E071B] hover:underline ${
                  isSi
                    ? "font-si-body text-[12px]"
                    : "font-marcellus text-[10px] tracking-[0.18em] uppercase"
                }`}
              >
                <RotateCcw className="h-3 w-3" />
                {ui.replayIntro[locale]}
              </button>
            </div>
          </LiyawelFrame>
        </div>
      </main>

      {/* Unobtrusive Corner Audio + Language Toggle */}
      <FloatingAudioToggle
        ref={audioRef}
        audioUrl={PERAHERA_WEDDING.audioUrl}
        youtubeAudioId={PERAHERA_WEDDING.youtubeAudioId}
        locale={locale}
        onToggleLocale={() => setLocale((l) => (l === "en" ? "si" : "en"))}
        showControls={!gateVisible}
      />
    </div>
  );
}
