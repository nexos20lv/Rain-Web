"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import type { LatestReleaseSummary } from "@/lib/github";
import { RAIN_LINKS, useLanguage } from "@/lib/i18n";
import { AppShowcase } from "./AppShowcase";
import { TypewriterCycle, TypewriterOnce } from "./TypewriterText";

const TICKER_PHRASES = {
  en: [
    "Now playing · lyrics synced to the millisecond.",
    "FLAC, ALAC, WAV & Opus · pure local playback.",
    "Zero ads, zero accounts, quiet by design.",
  ],
  fr: [
    "Lecture en cours · paroles calées au millimètre.",
    "FLAC, ALAC, WAV & Opus · lecture locale pure.",
    "Zéro pub, zéro compte, pensé pour durer.",
  ],
  ru: [
    "Сейчас играет · тексты с точностью до миллисекунды.",
    "FLAC, ALAC, WAV и Opus · чистое локальное воспроизведение.",
    "Без рекламы и аккаунтов · создано для музыки.",
  ],
} as const;

export function Hero({
  hasHeroScreenshot,
  latestRelease,
}: {
  hasHeroScreenshot: boolean;
  latestRelease?: LatestReleaseSummary;
}) {
  const { locale, t } = useLanguage();
  const releaseLabel = latestRelease
    ? `${latestRelease.tag} · Windows 10 / 11`
    : t.hero.releasePill;
  const downloadUrl = latestRelease?.downloadUrl ?? RAIN_LINKS.download;
  const sizeUnit = locale === "fr" ? "Mo" : locale === "ru" ? "МБ" : "MB";
  const sizeLabel = latestRelease ? `${latestRelease.sizeMb} ${sizeUnit}` : t.hero.ctaSize;

  return (
    <section className="relative pt-12 sm:pt-24 pb-16 sm:pb-28 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/changelog"
            className="inline-flex items-center gap-2 max-w-full px-3 py-1.5 sm:py-1 rounded-full border border-white/[0.08] bg-[#111419] text-[11px] sm:text-[12px] font-mono text-[#9aa3b2] hover:text-[#f2f4f7] hover:border-white/[0.16] transition-colors"
          >
            <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-[#b8cde4]" />
            <span className="truncate">{releaseLabel}</span>
            <ArrowUpRight className="w-3 h-3 shrink-0 text-[#5f6878]" />
          </Link>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 sm:mt-7 text-[32px] sm:text-[56px] lg:text-[68px] font-semibold tracking-[-0.035em] leading-[1.08] sm:leading-[1.03] text-[#f2f4f7]"
        >
          {t.hero.titleLine1}
          <br />
          <TypewriterOnce
            key={`${locale}-title`}
            text={t.hero.titleLine2}
            className="text-[#9aa3b2]"
          />
        </motion.h1>

        {/* Live typing musical status line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mt-4 min-h-[2.625rem] sm:min-h-[1.5rem] flex items-center justify-center px-2 text-[12px] sm:text-[13px] leading-[1.4] font-mono text-[#b8cde4]/90"
        >
          <TypewriterCycle key={`${locale}-ticker`} phrases={TICKER_PHRASES[locale]} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 sm:mt-6 mx-auto max-w-2xl text-[15px] sm:text-[18px] leading-[1.6] text-[#9aa3b2]"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-xs sm:max-w-none mx-auto"
        >
          <motion.a
            href={downloadUrl}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="inline-flex items-center justify-center gap-2.5 h-12 sm:h-11 px-5 sm:px-6 rounded-full bg-[#b8cde4] hover:bg-[#cdddf0] text-[#0b0d10] text-[14px] font-medium tracking-[-0.01em] transition-colors"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span className="whitespace-nowrap">{t.hero.ctaDownload}</span>
            <span className="text-[12px] font-mono text-[#0b0d10]/65 pl-1.5 border-l border-[#0b0d10]/15 whitespace-nowrap">
              {sizeLabel}
            </span>
          </motion.a>

          <motion.a
            href={RAIN_LINKS.repo}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="inline-flex items-center justify-center gap-1.5 h-12 sm:h-11 px-5 rounded-full border border-white/[0.1] bg-[#111419]/90 hover:border-white/[0.2] text-[#f2f4f7] text-[14px] font-medium transition-colors"
          >
            <span>{t.hero.ctaGithub}</span>
            <ArrowUpRight className="w-4 h-4 text-[#9aa3b2] shrink-0" />
          </motion.a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="mt-4 text-[12px] font-mono text-[#5f6878]"
        >
          {t.hero.metaLine}
        </motion.p>
      </div>

      <AppShowcase hasHeroScreenshot={hasHeroScreenshot} />
    </section>
  );
}
