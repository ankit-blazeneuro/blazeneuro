"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const TARGET_LETTERS = "BLAZENEURO";
const DIGIT_POOL = "0123456789";
const LETTER_POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const HOLD_LETTERS_MS = 1600;
const HOLD_NUMBERS_MS = 1400;
const MORPH_DURATION_MS = 900;

function randomNumericString(length: number): string {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += DIGIT_POOL[Math.floor(Math.random() * DIGIT_POOL.length)];
  }
  return out;
}

/**
 * Lightweight centered monospace text that continuously morphs between letters and numbers.
 */
export function HeroMorphText({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(TARGET_LETTERS);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      return;
    }

    let isVisible = true;
    let rafId = 0;
    let timerId = 0;
    let phase: "hold-letters" | "to-numbers" | "hold-numbers" | "to-letters" =
      "hold-letters";
    let phaseStart = performance.now();
    let targetNumbers = randomNumericString(TARGET_LETTERS.length);
    let lastFrameText = TARGET_LETTERS;

    const cancelTimers = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (timerId) {
        window.clearTimeout(timerId);
        timerId = 0;
      }
    };

    const scheduleHold = (delay: number, nextPhase: "to-numbers" | "to-letters") => {
      timerId = window.setTimeout(() => {
        timerId = 0;
        if (!isVisible || document.hidden) return;
        phase = nextPhase;
        if (nextPhase === "to-numbers") {
          targetNumbers = randomNumericString(TARGET_LETTERS.length);
        }
        phaseStart = performance.now();
        rafId = window.requestAnimationFrame(step);
      }, delay);
    };

    const step = (now: number) => {
      rafId = 0;
      if (!isVisible || document.hidden || motionQuery.matches) return;

      const progress = Math.min(1, (now - phaseStart) / MORPH_DURATION_MS);
      const from = phase === "to-numbers" ? TARGET_LETTERS : targetNumbers;
      const to = phase === "to-numbers" ? targetNumbers : TARGET_LETTERS;
      const pool = phase === "to-numbers" ? DIGIT_POOL : LETTER_POOL;
      const len = to.length;

      let next = "";
      for (let i = 0; i < len; i++) {
        // Stagger each character left-to-right across the morph window.
        const charStart = (i / len) * 0.45;
        const charProgress = Math.max(
          0,
          Math.min(1, (progress - charStart) / 0.55)
        );
        if (charProgress >= 1) {
          next += to[i];
        } else if (charProgress <= 0) {
          next += from[i];
        } else {
          next += pool[Math.floor(Math.random() * pool.length)];
        }
      }

      if (next !== lastFrameText) {
        lastFrameText = next;
        setDisplay(next);
      }

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        if (phase === "to-numbers") {
          phase = "hold-numbers";
          scheduleHold(HOLD_NUMBERS_MS, "to-letters");
        } else {
          phase = "hold-letters";
          scheduleHold(HOLD_LETTERS_MS, "to-numbers");
        }
      }
    };

    const startCycle = () => {
      cancelTimers();
      if (!isVisible || document.hidden || motionQuery.matches) return;
      if (phase === "hold-letters") {
        scheduleHold(HOLD_LETTERS_MS, "to-numbers");
      } else if (phase === "hold-numbers") {
        scheduleHold(HOLD_NUMBERS_MS, "to-letters");
      } else {
        phaseStart = performance.now();
        rafId = window.requestAnimationFrame(step);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startCycle();
        } else {
          cancelTimers();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(el);

    const handleVisibility = () => {
      if (document.hidden) {
        cancelTimers();
      } else {
        startCycle();
      }
    };

    const handleMotionChange = () => {
      cancelTimers();
      if (motionQuery.matches) {
        lastFrameText = TARGET_LETTERS;
        setDisplay(TARGET_LETTERS);
      } else {
        phase = "hold-letters";
        startCycle();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);

    startCycle();

    return () => {
      cancelTimers();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "pointer-events-none flex items-center justify-center select-none",
        className
      )}
    >
      <div
        className="px-10 py-5 sm:px-14 sm:py-7"
        style={{
          backgroundImage:
            "radial-gradient(ellipse closest-side at center, var(--shader-bg) 0%, var(--shader-bg) 48%, transparent 100%)",
        }}
      >
        <span className="hero-spark-shimmer-text font-mono text-xl font-medium tracking-[0.26em] uppercase sm:text-2xl md:text-3xl lg:text-4xl">
          {display}
        </span>
      </div>
    </div>
  );
}
