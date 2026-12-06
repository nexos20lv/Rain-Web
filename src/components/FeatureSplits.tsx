"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function FeatureSplits() {
  const { t } = useLanguage();

  return (
    <section id="features" className="scroll-mt-20 border-t border-white/[0.08] px-4 sm:px-6 py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <div className="max-w-2xl">
          <span className="inline-block text-[12px] font-mono text-[#b8cde4] tracking-wide">
            {t.features.tag}
          </span>
          <h2 className="mt-2.5 sm:mt-3 text-[26px] sm:text-[36px] md:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] sm:leading-[1.1] text-[#f2f4f7]">
            {t.features.heading}
          </h2>
          <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#9aa3b2]">
            {t.features.subtitle}
          </p>
        </div>

        {/* 1px hairline-separated editorial splits */}
        <div className="mt-10 sm:mt-16 md:mt-20 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {/* 01 / LYRICS */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="py-10 sm:py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center"
          >
            <div className="lg:col-span-5 space-y-3 sm:space-y-4">
              <div className="text-[11px] font-mono tracking-wider text-[#5f6878]">
                {t.features.lyrics.index}
              </div>
              <h3 className="text-[22px] sm:text-[26px] md:text-[28px] font-semibold tracking-[-0.025em] leading-[1.18] text-[#f2f4f7]">
                {t.features.lyrics.title}
              </h3>
              <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#9aa3b2]">
                {t.features.lyrics.body}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl sm:rounded-2xl border border-white/[0.1] bg-[#0e1116] overflow-hidden shadow-[0_20px_60px_-20px_rgba(0,0,0,0.75)]">
                <Image
                  src="/images/rain-lyrics.jpg"
                  alt="Rain synced lyrics fullscreen view"
                  width={1200}
                  height={750}
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </motion.div>

          {/* 02 / SYSTEM */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="py-10 sm:py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center"
          >
            <div className="lg:col-span-7 order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {/* Discord Rich Presence */}
              <div className="rounded-xl sm:rounded-2xl border border-white/[0.08] bg-[#111419] p-4 sm:p-5 flex flex-col justify-center gap-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#5f6878]">
                  Discord Rich Presence
                </div>
                <div className="rounded-lg sm:rounded-xl overflow-hidden border border-white/[0.06]">
                  <Image
                    src="/images/rain-rpc.png"
                    alt="Rain Discord Rich Presence card"
                    width={420}
                    height={140}
                    className="w-full h-auto block"
                  />
                </div>
              </div>

              {/* Background Updater + Languages */}
              <div className="rounded-xl sm:rounded-2xl border border-white/[0.08] bg-[#111419] p-4 sm:p-5 flex flex-col justify-between gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12px] font-mono text-[#f2f4f7]">
                    {t.features.integration.updateTitle}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#b8cde4] shrink-0">
                    <RefreshCw className="w-3 h-3" />
                    {t.features.integration.updateAction}
                  </span>
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-white/[0.06]">
                  {["FR", "EN", "RU"].map((lang) => (
                    <span
                      key={lang}
                      className="px-2.5 py-1 rounded-md border border-white/[0.08] bg-white/[0.03] text-[11px] font-mono text-[#9aa3b2]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-3 sm:space-y-4">
              <div className="text-[11px] font-mono tracking-wider text-[#5f6878]">
                {t.features.integration.index}
              </div>
              <h3 className="text-[22px] sm:text-[26px] md:text-[28px] font-semibold tracking-[-0.025em] leading-[1.18] text-[#f2f4f7]">
                {t.features.integration.title}
              </h3>
              <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#9aa3b2]">
                {t.features.integration.body}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
