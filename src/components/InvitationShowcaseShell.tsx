"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  InvitationModeId,
  getModeMeta,
} from "@/data/invitationModes";
import { GuestInvitation, Language } from "@/data/weddingConfig";
import { weddingAudio } from "@/lib/ambientAudio";
import { StudioNavbar } from "./StudioNavbar";
import { PhysicalCardExperience } from "./PhysicalCardExperience";
import { FilmFolioMode } from "./modes/FilmFolioMode";
import { VellumGatefoldMode } from "./modes/VellumGatefoldMode";
import { CeylonBotanicalMode } from "./modes/CeylonBotanicalMode";
import { MahoExpressMode } from "./modes/MahoExpressMode";
import { WayambaGazetteMode } from "./modes/WayambaGazetteMode";

interface InvitationShowcaseShellProps {
  guest: GuestInvitation;
  initialMode: InvitationModeId;
  locked: boolean;
  autoOpen: boolean;
}

export function InvitationShowcaseShell({
  guest,
  initialMode,
  locked,
  autoOpen,
}: InvitationShowcaseShellProps) {
  const [activeMode, setActiveMode] = useState<InvitationModeId>(initialMode);
  const [lang, setLang] = useState<Language>("en");
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);

  // Per-mode physical opening state (replayable via navbar)
  const [pearlOpened, setPearlOpened] = useState<boolean>(autoOpen);
  const [vellumOpened, setVellumOpened] = useState<boolean>(autoOpen);

  const currentMeta = getModeMeta(activeMode);

  useEffect(() => {
    return () => {
      weddingAudio.stop();
    };
  }, []);

  const handleSelectMode = (nextMode: InvitationModeId) => {
    setActiveMode(nextMode);
    // Keep URL ?style= synced cleanly so refreshing or sharing keeps the active style
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("style", nextMode);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // ignore history errors in sandboxed iframes
    }
  };

  const handleToggleMusic = () => {
    setIsMusicPlaying(weddingAudio.toggle());
  };

  const handlePearlOpened = (withSound: boolean) => {
    setPearlOpened(true);
    if (withSound) {
      setIsMusicPlaying(weddingAudio.start());
    }
  };

  const canReplayIntro =
    (activeMode === "kandyan-pearl" && pearlOpened) ||
    (activeMode === "vellum-gatefold" && vellumOpened);

  const handleReplayIntro = () => {
    if (activeMode === "kandyan-pearl") {
      setPearlOpened(false);
    } else if (activeMode === "vellum-gatefold") {
      setVellumOpened(false);
    }
  };

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-500 flex flex-col items-center px-3 py-4 sm:py-6 ${currentMeta.stageBgClass}`}
    >
      <StudioNavbar
        activeMode={activeMode}
        onSelectMode={handleSelectMode}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "si" : "en"))}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
        locked={locked}
        canReplayIntro={canReplayIntro}
        onReplayIntro={handleReplayIntro}
        replayLabelEn={activeMode === "kandyan-pearl" ? "Envelope" : "Close Doors"}
        replayLabelSi={activeMode === "kandyan-pearl" ? "ලියුම් කවරය" : "ද්වාර වසන්න"}
      />

      <main className="w-full max-w-[432px] flex-1 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex flex-col items-center"
          >
            {activeMode === "kandyan-pearl" && (
              <PhysicalCardExperience
                guest={guest}
                lang={lang}
                isOpened={pearlOpened}
                onOpened={handlePearlOpened}
              />
            )}

            {activeMode === "film-folio" && (
              <FilmFolioMode guest={guest} lang={lang} />
            )}

            {activeMode === "vellum-gatefold" && (
              <VellumGatefoldMode
                guest={guest}
                lang={lang}
                isOpened={vellumOpened}
                onOpened={() => setVellumOpened(true)}
              />
            )}

            {activeMode === "ceylon-botanical" && (
              <CeylonBotanicalMode guest={guest} lang={lang} />
            )}

            {activeMode === "maho-express" && (
              <MahoExpressMode guest={guest} lang={lang} />
            )}

            {activeMode === "wayamba-gazette" && (
              <WayambaGazetteMode guest={guest} lang={lang} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
