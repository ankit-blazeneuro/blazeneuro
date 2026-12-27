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

/** Computes proportional cutout dimensions so the stepped & notched hero silhouette stays rigid across zoom levels. */
export function computeHeroCutoutMetrics(
  w: number,
  h: number
): SurfaceCutoutMetrics {
  const cornerR = Math.min(w * 0.044, h * 0.095);
  const s = cornerR / 38;
  const tabW = Math.max(cornerR * 2 + 16 * s, w * 0.33);
  const tabDrop = 48 * s;
  const uNotchR = 12 * s;
  const shelfFilletR = 22 * s;
  const uNotchExtra = 8 * s;
  const uNotchTopY = tabDrop + shelfFilletR + uNotchExtra;
  const notchCy = h * 0.728;
  const sideNotchR = 14 * s;
  const sideFilletR = 24 * s;
  const sideFlat = 8 * s;

  const isMobileViewport =
    typeof window !== "undefined" && window.innerWidth < 640;

  const canRenderFullShape =
    !isMobileViewport &&
    w >= 180 &&
    h >= 110 &&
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
