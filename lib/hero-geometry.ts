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

/** Computes proportional cutout dimensions so the stepped & notched hero silhouette stays consistent as height changes. */
export function computeHeroCutoutMetrics(
  w: number,
  h: number
): SurfaceCutoutMetrics {
  // Drive cutout scale from width so decreasing height doesn't shrink the shape;
  // only scale down when height is physically too short to fit top shelf + side notch + bottom corner.
  const cornerR = Math.min(w * 0.04, h * 0.185);
  const s = cornerR / 38;
  const tabW = Math.max(cornerR * 2 + 16 * s, w * 0.33);
  const tabDrop = 48 * s;
  const uNotchR = 12 * s;
  const shelfFilletR = 22 * s;
  const uNotchExtra = 8 * s;
  const uNotchTopY = tabDrop + shelfFilletR + uNotchExtra;
  const sideNotchR = 14 * s;
  const sideFilletR = 24 * s;
  const sideFlat = 8 * s;

  const minNotchCy = tabDrop + cornerR + sideNotchR + sideFilletR + 1;
  const maxNotchCy = h - cornerR - sideNotchR - sideFilletR - 1;
  const notchCy = Math.max(minNotchCy, Math.min(maxNotchCy, h * 0.728));

  const isMobileViewport =
    typeof window !== "undefined" && window.innerWidth < 640;

  const canRenderFullShape =
    !isMobileViewport &&
    w >= 160 &&
    h >= 60 &&
    tabW > cornerR * 2 &&
    tabW + uNotchR * 2 + shelfFilletR + cornerR < w &&
    minNotchCy <= maxNotchCy;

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
