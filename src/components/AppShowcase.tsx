"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/lib/i18n";

const SCREENSHOTS = [
  {
    id: "home",
    src: "/images/rain-hero.jpg",
    labelEn: "Home",
    labelFr: "Accueil",
    labelRu: "Главная",
    altEn: "Rain desktop music player — Home view with Daily Mixes and recently played",
    altFr: "Lecteur audio Rain — Vue Accueil avec Daily Mixes et titres récents",
    altRu: "Аудиоплеер Rain — Главный экран с Daily Mix и недавними треками",
  },
  {
    id: "lyrics",
    src: "/images/rain-lyrics.jpg",
    labelEn: "Lyrics & Stage",
    labelFr: "Paroles & Scène",
    labelRu: "Текст и сцена",
    altEn: "Rain desktop music player — Fullscreen stage with synced lyrics and rain overlay",
    altFr: "Lecteur audio Rain — Scène plein écran avec paroles synchronisées et effet pluie",
    altRu: "Аудиоплеер Rain — Полноэкранная сцена с синхронным текстом и эффектом дождя",
  },
  {
    id: "artist",
    src: "/images/rain-artist.jpg",
    labelEn: "Artist",
    labelFr: "Artiste",
    labelRu: "Исполнитель",
    altEn: "Rain desktop music player — Artist page with top songs and latest release",
    altFr: "Lecteur audio Rain — Page Artiste avec meilleurs titres et dernière sortie",
    altRu: "Аудиоплеер Rain — Страница исполнителя с популярными треками и последним релизом",
  },
] as const;

export function AppShowcase({ hasHeroScreenshot }: { hasHeroScreenshot: boolean }) {
  const { locale } = useLanguage();
  const [activeId, setActiveId] = useState<(typeof SCREENSHOTS)[number]["id"]>("home");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [14, -14]);

  if (!hasHeroScreenshot) {
    return null;
  }

  const active = SCREENSHOTS.find((s) => s.id === activeId) ?? SCREENSHOTS[0];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % SCREENSHOTS.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + SCREENSHOTS.length) % SCREENSHOTS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = SCREENSHOTS.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveId(SCREENSHOTS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <motion.div
      ref={containerRef}
      style={{ y: yParallax }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="mt-10 sm:mt-14 mx-auto max-w-5xl"
    >
      {/* Subtle view switcher pills */}
      <div className="flex justify-center mb-3.5 sm:mb-4">
        <div
          role="tablist"
          aria-label="Rain interface views"
          className="inline-flex max-w-full items-center p-1 rounded-full bg-[#111419] border border-white/[0.08] overflow-x-auto"
        >
          {SCREENSHOTS.map((item, index) => {
            const selected = item.id === activeId;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`showcase-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`showcase-panel-${item.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative min-h-[38px] sm:min-h-[32px] inline-flex items-center justify-center px-3 sm:px-4 py-1.5 sm:py-1 rounded-full text-[11px] sm:text-[12px] font-mono whitespace-nowrap transition-colors cursor-pointer ${
                  selected ? "text-[#0b0d10] font-medium" : "text-[#9aa3b2] hover:text-[#f2f4f7]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="showcase-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#b8cde4] -z-0"
                  />
                )}
                <span className="relative z-10">
                  {locale === "fr"
                    ? item.labelFr
                    : locale === "ru"
                      ? item.labelRu
                      : item.labelEn}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Real Electron app capture frame */}
      <div className="relative aspect-[16/10] w-full rounded-xl sm:rounded-2xl border border-white/[0.1] bg-[#0e1116] overflow-hidden shadow-[0_28px_90px_-24px_rgba(0,0,0,0.85)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent z-10" />
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            role="tabpanel"
            id={`showcase-panel-${active.id}`}
            aria-labelledby={`showcase-tab-${active.id}`}
            tabIndex={0}
            initial={{ opacity: 0.4, scale: 0.995 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.4, scale: 0.995 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full focus:outline-none"
          >
            <Image
              src={active.src}
              alt={
                locale === "fr"
                  ? active.altFr
                  : locale === "ru"
                    ? active.altRu
                    : active.altEn
              }
              width={1440}
              height={900}
              priority
              className="w-full h-full object-cover block"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
