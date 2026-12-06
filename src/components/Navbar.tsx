"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";

function GithubIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
import { RAIN_LINKS, useLanguage } from "@/lib/i18n";

export function RainMark({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <g transform="rotate(14 12 12)">
        <rect x="2.2" y="8.6" width="2.7" height="5.6" rx="1.35" />
        <rect x="6.4" y="5.8" width="2.7" height="10.8" rx="1.35" />
        <rect x="10.6" y="2.4" width="2.7" height="19.2" rx="1.35" />
        <rect x="14.8" y="6.8" width="2.7" height="10.8" rx="1.35" />
        <rect x="19.0" y="9.8" width="2.7" height="5.6" rx="1.35" />
      </g>
    </svg>
  );
}

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<"features" | "install" | null>(null);

  React.useEffect(() => {
    if (pathname !== "/") return;

    const ids = ["features", "install"] as const;
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        }
        if (window.scrollY < 200) {
          setActiveSection(null);
        } else if (visible.has("install")) {
          setActiveSection("install");
        } else if (visible.has("features")) {
          setActiveSection("features");
        } else {
          setActiveSection(null);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: 0 }
    );

    for (const el of elements) observer.observe(el);

    const onScroll = () => {
      if (window.scrollY < 200) setActiveSection(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    {
      href: "/#features",
      label: t.nav.features,
      active: pathname === "/" && activeSection === "features",
    },
    {
      href: "/#install",
      label: t.nav.install,
      active: pathname === "/" && activeSection === "install",
    },
    { href: "/changelog", label: t.nav.changelog, active: pathname === "/changelog" },
    { href: "/faq", label: t.nav.faq, active: pathname === "/faq" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full pt-3 sm:pt-4 px-3 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary"
        className="mx-auto max-w-6xl flex items-center justify-between gap-2 pointer-events-auto"
      >
        {/* Left brand pill */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 sm:gap-2.5 h-11 sm:h-10 px-3.5 sm:px-4 rounded-full bg-[#111419]/85 backdrop-blur-md border border-white/[0.08] text-[#f2f4f7] hover:border-white/[0.16] transition-colors shrink-0"
        >
          <RainMark className="w-4 h-4 text-[#b8cde4]" />
          <span className="text-[14px] font-medium tracking-[-0.01em]">Rain</span>
        </Link>

        {/* Center segmented navigation pill */}
        <div className="hidden lg:flex items-center h-10 p-1 rounded-full bg-[#111419]/85 backdrop-blur-md border border-white/[0.08]">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative px-3.5 py-1.5 text-[13px] rounded-full transition-colors ${
                item.active
                  ? "text-[#f2f4f7]"
                  : "text-[#9aa3b2] hover:text-[#f2f4f7]"
              }`}
            >
              {item.active && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-white/[0.08] -z-10"
                />
              )}
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right utility & CTA pills */}
        <div className="flex items-center gap-2">
          <a
            href={RAIN_LINKS.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-[#111419]/85 backdrop-blur-md border border-white/[0.08] text-[13px] text-[#9aa3b2] hover:text-[#f2f4f7] hover:border-white/[0.16] transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>{t.nav.github}</span>
          </a>

          {/* Language toggle pill */}
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center h-11 sm:h-10 p-1 rounded-full bg-[#111419]/85 backdrop-blur-md border border-white/[0.08]"
          >
            {(["fr", "en", "ru"] as const).map((code) => {
              const selected = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={selected}
                  className={`h-full inline-flex items-center justify-center px-2.5 rounded-full text-[12px] font-mono uppercase transition-colors cursor-pointer ${
                    selected
                      ? "bg-white/[0.12] text-[#f2f4f7]"
                      : "text-[#5f6878] hover:text-[#9aa3b2]"
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          {/* Primary flat Download pill */}
          <a
            href={RAIN_LINKS.download}
            className="hidden sm:inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#b8cde4] hover:bg-[#cdddf0] text-[#0b0d10] text-[13px] font-medium tracking-[-0.01em] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.nav.download}</span>
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#111419]/85 backdrop-blur-md border border-white/[0.08] text-[#f2f4f7] hover:border-white/[0.16] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden mx-auto max-w-6xl mt-2 p-3 rounded-2xl bg-[#111419]/95 backdrop-blur-xl border border-white/[0.08] pointer-events-auto"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={item.active ? "page" : undefined}
                  className={`min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[14px] transition-colors ${
                    item.active
                      ? "bg-white/[0.08] text-[#f2f4f7] font-medium"
                      : "text-[#9aa3b2] hover:text-[#f2f4f7] hover:bg-white/[0.04]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#b8cde4]" />
                  )}
                </Link>
              ))}
              <div className="sm:hidden h-px bg-white/[0.08] my-2" />
              <div className="sm:hidden flex flex-col gap-2">
                <a
                  href={RAIN_LINKS.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-full border border-white/[0.1] bg-white/[0.03] text-[#f2f4f7] text-[13px] font-medium hover:border-white/[0.2] transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>{t.nav.github}</span>
                </a>
                <a
                  href={RAIN_LINKS.download}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-full bg-[#b8cde4] hover:bg-[#cdddf0] text-[#0b0d10] text-[13px] font-medium transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.hero.ctaDownload}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
