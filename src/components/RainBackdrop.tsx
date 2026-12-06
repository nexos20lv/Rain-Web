"use client";

import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface Drop {
  x: number;
  y: number;
  len: number;
  speed: number;
  opacity: number;
  width: number;
  vx: number;
}

interface MusicGlyph {
  x: number;
  y: number;
  symbol: string;
  size: number;
  speedY: number;
  driftPhase: number;
  opacity: number;
}

export function RainBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  // Smooth spring-damped ambient glow following the cursor
  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const glowX = useSpring(rawX, { stiffness: 75, damping: 24, mass: 0.8 });
  const glowY = useSpring(rawY, { stiffness: 75, damping: 24, mass: 0.8 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
      rawX.set(e.clientX - 280);
      rawY.set(e.clientY - 280);
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    const dropCount = width < 768 ? 48 : 95;
    const baseAngle = 0.24; // ~14deg slant matching the Rain logo

    const drops: Drop[] = Array.from({ length: dropCount }, () => {
      const depth = Math.random();
      return {
        x: Math.random() * (width + 200) - 100,
        y: Math.random() * height,
        len: 14 + depth * 28,
        speed: 4.5 + depth * 7.5,
        opacity: 0.05 + depth * 0.14,
        width: 0.7 + depth * 0.6,
        vx: 0,
      };
    });

    const symbols = ["♪", "♫", "♩"];
    const glyphCount = width < 768 ? 7 : 14;
    const glyphs: MusicGlyph[] = Array.from({ length: glyphCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      symbol: symbols[i % symbols.length],
      size: 13 + Math.random() * 10,
      speedY: 0.25 + Math.random() * 0.35,
      driftPhase: Math.random() * Math.PI * 2,
      opacity: 0.04 + Math.random() * 0.06,
    }));

    const barCount = width < 768 ? 36 : 72;
    let time = 0;

    const drawFrame = () => {
      time += 0.025;
      ctx.clearRect(0, 0, width, height);
      const pointer = pointerRef.current;
      const influenceRadius = 150;

      // 1. Subtle bottom audio spectrum reactive to cursor X
      const barSpacing = width / barCount;
      const barWidth = Math.max(2, barSpacing * 0.36);
      for (let i = 0; i < barCount; i++) {
        const bx = i * barSpacing + barSpacing * 0.32;
        const wave =
          Math.sin(time * 1.4 + i * 0.28) * 0.5 +
          Math.sin(time * 0.9 - i * 0.16) * 0.5;
        let boost = 0;
        if (!prefersReducedMotion && pointer.active) {
          const distX = Math.abs(bx - pointer.x);
          if (distX < 180) {
            boost = (1 - distX / 180) * 34;
          }
        }
        const bh = 10 + Math.abs(wave) * 26 + boost;
        ctx.fillStyle = boost > 2 ? "rgba(184, 205, 228, 0.11)" : "rgba(184, 205, 228, 0.045)";
        ctx.beginPath();
        ctx.roundRect(bx, height - bh, barWidth, bh + 4, 2);
        ctx.fill();
      }

      // 2. Subtle floating musical glyphs reacting softly to cursor
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const g of glyphs) {
        const swayX = Math.sin(time * 0.7 + g.driftPhase) * 14;
        let gx = g.x + swayX;
        let gOpacity = g.opacity;

        if (!prefersReducedMotion && pointer.active) {
          const dxP = gx - pointer.x;
          const dyP = g.y - pointer.y;
          const d = Math.hypot(dxP, dyP);
          if (d < 160 && d > 1) {
            gx += (dxP / d) * (1 - d / 160) * 16;
            gOpacity = Math.min(0.24, g.opacity + (1 - d / 160) * 0.14);
          }
        }

        ctx.font = `${g.size}px var(--font-geist-sans), sans-serif`;
        ctx.fillStyle = `rgba(184, 205, 228, ${gOpacity})`;
        ctx.fillText(g.symbol, gx, g.y);

        if (!prefersReducedMotion) {
          g.y -= g.speedY;
          if (g.y < -30) {
            g.y = height + 30;
            g.x = Math.random() * width;
          }
        }
      }

      // 3. Slanted rain drops reacting to cursor
      for (const drop of drops) {
        let localOpacity = drop.opacity;

        if (!prefersReducedMotion && pointer.active) {
          const dxPointer = drop.x - pointer.x;
          const dyPointer = drop.y - pointer.y;
          const distSq = dxPointer * dxPointer + dyPointer * dyPointer;

          if (distSq < influenceRadius * influenceRadius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / influenceRadius) * 1.4;
            drop.vx += (dxPointer / dist) * force * 0.45;
            localOpacity = Math.min(0.42, drop.opacity + (1 - dist / influenceRadius) * 0.18);
          }
        }

        drop.vx *= 0.92;

        const effectiveAngle = baseAngle - drop.vx * 0.04;
        const dx = -drop.len * Math.sin(effectiveAngle);
        const dy = drop.len * Math.cos(effectiveAngle);

        const grad = ctx.createLinearGradient(drop.x, drop.y, drop.x + dx, drop.y + dy);
        grad.addColorStop(0, "rgba(184, 205, 228, 0)");
        grad.addColorStop(1, `rgba(184, 205, 228, ${localOpacity})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = drop.width;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + dx, drop.y + dy);
        ctx.stroke();

        if (!prefersReducedMotion) {
          drop.x -= drop.speed * Math.sin(baseAngle) - drop.vx;
          drop.y += drop.speed * Math.cos(baseAngle);

          if (drop.y > height + 40 || drop.x < -120 || drop.x > width + 160) {
            drop.y = -30 - Math.random() * 80;
            drop.x = Math.random() * (width + 220) - 60;
            drop.vx = 0;
          }
        }
      }

      if (!prefersReducedMotion && !document.hidden) {
        animationId = window.requestAnimationFrame(drawFrame);
      } else {
        animationId = 0;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (animationId) {
          window.cancelAnimationFrame(animationId);
          animationId = 0;
        }
      } else if (!prefersReducedMotion && !animationId) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    drawFrame();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [rawX, rawY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle breathing atmospheric mist at top */}
      <motion.div
        animate={{
          opacity: [0.35, 0.55, 0.35],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-32 sm:-top-40 left-1/2 -translate-x-1/2 w-[min(900px,140vw)] h-[360px] sm:h-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(184,205,228,0.10)_0%,rgba(111,143,175,0.03)_45%,transparent_72%)] blur-2xl"
      />

      {/* Cursor-following ambient slate spotlight */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="hidden md:block absolute top-0 left-0 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(184,205,228,0.085)_0%,rgba(111,143,175,0.025)_42%,transparent_70%)] blur-2xl"
      />

      {/* Slanted interactive rain + music spectrum canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
