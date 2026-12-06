"use client";

import React from "react";
import Link from "next/link";
import { RAIN_LINKS, useLanguage } from "@/lib/i18n";
import { RainMark } from "./Navbar";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-auto border-t border-white/[0.08] bg-[#090b0e] px-4 sm:px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-8 md:gap-10 pb-10 sm:pb-12 border-b border-white/[0.08]">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-5 space-y-3 sm:space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[#f2f4f7]">
              <RainMark className="w-4 h-4 text-[#b8cde4]" />
              <span className="text-[15px] font-semibold tracking-[-0.01em]">Rain</span>
            </Link>
            <p className="text-[13px] leading-[1.6] text-[#9aa3b2] max-w-xs">
              {t.footer.tagline}
            </p>
          </div>

          {/* Product column */}
          <div className="col-span-1 md:col-span-2 space-y-2.5 sm:space-y-3">
            <div className="text-[12px] font-mono text-[#5f6878] uppercase tracking-wider">
              {t.footer.product}
            </div>
            <ul className="space-y-1.5 md:space-y-2 text-[13px] text-[#9aa3b2]">
              <li>
                <Link href="/#features" className="inline-block py-1 md:py-0 hover:text-[#f2f4f7] transition-colors">
                  {t.nav.features}
                </Link>
              </li>
              <li>
                <Link href="/#install" className="inline-block py-1 md:py-0 hover:text-[#f2f4f7] transition-colors">
                  {t.nav.install}
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="inline-block py-1 md:py-0 hover:text-[#f2f4f7] transition-colors">
                  {t.nav.changelog}
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources column */}
          <div className="col-span-1 md:col-span-3 space-y-2.5 sm:space-y-3">
            <div className="text-[12px] font-mono text-[#5f6878] uppercase tracking-wider">
              {t.footer.resources}
            </div>
            <ul className="space-y-1.5 md:space-y-2 text-[13px] text-[#9aa3b2]">
              <li>
                <Link href="/faq" className="inline-block py-1 md:py-0 hover:text-[#f2f4f7] transition-colors">
                  {t.nav.faq}
                </Link>
              </li>
              <li>
                <a
                  href={RAIN_LINKS.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 md:py-0 hover:text-[#f2f4f7] transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={RAIN_LINKS.releases}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 md:py-0 hover:text-[#f2f4f7] transition-colors"
                >
                  Releases
                </a>
              </li>
              <li>
                <a href={RAIN_LINKS.download} className="inline-block py-1 md:py-0 hover:text-[#f2f4f7] transition-colors">
                  RainSetup.exe
                </a>
              </li>
            </ul>
          </div>

          {/* Project / Credits column */}
          <div className="col-span-2 md:col-span-2 space-y-2.5 sm:space-y-3">
            <div className="text-[12px] font-mono text-[#5f6878] uppercase tracking-wider">
              {t.footer.credits}
            </div>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-1.5 md:block md:space-y-2 text-[13px] text-[#9aa3b2]">
              <li>
                <a
                  href={RAIN_LINKS.author}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 md:py-0 hover:text-[#f2f4f7] transition-colors"
                >
                  NeiZ
                </a>
              </li>
              <li className="text-[#5f6878] py-1 md:py-0">{t.footer.license}</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 sm:pt-8 flex flex-wrap items-center justify-between gap-4 text-[12px] font-mono text-[#5f6878]">
          <span>{t.footer.creditsNote}</span>
          <a
            href={RAIN_LINKS.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rain on GitHub"
            className="p-2 -m-2 text-[#9aa3b2] hover:text-[#f2f4f7] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
