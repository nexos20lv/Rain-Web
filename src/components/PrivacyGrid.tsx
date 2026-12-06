"use client";

import React from "react";
import { motion } from "framer-motion";
import { AudioLines, Ban, Code2, HardDrive, RefreshCw, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const ICONS = [ShieldCheck, Ban, HardDrive, RefreshCw, AudioLines, Code2];

export function PrivacyGrid() {
  const { t } = useLanguage();

  return (
    <section className="px-4 sm:px-6 py-14 sm:py-20 md:py-28 border-t border-white/[0.08]">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-block text-[12px] font-mono text-[#b8cde4] tracking-wide">
            {t.privacy.tag}
          </span>
          <h2 className="mt-2.5 sm:mt-3 text-[26px] sm:text-[36px] md:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] sm:leading-[1.1] text-[#f2f4f7]">
            {t.privacy.heading}
          </h2>
          <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#9aa3b2]">
            {t.privacy.subtitle}
          </p>
        </motion.div>

        {/* Borderless 2x3 architectural grid inspired by Liner */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 sm:gap-x-8 lg:gap-x-10 gap-y-7 sm:gap-y-10">
          {t.privacy.items.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -2 }}
                className="group space-y-2 sm:space-y-2.5"
              >
                <Icon
                  className="w-5 h-5 text-[#b8cde4] transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={1.6}
                />
                <h3 className="text-[15.5px] sm:text-[16px] font-semibold tracking-[-0.015em] text-[#f2f4f7]">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#9aa3b2]">
                  {item.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
