"use client";

import { useEffect, useId, useRef } from "react";
import { useTheme } from "next-themes";

interface BinaryDigit {
  px: number;
  py: number;
  fontStr: string;
  clearX: number;
  clearY: number;
  clearW: number;
  clearH: number;
  value: 0 | 1;
  baseAlphaIdx: number;
  nextFlipAt: number;
  flipStartAt: number;
  isFlipping: boolean;
}

interface CutoutGeometry {
  path: string;
  tabW: number;
  tabDrop: number;
  sideInset: number;
  notchTopY: number;
  notchBottomY: number;
}

const FLIP_DURATION_MS = 280;
const ALPHA_STEPS = 20;

function buildDigitLut(rgb: string): string[] {
  return Array.from(
    { length: ALPHA_STEPS + 1 },
    (_, i) => `rgba(${rgb},${(i / ALPHA_STEPS).toFixed(2)})`
  );
}

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildCutoutGeometry(w: number, h: number): CutoutGeometry {
  const cornerR = Math.max(22, Math.min(w * 0.045, h * 0.075, 38));
  const s = cornerR / 38;
  const tabW = Math.max(cornerR * 2 + Math.round(16 * s), w * 0.33);
  const tabDrop = Math.max(16, Math.round(48 * s));
  const uNotchR = Math.max(5, Math.round(12 * s));
  const shelfFilletR = Math.max(10, Math.round(22 * s));
  const uNotchExtra = Math.max(4, Math.round(8 * s));
  const notchCy = h * 0.728;
  const sideNotchR = Math.max(6, Math.round(14 * s));
  const sideFilletR = Math.max(10, Math.round(24 * s));
  const sideFlat = Math.max(2, Math.round(8 * s));

  const canRenderFullShape =
    w >= 240 &&
    h >= 160 &&
    tabW > cornerR * 2 &&
    tabW + uNotchR * 2 + shelfFilletR + cornerR < w &&
    notchCy - sideNotchR - sideFilletR > tabDrop + cornerR &&
    notchCy + sideNotchR + sideFilletR < h - cornerR;

  if (!canRenderFullShape) {
    const r = Math.min(cornerR, w * 0.12, h * 0.15);
    const path = [
      `M 0 ${r}`,
      `A ${r} ${r} 0 0 1 ${r} 0`,
      `L ${w - r} 0`,
      `A ${r} ${r} 0 0 1 ${w} ${r}`,
      `L ${w} ${h - r}`,
      `A ${r} ${r} 0 0 1 ${w - r} ${h}`,
      `L ${r} ${h}`,
      `A ${r} ${r} 0 0 1 0 ${h - r}`,
      "Z",
    ].join(" ");
    return {
      path,
      tabW: w,
      tabDrop: 0,
      sideInset: 0,
      notchTopY: h,
      notchBottomY: h,
    };
  }

  const uLeftX = tabW;
  const uRightX = tabW + uNotchR * 2;
  const uNotchTopY = tabDrop + shelfFilletR + uNotchExtra;
  const notchTopY = notchCy - sideNotchR;
  const notchBottomY = notchCy + sideNotchR;
  const notchEntryY = notchTopY - sideFilletR;
  const notchExitY = notchBottomY + sideFilletR;
  const sideInset = sideFilletR + sideFlat + sideNotchR;

  const arc = (r: number, sweep: 0 | 1, x: number, y: number) =>
    `A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 ${sweep} ${x.toFixed(2)} ${y.toFixed(2)}`;
  const line = (x: number, y: number) => `L ${x.toFixed(2)} ${y.toFixed(2)}`;

  const path = [
    `M 0 ${cornerR.toFixed(2)}`,
    arc(cornerR, 1, cornerR, 0),
    line(uLeftX - cornerR, 0),
    arc(cornerR, 1, uLeftX, cornerR),
    line(uLeftX, uNotchTopY),
    arc(uNotchR, 0, uRightX, uNotchTopY),
    line(uRightX, tabDrop + shelfFilletR),
    arc(shelfFilletR, 1, uRightX + shelfFilletR, tabDrop),
    line(w - cornerR, tabDrop),
    arc(cornerR, 1, w, tabDrop + cornerR),
    line(w, notchEntryY),
    arc(sideFilletR, 1, w - sideFilletR, notchTopY),
    line(w - sideFilletR - sideFlat, notchTopY),
    arc(sideNotchR, 0, w - sideFilletR - sideFlat, notchBottomY),
    line(w - sideFilletR, notchBottomY),
    arc(sideFilletR, 1, w, notchExitY),
    line(w, h - cornerR),
    arc(cornerR, 1, w - cornerR, h),
    line(cornerR, h),
    arc(cornerR, 1, 0, h - cornerR),
    line(0, notchExitY),
    arc(sideFilletR, 1, sideFilletR, notchBottomY),
    line(sideFilletR + sideFlat, notchBottomY),
    arc(sideNotchR, 0, sideFilletR + sideFlat, notchTopY),
    line(sideFilletR, notchTopY),
    arc(sideFilletR, 1, 0, notchEntryY),
    "Z",
  ].join(" ");

  return {
    path,
    tabW,
    tabDrop,
    sideInset,
    notchTopY: notchEntryY,
    notchBottomY: notchExitY,
  };
}

