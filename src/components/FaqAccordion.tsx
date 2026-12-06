"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function FaqAccordion({
  showViewAll = true,
  hideHeader = false,
}: {
  showViewAll?: boolean;
  hideHeader?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="faq-heading"
      className={`rain-faq px-4 sm:px-6 ${
        hideHeader
          ? "pt-2 pb-14 sm:pt-4 sm:pb-20 md:pb-28"
          : "py-14 sm:py-20 md:py-28 border-t border-white/[0.08]"
      }`}
    >
      <div className="mx-auto max-w-3xl">
        {!hideHeader && (
          <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
            <div>
              <span className="inline-block text-[12px] font-mono text-[#b8cde4] tracking-wide">
                {t.faq.tag}
              </span>
              <h2
                id="faq-heading"
                className="mt-2.5 sm:mt-3 text-[26px] sm:text-[36px] md:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12] sm:leading-[1.1] text-[#f2f4f7]"
              >
                {t.faq.heading}
              </h2>
            </div>

            {showViewAll && (
              <Link
                href="/faq"
                className="inline-flex items-center gap-1.5 min-h-[40px] py-1 text-[13px] font-mono text-[#9aa3b2] hover:text-[#f2f4f7] transition-colors"
              >
                <span>{t.faq.viewAll}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        )}

        {/* Semantic native <details>/<summary> per Modern Web Guidance */}
        <div className={`${hideHeader ? "" : "mt-8 sm:mt-10"} divide-y divide-white/[0.08] border-y border-white/[0.08]`}>
          {t.faq.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex items-center justify-between gap-4 py-4 sm:py-5 min-h-[48px] text-[15px] sm:text-[16px] font-medium leading-[1.45] text-[#f2f4f7] hover:text-[#b8cde4] transition-colors">
                <span>{item.q}</span>
                <ChevronDown className="faq-chevron w-4 h-4 text-[#5f6878] shrink-0 transition-transform duration-200" />
              </summary>
              <p className="pb-4 sm:pb-5 pr-4 sm:pr-8 text-[14px] leading-[1.65] text-[#9aa3b2]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
