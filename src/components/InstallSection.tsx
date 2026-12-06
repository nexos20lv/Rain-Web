"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function InstallSection() {
  const { t } = useLanguage();

  return (
    <section id="install" className="scroll-mt-20 px-4 sm:px-6 py-20 sm:py-28 border-t border-white/[0.08]">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-block text-[12px] font-mono text-[#b8cde4] tracking-wide">
            {t.install.tag}
          </span>
          <h2 className="mt-3 text-[30px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#f2f4f7]">
            {t.install.heading}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-[#9aa3b2]">
            {t.install.subtitle}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.08] rounded-2xl overflow-hidden border border-white/[0.08]">
          {t.install.steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-[#0e1116]/95 hover:bg-[#12161d] transition-colors p-6 sm:p-7 space-y-3"
            >
              <div className="text-[12px] font-mono text-[#b8cde4]">{step.num}</div>
              <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f2f4f7]">
                {step.title}
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#9aa3b2]">{step.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Honest SmartScreen callout */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 rounded-xl border border-white/[0.08] bg-[#111419]/90 backdrop-blur-sm px-5 py-4 flex items-start gap-3.5"
        >
          <ShieldAlert className="w-4 h-4 text-[#b8cde4] mt-0.5 shrink-0" />
          <div className="text-[13px] leading-[1.55] text-[#9aa3b2]">
            <span className="font-medium text-[#f2f4f7]">
              {t.install.smartscreenTitle}{" "}
            </span>
            {t.install.smartscreenBody}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
