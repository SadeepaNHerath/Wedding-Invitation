"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  Copy,
  Link2,
  RotateCcw,
  SwatchBook,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  INVITATION_MODES,
  InvitationModeId,
  getModeMeta,
} from "@/data/invitationModes";
import { Language } from "@/data/weddingConfig";

interface StudioNavbarProps {
  activeMode: InvitationModeId;
  onSelectMode: (mode: InvitationModeId) => void;
  lang: Language;
  onToggleLang: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  locked: boolean;
  canReplayIntro?: boolean;
  onReplayIntro?: () => void;
  replayLabelEn?: string;
  replayLabelSi?: string;
}

export function StudioNavbar({
  activeMode,
  onSelectMode,
  lang,
  onToggleLang,
  isMusicPlaying,
  onToggleMusic,
  locked,
  canReplayIntro = false,
  onReplayIntro,
  replayLabelEn = "Replay",
  replayLabelSi = "නැවත",
}: StudioNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isSi = lang === "si";
  const currentMeta = getModeMeta(activeMode);
  const isDark = currentMeta.isDarkStage;

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [menuOpen]);

  const handleCopyGuestLink = async () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("style", activeMode);
      url.searchParams.set("lock", "1");
      await navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const pillSurface = isDark
    ? "bg-white/10 border-white/18 text-[#F5F2EB] hover:bg-white/16"
    : "bg-white/78 border-charcoal-ink/15 text-charcoal-ink hover:bg-white";

  const iconSurface = isDark
    ? "bg-white/10 border-white/18 text-[#F5F2EB] hover:bg-white/16"
    : "bg-white/78 border-charcoal-ink/15 text-charcoal-ink hover:bg-white";

  return (
    <header className="relative z-[60] w-full max-w-[432px] mb-3.5 px-0.5">
      <div className="flex items-center justify-between gap-2">
        {/* Left: Style Switcher Button (hidden cleanly in ?lock=1 guest mode) */}
        <div className="relative flex items-center gap-1.5" ref={menuRef}>
          {!locked ? (
            <>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="listbox"
                data-testid="style-switcher-button"
                className={`inline-flex items-center gap-2 h-9 pl-2.5 pr-3 rounded-full border backdrop-blur-md text-xs font-medium shadow-xs transition cursor-pointer ${pillSurface}`}
              >
                {/* Mini layered paper swatch chips */}
                <span className="flex items-center -space-x-1 shrink-0" aria-hidden="true">
                  {currentMeta.swatches.map((hex, idx) => (
                    <span
                      key={`${currentMeta.id}-${idx}`}
                      className="w-2.5 h-2.5 rounded-full ring-1 ring-black/15"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </span>

                <span className="truncate max-w-[148px] sm:max-w-[180px] font-semibold tracking-tight">
                  {isSi ? currentMeta.nameSi : currentMeta.name}
                </span>

                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Paper Swatch Book Dropdown */}
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    role="listbox"
                    aria-label="Choose invitation design style"
                    className="absolute left-0 top-11 w-[calc(100vw-24px)] max-w-[368px] rounded-2xl bg-[#FAF8F4] text-charcoal-ink border border-charcoal-ink/14 shadow-[0_24px_60px_-14px_rgba(20,18,15,0.42)] p-2 z-[70]"
                  >
                    <div className="flex items-center justify-between px-2.5 pt-1.5 pb-2 border-b border-charcoal-ink/10">
                      <div className="flex items-center gap-1.5">
                        <SwatchBook className="w-3.5 h-3.5 text-gold-deep" />
                        <span className="text-[11px] font-semibold text-charcoal-ink">
                          {isSi ? "ආරාධනා පතේ ශෛලිය තෝරන්න" : "Select Invitation Craft"}
                        </span>
                      </div>
                      <span className="text-[10px] text-ink-soft">
                        {INVITATION_MODES.length} {isSi ? "මෝස්තර" : "editions"}
                      </span>
                    </div>

                    <div className="mt-1.5 space-y-1 max-h-[60vh] overflow-y-auto">
                      {INVITATION_MODES.map((mode) => {
                        const selected = mode.id === activeMode;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            data-testid={`mode-option-${mode.id}`}
                            onClick={() => {
                              onSelectMode(mode.id);
                              setMenuOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-left transition cursor-pointer ${
                              selected
                                ? "bg-charcoal-ink text-[#FAF8F4]"
                                : "hover:bg-charcoal-ink/6 text-charcoal-ink"
                            }`}
                          >
                            {/* Physical material swatch trio */}
                            <div
                              className="w-10 h-10 rounded-lg overflow-hidden border border-black/15 shrink-0 grid grid-rows-3"
                              aria-hidden="true"
                            >
                              <span style={{ backgroundColor: mode.swatches[0] }} />
                              <span style={{ backgroundColor: mode.swatches[1] }} />
                              <span style={{ backgroundColor: mode.swatches[2] }} />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold truncate">
                                  {isSi ? mode.nameSi : mode.name}
                                </span>
                                {selected && (
                                  <Check className="w-3.5 h-3.5 text-gold-bright shrink-0" />
                                )}
                              </div>
                              <p
                                className={`text-[11px] leading-snug mt-0.5 truncate ${
                                  selected ? "text-[#FAF8F4]/78" : "text-ink-soft"
                                }`}
                              >
                                {isSi ? mode.craftSi : mode.craft}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Client Share Action: Copy Guest-Locked Link */}
                    <div className="mt-2 pt-2 border-t border-charcoal-ink/10 px-1 pb-0.5">
                      <button
                        type="button"
                        onClick={handleCopyGuestLink}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-charcoal-ink/6 hover:bg-charcoal-ink/12 text-[11px] font-semibold text-charcoal-ink transition cursor-pointer"
                      >
                        {copiedLink ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1E7E48]" />
                            <span>
                              {isSi
                                ? "අමුත්තන් සඳහා සබැඳිය පිටපත් විය"
                                : "Guest link copied (switcher hidden)"}
                            </span>
                          </>
                        ) : (
                          <>
                            <Link2 className="w-3.5 h-3.5 text-gold-deep" />
                            <span>
                              {isSi
                                ? "මෙම ශෛලිය අමුත්තන්ට යැවීමට පිටපත් කරන්න"
                                : "Copy guest link (hides switcher)"}
                            </span>
                            <Copy className="w-3 h-3 opacity-60 ml-0.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <span
              className={`text-[11px] font-medium tracking-wide ${
                isDark ? "text-[#F5F2EB]/70" : "text-ink-soft"
              }`}
            >
              {isSi ? "කවින්දි සහ දිනෙත් · 2027" : "Kavindi & Dineth · 2027"}
            </span>
          )}
        </div>

        {/* Right: Replay (when available), Audio Toggle, EN/SI Language Toggle */}
        <div className="flex items-center gap-1.5 shrink-0">
          {canReplayIntro && onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              title={isSi ? replayLabelSi : replayLabelEn}
              aria-label={isSi ? replayLabelSi : replayLabelEn}
              className={`inline-flex items-center gap-1 h-9 px-2.5 rounded-full border backdrop-blur-md text-[11px] font-medium shadow-xs transition cursor-pointer ${iconSurface}`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {isSi ? replayLabelSi : replayLabelEn}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isMusicPlaying ? "Mute melody" : "Play gentle melody"}
            className={`w-9 h-9 rounded-full border backdrop-blur-md flex items-center justify-center shadow-xs transition cursor-pointer ${iconSurface}`}
          >
            {isMusicPlaying ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 opacity-70" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            data-testid="language-toggle-button"
            className={`h-9 px-3 rounded-full border backdrop-blur-md text-xs font-semibold shadow-xs transition cursor-pointer ${iconSurface}`}
          >
            {isSi ? "EN" : "සිංහල"}
          </button>
        </div>
      </div>
    </header>
  );
}