function buildBinaryClusters(
  width: number,
  height: number,
  geometry: CutoutGeometry,
  fontFamily: string,
  startTime: number
): BinaryDigit[] {
  const rand = createSeededRng(20261225);
  const digits: BinaryDigit[] = [];
  const fontCache = new Map<number, string>();

  const baseFontPx = Math.max(9.5, Math.min(18, width * 0.0135));
  const minRowStep = baseFontPx * 2.25;
  const rowCount = Math.max(6, Math.min(18, Math.floor((height * 0.9) / minRowStep)));
  const topPad = Math.max(14, baseFontPx * 1.4);
  const bottomPad = Math.max(14, baseFontPx * 1.4);
  const usableH = Math.max(20, height - topPad - bottomPad);

  for (let row = 0; row < rowCount; row++) {
    const baseY =
      rowCount === 1
        ? height * 0.5
        : topPad + (row / (rowCount - 1)) * usableH;
    const rowY = Math.min(
      height - bottomPad,
      Math.max(topPad, baseY + (rand() - 0.5) * Math.min(6, minRowStep * 0.16))
    );

    const rowDensity = rand() < 0.18 ? 0.45 : 1;
    const inSideNotchBand =
      rowY >= geometry.notchTopY - 8 && rowY <= geometry.notchBottomY + 8;
    const leftEdge = (inSideNotchBand ? geometry.sideInset + 14 : 14) + baseFontPx * 0.5;
    const rightEdge =
      width - (inSideNotchBand ? geometry.sideInset + 14 : 14) - baseFontPx * 0.5;
    const maxRight =
      rowY < geometry.tabDrop + baseFontPx * 1.1
        ? Math.min(rightEdge, geometry.tabW - baseFontPx)
        : rightEdge;

    let cursorX = leftEdge + rand() * Math.min(48, width * 0.045);

    while (cursorX < maxRight - baseFontPx) {
      if (rand() > rowDensity) {
        cursorX += Math.max(28, width * (0.06 + rand() * 0.1));
        continue;
      }

      const maxCluster = width < 480 ? 6 : 10;
      const clusterLength = 2 + Math.floor(rand() * maxCluster);
      const fontScale = 0.72 + rand() * 0.62;
      const fontPx = Math.round(baseFontPx * fontScale * 2) / 2;
      let fontStr = fontCache.get(fontPx);
      if (!fontStr) {
        fontStr = `500 ${fontPx}px ${fontFamily}`;
        fontCache.set(fontPx, fontStr);
      }

      // Guarantee horizontal step >= 1.22em so dirty-rect clears never touch neighbors.
      const charStep = fontPx * (1.24 + rand() * 0.95);
      const clusterAlpha = 0.14 + Math.pow(rand(), 1.35) * 0.8;
      const clearW = fontPx * 0.92;
      const clearH = fontPx * 1.25;

      for (let i = 0; i < clusterLength; i++) {
        const px = cursorX + i * charStep;
        if (px > maxRight) break;

        const alpha = Math.min(
          0.95,
          Math.max(0.08, clusterAlpha * (0.45 + rand() * 0.75))
        );
        const baseAlphaIdx = Math.min(
          ALPHA_STEPS - 1,
          Math.max(1, Math.round(alpha * ALPHA_STEPS))
        );

        digits.push({
          px,
          py: rowY,
          fontStr,
          clearX: px - clearW * 0.5,
          clearY: rowY - clearH * 0.5,
          clearW,
          clearH,
          value: rand() < 0.5 ? 0 : 1,
          baseAlphaIdx,
          nextFlipAt: startTime + 350 + rand() * 4800,
          flipStartAt: startTime - FLIP_DURATION_MS,
          isFlipping: false,
        });
      }

      const gap = Math.max(fontPx * 1.8, width * (0.025 + Math.pow(rand(), 1.4) * 0.12));
      cursorX += clusterLength * charStep + gap;
    }
  }

  digits.sort((a, b) => (a.fontStr < b.fontStr ? -1 : a.fontStr > b.fontStr ? 1 : 0));
  return digits;
}

