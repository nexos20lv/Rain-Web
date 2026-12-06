"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { FaqAccordion } from "@/components/FaqAccordion";
import { InstallSection } from "@/components/InstallSection";
import { BottomCta } from "@/components/BottomCta";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/i18n";

export default function FaqPage() {
  const { t } = useLanguage();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="px-4 sm:px-6 pt-16 sm:pt-24 pb-10">
          <div className="mx-auto max-w-3xl">
            <span className="inline-block text-[12px] font-mono text-[#b8cde4] tracking-wide">
              {t.faqPage.tag}
            </span>
            <h1 className="mt-3 text-[36px] sm:text-[48px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#f2f4f7]">
              {t.faqPage.heading}
            </h1>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#9aa3b2]">
              {t.faqPage.subtitle}
            </p>
          </div>
        </section>

        <FaqAccordion showViewAll={false} hideHeader />
        <InstallSection />
        <BottomCta />
      </main>
      <Footer />
    </>
  );
}
