"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

export function TypewriterCycle({
  phrases,
  typingSpeed = 38,
  deletingSpeed = 20,
  pauseMs = 2200,
  className = "",
}: {
  phrases: readonly string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  className?: string;
}) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const current = phrases[phraseIdx % phrases.length] ?? "";

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    let timeoutId: number;

    if (!deleting && charCount < current.length) {
      timeoutId = window.setTimeout(() => setCharCount((c) => c + 1), typingSpeed);
    } else if (!deleting && charCount === current.length) {
      timeoutId = window.setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && charCount > 0) {
      timeoutId = window.setTimeout(() => setCharCount((c) => c - 1), deletingSpeed);
    } else {
      timeoutId = window.setTimeout(() => {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % phrases.length);
      }, 260);
    }

    return () => window.clearTimeout(timeoutId);
  }, [
    charCount,
    deleting,
    current.length,
    phrases.length,
    typingSpeed,
    deletingSpeed,
    pauseMs,
    reducedMotion,
  ]);

  const staticText = phrases[0] ?? "";
  const visibleText = reducedMotion ? staticText : current.slice(0, charCount);

  return (
    <span className={className}>
      <span className="sr-only">{staticText}</span>
      <span aria-hidden="true">
        <span>{visibleText}</span>
        {!reducedMotion && (
          <span className="inline-block w-[1.5px] h-[1em] align-[-0.14em] ml-0.5 bg-[#b8cde4] animate-pulse" />
        )}
      </span>
    </span>
  );
}

export function TypewriterOnce({
  text,
  delayMs = 220,
  speedMs = 34,
  className = "",
}: {
  text: string;
  delayMs?: number;
  speedMs?: number;
  className?: string;
}) {
  const [count, setCount] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    let intervalId: number | undefined;
    const startTimeout = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            if (intervalId) window.clearInterval(intervalId);
            return c;
          }
          return c + 1;
        });
      }, speedMs);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimeout);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [text, delayMs, speedMs, reducedMotion]);

  const done = reducedMotion || count >= text.length;
  const visibleText = reducedMotion ? text : text.slice(0, count);

  return (
    <span className={`relative inline-block ${className}`}>
      <span className="sr-only">{text}</span>
      {/* Reserve final bounding box so wrapping never causes vertical or horizontal layout shift */}
      <span className="invisible" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0" aria-hidden="true">
        <span>{visibleText}</span>
        {!done && (
          <span className="inline-block w-[2px] h-[0.85em] align-[-0.08em] ml-1 bg-[#b8cde4] animate-pulse" />
        )}
      </span>
    </span>
  );
}