/** Responsive, lightweight animated monochrome binary matrix clipped to the notched hero silhouette. */
export function HeroAnimation({ className }: { className?: string }) {
  const rawId = useId();
  const clipId = `hero-anim-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const { resolvedTheme } = useTheme();
  const resolvedThemeRef = useRef(resolvedTheme);
  const isDarkRef = useRef(false);
  const drawAllRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    resolvedThemeRef.current = resolvedTheme;
    if (resolvedTheme === undefined) return;
    const nextDark = resolvedTheme === "dark";
    if (nextDark !== isDarkRef.current) {
      isDarkRef.current = nextDark;
      drawAllRef.current?.();
    }
  }, [resolvedTheme]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const resolvedFont =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-jetbrains-mono")
        .trim() || "JetBrains Mono";
    const fontFamily = `${resolvedFont}, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    isDarkRef.current =
      resolvedThemeRef.current !== undefined
        ? resolvedThemeRef.current === "dark"
        : document.documentElement.classList.contains("dark");
    let isVisible = true;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let digits: BinaryDigit[] = [];
    let currentFg = "";
    let bgColor = isDarkRef.current ? "#0A0A0A" : "#000000";
    let digitLut = buildDigitLut("255, 255, 255");

    const syncThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      const cssBg = styles.getPropertyValue("--shader-bg").trim();
      const cssFg = styles.getPropertyValue("--shader-fg").trim() || "255, 255, 255";
      bgColor = cssBg || (isDarkRef.current ? "#0A0A0A" : "#000000");
      if (cssFg !== currentFg) {
        currentFg = cssFg;
        digitLut = buildDigitLut(cssFg);
      }
    };

    const updateLayout = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.round(rect.width);
      const nextHeight = Math.round(rect.height);
      if (nextWidth === 0 || nextHeight === 0) return false;

      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (nextWidth === width && nextHeight === height && nextDpr === dpr) {
        return false;
      }

      dpr = nextDpr;
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const geometry = buildCutoutGeometry(width, height);
      pathRef.current?.setAttribute("d", geometry.path);
      digits = buildBinaryClusters(
        width,
        height,
        geometry,
        fontFamily,
        performance.now()
      );
      return true;
    };

    const drawAll = () => {
      if (width === 0 || height === 0) return;

      syncThemeColors();

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      let lastFont = "";
      let lastFill = "";

      for (let i = 0; i < digits.length; i++) {
        const d = digits[i];
        if (d.fontStr !== lastFont) {
          ctx.font = d.fontStr;
          lastFont = d.fontStr;
        }
        const fill = digitLut[d.baseAlphaIdx];
        if (fill !== lastFill) {
          ctx.fillStyle = fill;
          lastFill = fill;
        }
        ctx.fillText(d.value === 0 ? "0" : "1", d.px, d.py);
      }
    };

    const drawDirty = (now: number) => {
      if (width === 0 || height === 0) return;

      let lastFont = "";
      for (let i = 0; i < digits.length; i++) {
        const d = digits[i];

        if (now >= d.nextFlipAt) {
          d.value = d.value === 0 ? 1 : 0;
          d.flipStartAt = now;
          d.nextFlipAt = now + 1800 + Math.random() * 4800;
          d.isFlipping = true;
        }

        if (!d.isFlipping) continue;

        const elapsed = now - d.flipStartAt;
        let alphaIdx = d.baseAlphaIdx;

        if (elapsed >= FLIP_DURATION_MS) {
          d.isFlipping = false;
        } else {
          const pulse = Math.sin((elapsed / FLIP_DURATION_MS) * Math.PI);
          alphaIdx = Math.min(
            ALPHA_STEPS,
            Math.round(
              d.baseAlphaIdx + (ALPHA_STEPS - d.baseAlphaIdx) * 0.65 * pulse
            )
          );
        }

        ctx.fillStyle = bgColor;
        ctx.fillRect(d.clearX, d.clearY, d.clearW, d.clearH);

        if (d.fontStr !== lastFont) {
          ctx.font = d.fontStr;
          lastFont = d.fontStr;
        }
        ctx.fillStyle = digitLut[alphaIdx];
        ctx.fillText(d.value === 0 ? "0" : "1", d.px, d.py);
      }
    };

    const tick = (now: number) => {
      if (!isVisible || document.hidden || reduceMotion) {
        rafId = 0;
        return;
      }
      drawDirty(now);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduceMotion) return;
      if (!rafId && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    drawAllRef.current = drawAll;

    const resizeObserver = new ResizeObserver(() => {
      if (updateLayout()) {
        drawAll();
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reduceMotion = event.matches;
      stopLoop();
      drawAll();
      startLoop();
    };

    const themeObserver = new MutationObserver(() => {
      const nextDark = document.documentElement.classList.contains("dark");
      isDarkRef.current = nextDark;
      syncThemeColors();
      drawAll();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) {
        drawAll();
      }
    });

    if (updateLayout()) {
      drawAll();
    }
    startLoop();

    return () => {
      cancelled = true;
      drawAllRef.current = null;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Animated monochromatic binary digits matrix"
      className={className}
      style={{ clipPath: `url(#${clipId})` }}
    >
      <svg className="pointer-events-none absolute size-0" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <path ref={pathRef} />
          </clipPath>
        </defs>
      </svg>
      <canvas ref={canvasRef} className="block size-full" aria-hidden="true" />
    </div>
  );
}
