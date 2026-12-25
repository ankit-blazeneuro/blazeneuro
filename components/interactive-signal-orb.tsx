"use client";

import { useEffect, useRef, useState } from "react";
import SignalOrb, { type SignalOrbState } from "@/components/signal-orb";

/** 4 inches in CSS pixels (1in = 96px). */
const SPEAKING_RANGE_PX = 4 * 96;

interface InteractiveSignalOrbProps {
  size?: number;
  color?: string;
  highlight?: string;
  className?: string;
}

/** Switches SignalOrb to speaking when the pointer is within 4in of its center, otherwise thinking. */
export function InteractiveSignalOrb({
  size = 300,
  color = "#2852f5",
  highlight = "#7ec9ff",
  className = "",
}: InteractiveSignalOrbProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<SignalOrbState>("thinking");

  useEffect(() => {
    const updateFromPointer = (clientX: number, clientY: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.hypot(clientX - centerX, clientY - centerY);
      setState(distance <= SPEAKING_RANGE_PX ? "speaking" : "thinking");
    };

    const handlePointerMove = (e: PointerEvent) => {
      updateFromPointer(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      setState("thinking");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener(
      "pointerleave",
      handlePointerLeave
    );
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className={className}>
      <SignalOrb
        state={state}
        size={size}
        color={color}
        highlight={highlight}
      />
    </div>
  );
}
