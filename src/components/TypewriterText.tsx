"use client";

import React, { useEffect, useState } from "react";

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

  const current = phrases[phraseIdx % phrases.length] ?? "";

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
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
  }, [charCount, deleting, current.length, phrases.length, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className={className}>
      <span>{current.slice(0, charCount)}</span>
      <span
        aria-hidden="true"
        className="inline-block w-[1.5px] h-[1em] align-[-0.14em] ml-0.5 bg-[#b8cde4] animate-pulse"
      />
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

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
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
  }, [text, delayMs, speedMs]);

  const done = count >= text.length;

  return (
    <span className={className}>
      <span>{text.slice(0, count)}</span>
      {!done && (
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-[0.85em] align-[-0.08em] ml-1 bg-[#b8cde4] animate-pulse"
        />
      )}
    </span>
  );
}
