"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RAIN_LINKS, useLanguage } from "@/lib/i18n";

export default function ChangelogPage() {
  const { t } = useLanguage();

  return (
    <>
      <Navbar />
      <main className="flex-1 px-4 sm:px-6 py-12 sm:py-20 md:py-24">
        <div className="mx-auto max-w-3xl">
          <div>
            <Link
              href="/"
              className="mb-5 inline-flex items-center gap-1.5 py-1 text-[13px] font-mono text-[#9aa3b2] hover:text-[#f2f4f7] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Rain</span>
            </Link>
          </div>
          <span className="inline-block text-[12px] font-mono text-[#b8cde4] tracking-wide">
            {t.changelogPage.tag}
          </span>
          <h1 className="mt-2.5 sm:mt-3 text-[30px] sm:text-[42px] md:text-[48px] font-semibold tracking-[-0.03em] leading-[1.1] sm:leading-[1.08] text-[#f2f4f7]">
            {t.changelogPage.heading}
          </h1>
          <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-[#9aa3b2]">
            {t.changelogPage.subtitle}
          </p>

          <div className="mt-10 sm:mt-14 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {t.changelogPage.releases.map((release, idx) => (
              <article key={release.version} className="py-8 sm:py-10 space-y-4 sm:space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span className="font-mono text-[14px] font-medium text-[#f2f4f7]">
                      {release.version}
                    </span>
                    {idx === 0 && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#b8cde4] text-[#0b0d10] text-[11px] font-mono font-medium">
                        {t.changelogPage.latestBadge}
                      </span>
                    )}
                  </div>
                  <span className="text-[12px] font-mono text-[#5f6878]">{release.date}</span>
                </div>

                <h2 className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-[#f2f4f7]">
                  {release.title}
                </h2>

                <ul className="space-y-2 text-[14px] leading-[1.6] text-[#9aa3b2]">
                  {release.notes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1 h-1 rounded-full bg-[#b8cde4] shrink-0" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-1">
                  <a
                    href={`${RAIN_LINKS.releases}/tag/${release.version}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 py-1 text-[13px] font-mono text-[#b8cde4] hover:text-[#cdddf0] transition-colors"
                  >
                    <span>{t.changelogPage.viewOnGithub}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
