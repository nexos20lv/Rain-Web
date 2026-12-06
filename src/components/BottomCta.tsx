"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import type { LatestReleaseSummary } from "@/lib/github";
import { RAIN_LINKS, useLanguage } from "@/lib/i18n";
import { RainMark } from "./Navbar";

export function BottomCta({
  latestRelease,
}: {
  latestRelease?: LatestReleaseSummary;
}) {
  const { locale, t } = useLanguage();
  const downloadUrl = latestRelease?.downloadUrl ?? RAIN_LINKS.download;
  const sizeUnit = locale === "fr" ? "Mo" : locale === "ru" ? "МБ" : "MB";
  const metaLabel = latestRelease
    ? `RainSetup.exe · ${latestRelease.sizeMb} ${sizeUnit}`
    : t.cta.meta;

  return (
    <section className="relative overflow-hidden border-t border-white/[0.08] px-4 sm:px-6 py-16 sm:py-24 md:py-32">
      {/* Subtle breathing watermark mark */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [-6, 6, -6], opacity: [0.025, 0.05, 0.025] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <RainMark className="w-52 h-52 sm:w-72 sm:h-72 md:w-80 md:h-80 text-[#b8cde4]" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-2xl text-center space-y-4 sm:space-y-5"
      >
        <h2 className="text-[30px] sm:text-[44px] md:text-[52px] font-semibold tracking-[-0.035em] leading-[1.08] sm:leading-[1.06] text-[#f2f4f7]">
          {t.cta.heading}
        </h2>
        <p className="text-[15px] sm:text-[17px] text-[#9aa3b2]">{t.cta.subtitle}</p>
        <div className="pt-2 flex flex-col items-center gap-3">
          <motion.a
            href={downloadUrl}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="inline-flex items-center justify-center gap-2.5 h-11 px-6 sm:px-7 rounded-full bg-[#b8cde4] hover:bg-[#cdddf0] text-[#0b0d10] text-[14px] font-medium tracking-[-0.01em] transition-colors max-w-full"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{t.cta.button}</span>
          </motion.a>
          <span className="text-[12px] font-mono text-[#5f6878]">{metaLabel}</span>
        </div>
      </motion.div>
    </section>
  );
}
