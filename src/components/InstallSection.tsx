"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, ShieldAlert, ShieldCheck } from "lucide-react";
import type { LatestReleaseSummary } from "@/lib/github";
import { useLanguage } from "@/lib/i18n";

export function InstallSection({
  latestRelease,
}: {
  latestRelease?: LatestReleaseSummary;
}) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const sha256 =
    latestRelease?.sha256 ??
    "543cfa498d0fee4f9e475f5e02e8bcdd5ab5c535a2f0da617f13ed3cb6b9db82";
  const tag = latestRelease?.tag ?? "v2.0.0-alpha.2";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sha256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="install" className="scroll-mt-20 px-4 sm:px-6 py-14 sm:py-20 md:py-28 border-t border-white/[0.08]">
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
          <h2 className="mt-2.5 sm:mt-3 text-[26px] sm:text-[36px] md:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] sm:leading-[1.1] text-[#f2f4f7]">
            {t.install.heading}
          </h2>
          <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#9aa3b2]">
            {t.install.subtitle}
          </p>
        </motion.div>

        <div className="mt-9 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.08] rounded-xl sm:rounded-2xl overflow-hidden border border-white/[0.08]">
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
              className="bg-[#0e1116]/95 hover:bg-[#12161d] transition-colors p-5 sm:p-6 md:p-7 space-y-2.5 sm:space-y-3"
            >
              <div className="text-[12px] font-mono text-[#b8cde4]">{step.num}</div>
              <h3 className="text-[16.5px] sm:text-[17px] font-semibold tracking-[-0.015em] text-[#f2f4f7]">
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
          className="mt-5 sm:mt-6 rounded-xl border border-white/[0.08] bg-[#111419]/90 backdrop-blur-sm px-4 py-3.5 sm:px-5 sm:py-4 flex items-start gap-3 sm:gap-3.5"
        >
          <ShieldAlert className="w-4 h-4 text-[#b8cde4] mt-0.5 shrink-0" />
          <div className="text-[13px] leading-[1.55] text-[#9aa3b2]">
            <span className="font-medium text-[#f2f4f7]">
              {t.install.smartscreenTitle}{" "}
            </span>
            {t.install.smartscreenBody}
          </div>
        </motion.div>

        {/* Installer SHA-256 & VirusTotal verification */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 rounded-xl border border-white/[0.08] bg-[#0e1116]/95 px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[12px] font-mono text-[#9aa3b2]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#b8cde4] shrink-0" />
              <span className="text-[#f2f4f7] font-medium">{t.install.checksumLabel}</span>
              <span className="text-[#5f6878]">· RainSetup.exe ({tag})</span>
            </div>
            <p className="font-mono text-[11.5px] sm:text-[12px] text-[#5f6878] break-all select-all">
              {sha256}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-white/[0.1] bg-[#111419] hover:border-white/[0.2] text-[12px] font-mono text-[#f2f4f7] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#b8cde4]" />
                  <span className="text-[#b8cde4]">{t.install.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#9aa3b2]" />
                  <span>{t.install.copy}</span>
                </>
              )}
            </button>

            <a
              href={`https://www.virustotal.com/gui/file/${sha256}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 h-9 px-3 rounded-full border border-white/[0.1] bg-[#111419] hover:border-white/[0.2] text-[12px] font-mono text-[#b8cde4] hover:text-[#cdddf0] transition-colors"
            >
              <span>{t.install.virustotal}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
