"use client";

import { useRef, type ReactNode } from "react";
import { AtomIcon } from "@solar-icons/react/line-duotone/atom";
import { BoltIcon } from "@solar-icons/react/line-duotone/bolt";
import { ShieldNetworkIcon } from "@solar-icons/react/line-duotone/shield-network";
import { PoweredByBadge } from "@/components/powered-by-badge";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { cn } from "@/lib/utils";

interface PoweredByNode {
  label: string;
  icon: ReactNode;
}

const POWERED_BY_NODES: PoweredByNode[] = [
  {
    label: "Latest Technologies",
    icon: <BoltIcon size={22} />,
  },
  {
    label: "Cyber Security",
    icon: <ShieldNetworkIcon size={22} />,
  },
  {
    label: "Machine Learning",
    icon: <AtomIcon size={22} />,
  },
];

/** 50vh PoweredBy section with chip-to-node AnimatedBeam visual on the left and copy on the right. */
export function PoweredBySection({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pin1Ref = useRef<SVGRectElement>(null);
  const pin4Ref = useRef<SVGRectElement>(null);
  const pin6Ref = useRef<SVGRectElement>(null);
  const node1Ref = useRef<HTMLSpanElement>(null);
  const node2Ref = useRef<HTMLSpanElement>(null);
  const node3Ref = useRef<HTMLSpanElement>(null);

  const nodeAnchorRefs = [node1Ref, node2Ref, node3Ref];

  return (
    <section
      aria-labelledby="powered-by-heading"
      className={cn(
        "flex min-h-[50vh] w-full flex-col justify-center px-4 py-12 sm:px-6 sm:py-16",
        className
      )}
    >
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Microchip + AnimatedBeam circuit + domain nodes */}
        <div
          ref={containerRef}
          className="relative flex w-full flex-col items-center gap-7 sm:gap-14 lg:col-span-7"
        >
          <PoweredByBadge
            className="relative z-10 h-auto w-[175px] sm:w-[195px]"
            pinRefs={{ pin1: pin1Ref, pin4: pin4Ref, pin6: pin6Ref }}
          />

          <div className="relative z-10 grid w-full grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {POWERED_BY_NODES.map((node, index) => (
              <div
                key={node.label}
                className="relative flex min-h-20 items-center justify-center gap-2.5 rounded-3xl border border-[#3D3D3D] bg-[#2A2A2A] px-4 py-4 text-center text-[#CCCCCC] sm:min-h-24 sm:px-4 sm:py-5"
              >
                <span
                  ref={nodeAnchorRefs[index]}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-1/2 size-0"
                />
                <span className="shrink-0">{node.icon}</span>
                <span className="font-heading text-sm leading-snug font-semibold tracking-tight sm:text-[15px]">
                  {node.label}
                </span>
              </div>
            ))}
          </div>

          {/* Desktop / tablet: 1-to-1 pin-to-node AnimatedBeams with PCB elbow geometry */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={pin1Ref}
            toRef={node1Ref}
            shape="circuit"
            reverse
            startYOffset={5}
            pathColor="#7A7A7A"
            pathOpacity={0.45}
            duration={3}
            className="hidden sm:block"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={pin4Ref}
            toRef={node2Ref}
            shape="circuit"
            reverse
            startYOffset={5}
            pathColor="#7A7A7A"
            pathOpacity={0.45}
            duration={3}
            delay={0.4}
            className="hidden sm:block"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={pin6Ref}
            toRef={node3Ref}
            shape="circuit"
            reverse
            startYOffset={5}
            pathColor="#7A7A7A"
            pathOpacity={0.45}
            duration={3}
            delay={0.8}
            className="hidden sm:block"
          />

          {/* Mobile: single pin to top stacked node */}
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={pin4Ref}
            toRef={node1Ref}
            shape="circuit"
            reverse
            startYOffset={5}
            pathColor="#7A7A7A"
            pathOpacity={0.45}
            duration={3}
            className="sm:hidden"
          />
        </div>

        {/* Right: Editorial overview copy */}
        <div className="flex flex-col items-start gap-4 text-left lg:col-span-5">
          <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
            Core Stack
          </span>
          <h2
            id="powered-by-heading"
            className="font-heading text-2xl leading-tight font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            Unified Intelligence Built on Resilient Foundations.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every BlazeNeuro system bridges modern distributed architectures,
            hardened cryptographic boundaries, and adaptive learning pipelines
            into one cohesive runtime.
          </p>
        </div>
      </div>
    </section>
  );
}
