"use client";

import { useLayoutEffect, useRef } from "react";

const LABEL_TEXT = "Connecting Neurons";
const MIN_FONT_PX = 6;
const MAX_FONT_PX = 40;
const DEFAULT_TRACKING_EM = 0.28;

/** Renders the hero "Connecting Neurons" label, matching the adjacent shader height on sm+ viewports. */
export function HeroConnectingLabel() {
  const rootRef = useRef<HTMLDivElement>(null);
  const desktopWrapperRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const wrapper = desktopWrapperRef.current;
    const spacer = spacerRef.current;
    const textEl = textRef.current;
    if (!root || !wrapper || !spacer || !textEl) return;

    const shaderEl =
      (root.parentElement?.querySelector(
        ".hero-shader-box"
      ) as HTMLElement | null) ??
      (root.previousElementSibling as HTMLElement | null);
    if (!shaderEl) return;

    let cancelled = false;

    const fitText = () => {
      if (cancelled) return;
      const targetH = Math.round(shaderEl.getBoundingClientRect().height);
      if (targetH <= 0) return;

      textEl.style.fontSize = "24px";
      textEl.style.letterSpacing = `${DEFAULT_TRACKING_EM}em`;
      const refSpan = textEl.getBoundingClientRect().height;
      if (refSpan <= 0) return;

      const idealFontPx = 24 * (targetH / refSpan);
      const clampedFontPx = Math.min(
        MAX_FONT_PX,
        Math.max(MIN_FONT_PX, idealFontPx)
      );

      textEl.style.fontSize = `${clampedFontPx.toFixed(2)}px`;

      if (Math.abs(idealFontPx - clampedFontPx) > 0.05) {
        textEl.style.letterSpacing = "0em";
        const baseGlyphSpan = textEl.getBoundingClientRect().height;
        const gapCount = Math.max(1, LABEL_TEXT.length - 1);
        const extraPx = Math.max(0, targetH - baseGlyphSpan);
        const spacingEm = Math.max(
          0.02,
          extraPx / (gapCount * clampedFontPx)
        );
        textEl.style.letterSpacing = `${spacingEm.toFixed(4)}em`;
      }

      wrapper.style.height = `${targetH}px`;
      spacer.style.fontSize = `${clampedFontPx.toFixed(2)}px`;
    };

    fitText();

    const resizeObserver = new ResizeObserver(fitText);
    resizeObserver.observe(shaderEl);

    document.fonts?.ready.then(() => {
      if (!cancelled) fitText();
    });

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="flex shrink-0 items-center justify-center sm:self-center"
    >
      <span className="font-heading text-base font-semibold tracking-[0.36em] whitespace-nowrap text-white/90 uppercase sm:hidden">
        {LABEL_TEXT}
      </span>
      <div
        ref={desktopWrapperRef}
        className="relative hidden sm:flex sm:items-center sm:justify-center"
      >
        <span
          ref={spacerRef}
          aria-hidden="true"
          className="font-heading invisible block h-0 overflow-hidden leading-none font-semibold [writing-mode:vertical-rl] select-none"
          style={{ fontSize: "20px" }}
        >
          M
        </span>
        <span
          ref={textRef}
          className="font-heading absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 leading-none font-semibold whitespace-nowrap text-foreground uppercase [writing-mode:vertical-rl]"
          style={{ fontSize: "20px", letterSpacing: `${DEFAULT_TRACKING_EM}em` }}
        >
          {LABEL_TEXT}
        </span>
      </div>
    </div>
  );
}
