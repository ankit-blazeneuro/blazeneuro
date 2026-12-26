"use client";

import { useEffect, useId, useState, type RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

export interface AnimatedBeamProps {
  /** The class name for the component. */
  className?: string;
  /** The container ref. */
  containerRef: RefObject<HTMLElement | null>;
  /** The ref of the element from which the beam should start. */
  fromRef: RefObject<Element | null>;
  /** The ref of the element to which the beam should end. */
  toRef: RefObject<Element | null>;
  /** Path geometry mode: smooth quadratic curve or 90-degree rounded PCB circuit trace. */
  shape?: "curve" | "circuit";
  /** The curvature of the beam. */
  curvature?: number;
  /** Whether the beam should be reversed. */
  reverse?: boolean;
  /** The color of the beam. */
  pathColor?: string;
  /** The width of the beam. */
  pathWidth?: number;
  /** The opacity of the beam. */
  pathOpacity?: number;
  /** The start color of the gradient. */
  gradientStartColor?: string;
  /** The stop color of the gradient. */
  gradientStopColor?: string;
  /** The delay of the beam. */
  delay?: number;
  /** The duration of the beam. */
  duration?: number;
  /** The number of times the beam animation should repeat. */
  repeat?: number;
  /** The delay between repeated beam animation cycles. */
  repeatDelay?: number;
  /** The start x offset of the beam. */
  startXOffset?: number;
  /** The start y offset of the beam. */
  startYOffset?: number;
  /** The end x offset of the beam. */
  endXOffset?: number;
  /** The end y offset of the beam. */
  endYOffset?: number;
}

interface BeamGeometry {
  pathD: string;
  width: number;
  height: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

/** SVG quadratic beam with animated gradient flowing between two element refs. */
export function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  shape = "curve",
  curvature = 0,
  reverse = false,
  duration = 5,
  delay = 0,
  pathColor = "gray",
  pathWidth = 2,
  pathOpacity = 0.2,
  gradientStartColor = "#ffaa40",
  gradientStopColor = "#9c40ff",
  repeat = Infinity,
  repeatDelay = 0,
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
}: AnimatedBeamProps) {
  const id = useId();
  const prefersReducedMotion = useReducedMotion();
  const [beam, setBeam] = useState<BeamGeometry>({
    pathD: "",
    width: 0,
    height: 0,
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
  });

  useEffect(() => {
    const updatePath = () => {
      if (!containerRef.current || !fromRef.current || !toRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const rectA = fromRef.current.getBoundingClientRect();
      const rectB = toRef.current.getBoundingClientRect();

      const width = containerRect.width;
      const height = containerRect.height;
      const startX =
        rectA.left - containerRect.left + rectA.width / 2 + startXOffset;
      const startY =
        rectA.top - containerRect.top + rectA.height / 2 + startYOffset;
      const endX =
        rectB.left - containerRect.left + rectB.width / 2 + endXOffset;
      const endY =
        rectB.top - containerRect.top + rectB.height / 2 + endYOffset;

      let pathD: string;
      if (shape === "circuit") {
        const dx = endX - startX;
        const dy = endY - startY;
        if (Math.abs(dx) < 28) {
          const y1 = startY + dy * 0.16;
          const y2 = startY + dy * 0.45;
          const y3 = startY + dy * 0.7;
          pathD = `M ${startX},${startY} V ${y1} C ${startX},${y2} ${endX},${y2} ${endX},${y3} V ${endY}`;
        } else {
          const midY = startY + Math.max(14, dy * 0.36);
          const dir = Math.sign(dx);
          const r = Math.min(10, Math.abs(dx) * 0.4, Math.abs(endY - midY) * 0.45);
          pathD = [
            `M ${startX},${startY}`,
            `V ${midY - r}`,
            `Q ${startX},${midY} ${startX + dir * r},${midY}`,
            `H ${endX - dir * r}`,
            `Q ${endX},${midY} ${endX},${midY + r}`,
            `V ${endY}`,
          ].join(" ");
        }
      } else {
        const controlY = startY - curvature;
        pathD = `M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`;
      }

      setBeam({ pathD, width, height, startX, startY, endX, endY });
    };

    const rafId = requestAnimationFrame(updatePath);
    const resizeObserver = new ResizeObserver(updatePath);

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [
    containerRef,
    fromRef,
    toRef,
    shape,
    curvature,
    startXOffset,
    startYOffset,
    endXOffset,
    endYOffset,
  ]);

  const p0x = reverse ? beam.endX : beam.startX;
  const p0y = reverse ? beam.endY : beam.startY;
  const p1x = reverse ? beam.startX : beam.endX;
  const p1y = reverse ? beam.startY : beam.endY;
  const vx = p1x - p0x;
  const vy = p1y - p0y;

  const gradientCoordinates = {
    x1: [p0x, p1x + 0.45 * vx],
    x2: [p0x - 0.45 * vx, p1x],
    y1: [p0y, p1y + 0.45 * vy],
    y2: [p0y - 0.45 * vy, p1y],
  };

  const staticGradientCoordinates = {
    x1: p0x,
    x2: p1x,
    y1: p0y,
    y2: p1y,
  };

  return (
    <svg
      aria-hidden="true"
      fill="none"
      width={beam.width}
      height={beam.height}
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "pointer-events-none absolute top-0 left-0 transform-gpu stroke-2",
        className
      )}
      viewBox={`0 0 ${beam.width} ${beam.height}`}
    >
      <path
        d={beam.pathD}
        stroke={pathColor}
        strokeWidth={pathWidth}
        strokeOpacity={pathOpacity}
        strokeLinecap="round"
      />
      <path
        d={beam.pathD}
        strokeWidth={pathWidth}
        stroke={`url(#${id})`}
        strokeOpacity="1"
        strokeLinecap="round"
      />
      <defs>
        <motion.linearGradient
          className="transform-gpu"
          id={id}
          gradientUnits="userSpaceOnUse"
          initial={{
            x1: p0x,
            x2: p0x,
            y1: p0y,
            y2: p0y,
          }}
          animate={
            prefersReducedMotion || beam.width === 0
              ? staticGradientCoordinates
              : gradientCoordinates
          }
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  delay,
                  duration,
                  ease: [0.16, 1, 0.3, 1],
                  repeat,
                  repeatDelay,
                }
          }
        >
          <stop stopColor={gradientStartColor} stopOpacity="0" />
          <stop stopColor={gradientStartColor} />
          <stop offset="32.5%" stopColor={gradientStopColor} />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
}
