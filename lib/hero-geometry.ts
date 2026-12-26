export interface SurfaceCutoutMetrics {
  cornerR: number;
  tabW: number;
  tabDrop: number;
  uNotchR: number;
  shelfFilletR: number;
  uNotchExtra: number;
  uNotchTopY: number;
  notchCy: number;
  sideNotchR: number;
  sideFilletR: number;
  sideFlat: number;
  canRenderFullShape: boolean;
}

/** Computes responsive cutout dimensions for the stepped & notched hero silhouette. */
export function computeHeroCutoutMetrics(
  w: number,
  h: number
): SurfaceCutoutMetrics {
  const cornerR = Math.max(22, Math.min(w * 0.045, h * 0.075, 38));
  const s = cornerR / 38;
  const tabW = Math.max(cornerR * 2 + Math.round(16 * s), w * 0.33);
  const tabDrop = Math.max(16, Math.round(48 * s));
  const uNotchR = Math.max(5, Math.round(12 * s));
  const shelfFilletR = Math.max(10, Math.round(22 * s));
  const uNotchExtra = Math.max(4, Math.round(8 * s));
  const uNotchTopY = tabDrop + shelfFilletR + uNotchExtra;
  const notchCy = h * 0.728;
  const sideNotchR = Math.max(6, Math.round(14 * s));
  const sideFilletR = Math.max(10, Math.round(24 * s));
  const sideFlat = Math.max(2, Math.round(8 * s));

  const isMobileViewport =
    typeof window !== "undefined" && window.innerWidth < 640;

  const canRenderFullShape =
    !isMobileViewport &&
    w >= 240 &&
    h >= 160 &&
    tabW > cornerR * 2 &&
    tabW + uNotchR * 2 + shelfFilletR + cornerR < w &&
    notchCy - sideNotchR - sideFilletR > tabDrop + cornerR &&
    notchCy + sideNotchR + sideFilletR < h - cornerR;

  return {
    cornerR,
    tabW,
    tabDrop,
    uNotchR,
    shelfFilletR,
    uNotchExtra,
    uNotchTopY,
    notchCy,
    sideNotchR,
    sideFilletR,
    sideFlat,
    canRenderFullShape,
  };
}
