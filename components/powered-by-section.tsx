"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { AtomIcon } from "@solar-icons/react/line-duotone/atom";
import { BoltIcon } from "@solar-icons/react/line-duotone/bolt";
import { CpuBoltIcon } from "@solar-icons/react/line-duotone/cpu-bolt";
import { CpuIcon } from "@solar-icons/react/line-duotone/cpu";
import { LayersMinimalisticIcon } from "@solar-icons/react/line-duotone/layers-minimalistic";
import { ShieldNetworkIcon } from "@solar-icons/react/line-duotone/shield-network";
import { PoweredByBadge } from "@/components/powered-by-badge";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { cn } from "@/lib/utils";

type BoardVariant =
  | "telemetry"
  | "fabric"
  | "architecture"
  | "compute"
  | "security"
  | "neural";

interface PoweredByNode {
  index: string;
  label: string;
  icon: ReactNode;
  variant: BoardVariant;
}

const TOP_NODES: PoweredByNode[] = [
  {
    index: "01",
    label: "Edge Computing",
    icon: <CpuIcon size={20} />,
    variant: "telemetry",
  },
  {
    index: "02",
    label: "Neural Compute",
    icon: <CpuBoltIcon size={20} />,
    variant: "fabric",
  },
  {
    index: "03",
    label: "Cloud Architecture",
    icon: <LayersMinimalisticIcon size={20} />,
    variant: "architecture",
  },
];

const BOTTOM_NODES: PoweredByNode[] = [
  {
    index: "04",
    label: "Latest Technologies",
    icon: <BoltIcon size={20} />,
    variant: "compute",
  },
  {
    index: "05",
    label: "Cyber Security",
    icon: <ShieldNetworkIcon size={20} />,
    variant: "security",
  },
  {
    index: "06",
    label: "Machine Learning",
    icon: <AtomIcon size={20} />,
    variant: "neural",
  },
];

const SCREW_POSITIONS = [
  "top-3.5 left-3.5",
  "top-3.5 right-3.5",
  "bottom-3.5 left-3.5",
  "bottom-3.5 right-3.5",
] as const;

const CHAMFER_CLIP =
  "polygon(14px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0 calc(100% - 14px), 0 14px)";

function CornerScrews() {
  return (
    <>
      {SCREW_POSITIONS.map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute z-10 flex size-2.5 items-center justify-center rounded-full border border-[#121212] bg-[#4A4A4A] ring-1 ring-[#383838] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]",
            pos
          )}
        >
          <span className="h-px w-1.5 rotate-45 bg-[#161616]" />
        </span>
      ))}
    </>
  );
}

function MotherboardBackdrop({ variant }: { variant: BoardVariant }) {
  return (
    <svg
      viewBox="0 0 320 210"
      fill="none"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    >
      {variant === "telemetry" && (
        <>
          {/* Edge differential trace pairs routing down-center to bottom header */}
          <path d="M 160 210 V 178 L 194 144 H 282 V 76" stroke="#363636" strokeWidth="1.25" />
          <path d="M 172 210 V 184 L 204 152 H 292 V 92" stroke="#2D2D2D" strokeWidth="1.1" />
          <path d="M 36 142 H 124 L 146 164 V 210" stroke="#323232" strokeWidth="1.15" />
          <circle cx="282" cy="76" r="2.8" fill="#171717" stroke="#4D4D4D" strokeWidth="1.1" />
          <circle cx="194" cy="144" r="2.4" fill="#171717" stroke="#464646" strokeWidth="1.1" />
          <circle cx="124" cy="142" r="2.4" fill="#171717" stroke="#464646" strokeWidth="1.1" />
          <rect x="206" y="88" width="52" height="36" rx="3" fill="#191919" stroke="#3C3C3C" strokeWidth="1.15" />
          {[214, 224, 234, 244].map((x) => (
            <g key={`tel-${x}`}>
              <rect x={x} y="82" width="4" height="6" rx="1" fill="#525252" />
              <rect x={x} y="124" width="4" height="6" rx="1" fill="#525252" />
            </g>
          ))}
        </>
      )}

      {variant === "fabric" && (
        <>
          {/* Symmetrical dual vertical memory banks & crossbar bus */}
          <path d="M 148 210 V 156 L 128 136 H 68" stroke="#363636" strokeWidth="1.2" />
          <path d="M 172 210 V 156 L 192 136 H 252" stroke="#363636" strokeWidth="1.2" />
          <path d="M 160 210 V 112" stroke="#2F2F2F" strokeWidth="1.15" />
          <circle cx="68" cy="136" r="2.5" fill="#171717" stroke="#484848" strokeWidth="1.1" />
          <circle cx="252" cy="136" r="2.5" fill="#171717" stroke="#484848" strokeWidth="1.1" />
          <circle cx="160" cy="112" r="2.6" fill="#171717" stroke="#4D4D4D" strokeWidth="1.1" />
          {[196, 212, 228].map((x) => (
            <rect
              key={`dimm-${x}`}
              x={x}
              y="72"
              width="8"
              height="44"
              rx="1.5"
              fill="#191919"
              stroke="#3B3B3B"
              strokeWidth="1.1"
            />
          ))}
          {[32, 42, 52, 62].map((x) => (
            <rect key={`fab-hdr-${x}`} x={x} y="176" width="5" height="9" rx="1" fill="#464646" />
          ))}
        </>
      )}

      {variant === "architecture" && (
        <>
          {/* Dual-rail memory & fabric bus leading into bottom socket */}
          <path d="M 148 210 V 170 L 178 140 H 236" stroke="#353535" strokeWidth="1.2" />
          <path d="M 162 210 V 176 L 188 150 H 236" stroke="#2E2E2E" strokeWidth="1.1" />
          <path d="M 278 122 H 304 V 44 L 284 24" stroke="#333333" strokeWidth="1.15" />
          <circle cx="178" cy="140" r="2.4" fill="#171717" stroke="#484848" strokeWidth="1.1" />
          <circle cx="284" cy="24" r="2.6" fill="#171717" stroke="#4A4A4A" strokeWidth="1.1" />
          <rect x="236" y="108" width="42" height="58" rx="3" fill="#181818" stroke="#3E3E3E" strokeWidth="1.15" />
          {[116, 128, 140, 152].map((y) => (
            <g key={`arch-${y}`}>
              <rect x="230" y={y} width="6" height="4" rx="1" fill="#525252" />
              <rect x="278" y={y} width="6" height="4" rx="1" fill="#525252" />
            </g>
          ))}
          {[32, 42, 52].map((x) => (
            <rect key={`cap-${x}`} x={x} y="168" width="6" height="12" rx="1" fill="#3F3F3F" />
          ))}
        </>
      )}

      {variant === "compute" && (
        <>
          <path d="M 160 0 V 20 L 184 44 H 272 L 296 68 V 136" stroke="#363636" strokeWidth="1.25" />
          <path d="M 170 0 V 16 L 196 42 H 280 L 306 68 V 158" stroke="#2D2D2D" strokeWidth="1.1" />
          <path d="M 28 164 H 102 L 122 144 H 196" stroke="#323232" strokeWidth="1.15" />
          <path d="M 20 176 H 112 L 132 156 H 196" stroke="#2B2B2B" strokeWidth="1.1" />
          <path d="M 258 148 H 288 L 304 164 V 210" stroke="#333333" strokeWidth="1.15" />
          <circle cx="184" cy="44" r="2.5" fill="#171717" stroke="#484848" strokeWidth="1.1" />
          <circle cx="296" cy="136" r="3" fill="#171717" stroke="#4D4D4D" strokeWidth="1.2" />
          <circle cx="102" cy="164" r="2.5" fill="#171717" stroke="#464646" strokeWidth="1.1" />
          <rect x="196" y="134" width="62" height="28" rx="3" fill="#191919" stroke="#3B3B3B" strokeWidth="1.1" />
          {[204, 214, 224, 234, 244].map((x) => (
            <g key={x}>
              <rect x={x} y="128" width="4" height="6" rx="1" fill="#525252" />
              <rect x={x} y="162" width="4" height="6" rx="1" fill="#525252" />
            </g>
          ))}
          {[32, 42, 52, 62].map((x) => (
            <rect key={x} x={x} y="188" width="6" height="10" rx="1" fill="#464646" />
          ))}
        </>
      )}

      {variant === "security" && (
        <>
          <rect
            x="196"
            y="104"
            width="76"
            height="76"
            rx="6"
            stroke="#303030"
            strokeWidth="1.1"
            strokeDasharray="6 4"
          />
          <path d="M 160 0 V 26 L 182 48 H 234 V 104" stroke="#363636" strokeWidth="1.25" />
          <path d="M 150 0 V 30 L 170 50 V 142 H 196" stroke="#2D2D2D" strokeWidth="1.1" />
          <path d="M 272 142 H 320" stroke="#333333" strokeWidth="1.15" />
          <path d="M 234 180 V 210" stroke="#333333" strokeWidth="1.15" />
          <circle cx="182" cy="48" r="2.5" fill="#171717" stroke="#484848" strokeWidth="1.1" />
          <circle cx="170" cy="142" r="2.5" fill="#171717" stroke="#484848" strokeWidth="1.1" />
          <circle cx="292" cy="142" r="2.8" fill="#171717" stroke="#4D4D4D" strokeWidth="1.1" />
          <rect x="212" y="120" width="44" height="44" rx="3" fill="#181818" stroke="#404040" strokeWidth="1.2" />
          <rect x="224" y="132" width="20" height="20" rx="2" fill="#202020" stroke="#383838" strokeWidth="1" />
          {[220, 230, 240].map((offset) => (
            <g key={offset}>
              <rect x={offset} y="114" width="4" height="6" rx="1" fill="#525252" />
              <rect x={offset} y="164" width="4" height="6" rx="1" fill="#525252" />
              <rect x="206" y={offset - 92} width="6" height="4" rx="1" fill="#525252" />
              <rect x="256" y={offset - 92} width="6" height="4" rx="1" fill="#525252" />
            </g>
          ))}
        </>
      )}

      {variant === "neural" && (
        <>
          <path d="M 152 0 V 26 L 176 50 V 140 H 218" stroke="#363636" strokeWidth="1.2" />
          <path d="M 160 0 V 22 L 194 56 H 245 V 124" stroke="#363636" strokeWidth="1.25" />
          <path d="M 168 0 V 18 L 204 54 H 286 L 304 72 V 146 H 272" stroke="#2E2E2E" strokeWidth="1.1" />
          <path d="M 32 162 H 152 L 170 180 H 218" stroke="#323232" strokeWidth="1.15" />
          <circle cx="176" cy="50" r="2.5" fill="#171717" stroke="#484848" strokeWidth="1.1" />
          <circle cx="152" cy="162" r="2.5" fill="#171717" stroke="#484848" strokeWidth="1.1" />
          <circle cx="304" cy="146" r="2.6" fill="#171717" stroke="#4D4D4D" strokeWidth="1.1" />
          <rect x="218" y="124" width="54" height="56" rx="3" fill="#181818" stroke="#3E3E3E" strokeWidth="1.15" />
          <rect x="230" y="136" width="12" height="32" rx="1.5" fill="#202020" stroke="#363636" strokeWidth="1" />
          <rect x="248" y="136" width="12" height="32" rx="1.5" fill="#202020" stroke="#363636" strokeWidth="1" />
          {[228, 238, 248, 258].map((x) => (
            <g key={`npu-pin-${x}`}>
              <rect x={x} y="118" width="4" height="6" rx="1" fill="#525252" />
              <rect x={x} y="180" width="4" height="6" rx="1" fill="#525252" />
            </g>
          ))}
          <path d="M 272 158 H 302 L 314 170 V 210" stroke="#323232" strokeWidth="1.15" />
          <path d="M 248 186 V 210" stroke="#303030" strokeWidth="1.1" />
        </>
      )}
    </svg>
  );
}

function PinSocketBar({ position }: { position: "top" | "bottom" }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute left-1/2 flex h-1.5 w-14 -translate-x-1/2 items-center justify-evenly border-x border-[#4A4A4A] bg-[#2D2D2D]",
        position === "top"
          ? "top-0 rounded-b-xs border-b"
          : "bottom-0 rounded-t-xs border-t"
      )}
    >
      <span className="size-1 rounded-full bg-[#666666]" />
      <span className="size-1 rounded-full bg-[#666666]" />
      <span className="size-1 rounded-full bg-[#666666]" />
      <span className="size-1 rounded-full bg-[#666666]" />
    </span>
  );
}

interface MotherboardCardProps {
  node: PoweredByNode;
  topRef?: RefObject<HTMLSpanElement | null>;
  bottomRef?: RefObject<HTMLSpanElement | null>;
  socketPosition: "top" | "bottom";
}

function MotherboardCard({
  node,
  topRef,
  bottomRef,
  socketPosition,
}: MotherboardCardProps) {
  return (
    <article
      className="relative flex min-h-44 bg-[#3D3D3D] p-px sm:min-h-48"
      style={{ clipPath: CHAMFER_CLIP }}
    >
      {topRef && (
        <span
          ref={topRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 size-0"
        />
      )}
      {bottomRef && (
        <span
          ref={bottomRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 size-0"
        />
      )}

      <div
        className="relative flex size-full flex-1 flex-col justify-between overflow-hidden bg-gradient-to-b from-[#252525] to-[#171717] p-7 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-8"
        style={{ clipPath: CHAMFER_CLIP }}
      >
        <PinSocketBar position={socketPosition} />
        <MotherboardBackdrop variant={node.variant} />
        <CornerScrews />

        <div className="relative z-10 flex flex-col gap-3">
          <div className="flex items-center justify-between text-[#8A8A8A]">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase">
              {node.index}
            </span>
            <span>{node.icon}</span>
          </div>
          <h3 className="font-sans text-lg font-bold tracking-[-0.02em] text-[#CCCCCC] sm:text-xl">
            {node.label}
          </h3>
        </div>
      </div>
    </article>
  );
}

interface ThreadSpec {
  id: string;
  fromRef: RefObject<Element | null>;
  toRef: RefObject<Element | null>;
  shape: "circuit" | "side-circuit";
  reverse?: boolean;
  startXOffset?: number;
  startYOffset?: number;
  endXOffset?: number;
  endYOffset?: number;
  corridorOffset?: number;
  sideClearance?: number;
  delay: number;
  duration: number;
}

/** Symmetrical PCB infographic with 2 top boards + 3 bottom boards wired into the central chip. */
export function PoweredBySection({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const top1Ref = useRef<SVGRectElement>(null);
  const top2Ref = useRef<SVGRectElement>(null);
  const top3Ref = useRef<SVGRectElement>(null);
  const top4Ref = useRef<SVGRectElement>(null);
  const top5Ref = useRef<SVGRectElement>(null);
  const top6Ref = useRef<SVGRectElement>(null);
  const pin1Ref = useRef<SVGRectElement>(null);
  const pin2Ref = useRef<SVGRectElement>(null);
  const pin3Ref = useRef<SVGRectElement>(null);
  const pin4Ref = useRef<SVGRectElement>(null);
  const pin5Ref = useRef<SVGRectElement>(null);
  const pin6Ref = useRef<SVGRectElement>(null);
  const left1Ref = useRef<SVGRectElement>(null);
  const left2Ref = useRef<SVGRectElement>(null);
  const right1Ref = useRef<SVGRectElement>(null);
  const right2Ref = useRef<SVGRectElement>(null);

  const topCard1BottomRef = useRef<HTMLSpanElement>(null);
  const topCard2TopRef = useRef<HTMLSpanElement>(null);
  const topCard2BottomRef = useRef<HTMLSpanElement>(null);
  const topCard3TopRef = useRef<HTMLSpanElement>(null);
  const topCard3BottomRef = useRef<HTMLSpanElement>(null);

  const node1TopRef = useRef<HTMLSpanElement>(null);
  const node2TopRef = useRef<HTMLSpanElement>(null);
  const node3TopRef = useRef<HTMLSpanElement>(null);
  const node1BottomRef = useRef<HTMLSpanElement>(null);
  const node2BottomRef = useRef<HTMLSpanElement>(null);

  const topCardTopRefs = [undefined, topCard2TopRef, topCard3TopRef];
  const topCardBottomRefs = [topCard1BottomRef, topCard2BottomRef, topCard3BottomRef];
  const nodeTopRefs = [node1TopRef, node2TopRef, node3TopRef];
  const nodeBottomRefs = [node1BottomRef, node2BottomRef, undefined];

  const desktopThreads: ThreadSpec[] = [
    // Top-left board -> top pins 1 & 2
    {
      id: "t-left-1",
      fromRef: topCard1BottomRef,
      toRef: top1Ref,
      shape: "circuit",
      startXOffset: -6,
      endYOffset: -5,
      corridorOffset: 26,
      delay: 0.15,
      duration: 2.8,
    },
    {
      id: "t-left-2",
      fromRef: topCard1BottomRef,
      toRef: top2Ref,
      shape: "circuit",
      startXOffset: 6,
      endYOffset: -5,
      corridorOffset: 38,
      delay: 0.6,
      duration: 2.9,
    },
    // Top-center board -> top pins 3 & 4
    {
      id: "t-center-3",
      fromRef: topCard2BottomRef,
      toRef: top3Ref,
      shape: "circuit",
      startXOffset: -6,
      endYOffset: -5,
      delay: 0.3,
      duration: 2.6,
    },
    {
      id: "t-center-4",
      fromRef: topCard2BottomRef,
      toRef: top4Ref,
      shape: "circuit",
      startXOffset: 6,
      endYOffset: -5,
      delay: 0.8,
      duration: 2.7,
    },
    // Top-right board -> top pins 5 & 6
    {
      id: "t-right-5",
      fromRef: topCard3BottomRef,
      toRef: top5Ref,
      shape: "circuit",
      startXOffset: -6,
      endYOffset: -5,
      corridorOffset: 38,
      delay: 0.45,
      duration: 2.9,
    },
    {
      id: "t-right-6",
      fromRef: topCard3BottomRef,
      toRef: top6Ref,
      shape: "circuit",
      startXOffset: 6,
      endYOffset: -5,
      corridorOffset: 26,
      delay: 0.95,
      duration: 2.8,
    },
    // Bottom-left board -> side & bottom-left pins (hug chip edge, follow bottom corridor)
    {
      id: "l-side-1",
      fromRef: left1Ref,
      toRef: node1TopRef,
      shape: "side-circuit",
      reverse: true,
      startXOffset: -5,
      endXOffset: -18,
      sideClearance: 22,
      corridorOffset: 62,
      delay: 0,
      duration: 3.1,
    },
    {
      id: "l-side-2",
      fromRef: left2Ref,
      toRef: node1TopRef,
      shape: "side-circuit",
      reverse: true,
      startXOffset: -5,
      endXOffset: -6,
      sideClearance: 12,
      corridorOffset: 50,
      delay: 0.45,
      duration: 2.9,
    },
    {
      id: "l-bot-1",
      fromRef: pin1Ref,
      toRef: node1TopRef,
      shape: "circuit",
      reverse: true,
      startYOffset: 5,
      endXOffset: 6,
      corridorOffset: 38,
      delay: 0.9,
      duration: 2.8,
    },
    {
      id: "l-bot-2",
      fromRef: pin2Ref,
      toRef: node1TopRef,
      shape: "circuit",
      reverse: true,
      startYOffset: 5,
      endXOffset: 18,
      corridorOffset: 26,
      delay: 0.25,
      duration: 3.0,
    },
    // Bottom-center board -> bottom-center pins
    {
      id: "c-bot-3",
      fromRef: pin3Ref,
      toRef: node2TopRef,
      shape: "circuit",
      reverse: true,
      startYOffset: 5,
      endXOffset: -6,
      delay: 0.35,
      duration: 2.6,
    },
    {
      id: "c-bot-4",
      fromRef: pin4Ref,
      toRef: node2TopRef,
      shape: "circuit",
      reverse: true,
      startYOffset: 5,
      endXOffset: 6,
      delay: 0.85,
      duration: 2.7,
    },
    // Bottom-right board -> bottom-right & side pins
    {
      id: "r-bot-5",
      fromRef: pin5Ref,
      toRef: node3TopRef,
      shape: "circuit",
      reverse: true,
      startYOffset: 5,
      endXOffset: -18,
      corridorOffset: 26,
      delay: 0.5,
      duration: 3.0,
    },
    {
      id: "r-bot-6",
      fromRef: pin6Ref,
      toRef: node3TopRef,
      shape: "circuit",
      reverse: true,
      startYOffset: 5,
      endXOffset: -6,
      corridorOffset: 38,
      delay: 1.0,
      duration: 2.8,
    },
    {
      id: "r-side-2",
      fromRef: right2Ref,
      toRef: node3TopRef,
      shape: "side-circuit",
      reverse: true,
      startXOffset: 5,
      endXOffset: 6,
      sideClearance: 12,
      corridorOffset: 50,
      delay: 0.2,
      duration: 2.9,
    },
    {
      id: "r-side-1",
      fromRef: right1Ref,
      toRef: node3TopRef,
      shape: "side-circuit",
      reverse: true,
      startXOffset: 5,
      endXOffset: 18,
      sideClearance: 22,
      corridorOffset: 62,
      delay: 0.7,
      duration: 3.1,
    },
  ];

  const mobileThreads: ThreadSpec[] = [
    // Top stacked boards -> chip top pins 3 & 4
    {
      id: "mt-1-2a",
      fromRef: topCard1BottomRef,
      toRef: topCard2TopRef,
      shape: "circuit",
      startXOffset: -6,
      endXOffset: -6,
      delay: 0.1,
      duration: 2.4,
    },
    {
      id: "mt-1-2b",
      fromRef: topCard1BottomRef,
      toRef: topCard2TopRef,
      shape: "circuit",
      startXOffset: 6,
      endXOffset: 6,
      delay: 0.6,
      duration: 2.5,
    },
    {
      id: "mt-2-3a",
      fromRef: topCard2BottomRef,
      toRef: topCard3TopRef,
      shape: "circuit",
      startXOffset: -6,
      endXOffset: -6,
      delay: 0.25,
      duration: 2.4,
    },
    {
      id: "mt-2-3b",
      fromRef: topCard2BottomRef,
      toRef: topCard3TopRef,
      shape: "circuit",
      startXOffset: 6,
      endXOffset: 6,
      delay: 0.75,
      duration: 2.5,
    },
    {
      id: "mt-3-chip3",
      fromRef: topCard3BottomRef,
      toRef: top3Ref,
      shape: "circuit",
      startXOffset: -6,
      endYOffset: -5,
      delay: 0.4,
      duration: 2.4,
    },
    {
      id: "mt-3-chip4",
      fromRef: topCard3BottomRef,
      toRef: top4Ref,
      shape: "circuit",
      startXOffset: 6,
      endYOffset: -5,
      delay: 0.9,
      duration: 2.5,
    },
    // Bottom stacked boards -> chip bottom pins 3 & 4
    {
      id: "m-pin3",
      fromRef: pin3Ref,
      toRef: node1TopRef,
      shape: "circuit",
      reverse: true,
      startYOffset: 5,
      endXOffset: -6,
      delay: 0,
      duration: 2.4,
    },
    {
      id: "m-pin4",
      fromRef: pin4Ref,
      toRef: node1TopRef,
      shape: "circuit",
      reverse: true,
      startYOffset: 5,
      endXOffset: 6,
      delay: 0.5,
      duration: 2.5,
    },
    {
      id: "m-1-2a",
      fromRef: node1BottomRef,
      toRef: node2TopRef,
      shape: "circuit",
      reverse: true,
      startXOffset: -6,
      endXOffset: -6,
      delay: 0.25,
      duration: 2.4,
    },
    {
      id: "m-1-2b",
      fromRef: node1BottomRef,
      toRef: node2TopRef,
      shape: "circuit",
      reverse: true,
      startXOffset: 6,
      endXOffset: 6,
      delay: 0.75,
      duration: 2.5,
    },
    {
      id: "m-2-3a",
      fromRef: node2BottomRef,
      toRef: node3TopRef,
      shape: "circuit",
      reverse: true,
      startXOffset: -6,
      endXOffset: -6,
      delay: 0.45,
      duration: 2.4,
    },
    {
      id: "m-2-3b",
      fromRef: node2BottomRef,
      toRef: node3TopRef,
      shape: "circuit",
      reverse: true,
      startXOffset: 6,
      endXOffset: 6,
      delay: 0.95,
      duration: 2.5,
    },
  ];

  return (
    <section
      aria-label="Powered by core domains"
      className={cn(
        "flex min-h-[70vh] w-full flex-col items-center justify-center px-4 py-14 sm:px-6 sm:py-20",
        className
      )}
    >
      <div
        ref={containerRef}
        className="relative flex w-full flex-col items-center gap-8 sm:gap-20 lg:gap-24"
      >
        {/* Top Row: Three motherboard panels above the central chip */}
        <div className="relative z-10 grid w-full grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-5 lg:gap-6">
          {TOP_NODES.map((node, index) => (
            <MotherboardCard
              key={node.label}
              node={node}
              topRef={topCardTopRefs[index]}
              bottomRef={topCardBottomRefs[index]}
              socketPosition="bottom"
            />
          ))}
        </div>

        <PoweredByBadge
          className="relative z-10 h-auto w-[175px] sm:w-[210px]"
          pinRefs={{
            top1: top1Ref,
            top2: top2Ref,
            top3: top3Ref,
            top4: top4Ref,
            top5: top5Ref,
            top6: top6Ref,
            pin1: pin1Ref,
            pin2: pin2Ref,
            pin3: pin3Ref,
            pin4: pin4Ref,
            pin5: pin5Ref,
            pin6: pin6Ref,
            left1: left1Ref,
            left2: left2Ref,
            right1: right1Ref,
            right2: right2Ref,
          }}
        />

        {/* Bottom Row: Three motherboard panels below the central chip */}
        <div className="relative z-10 grid w-full grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-5 lg:gap-6">
          {BOTTOM_NODES.map((node, index) => (
            <MotherboardCard
              key={node.label}
              node={node}
              topRef={nodeTopRefs[index]}
              bottomRef={nodeBottomRefs[index]}
              socketPosition="top"
            />
          ))}
        </div>

        {/* Tablet / Desktop (sm+): 16 non-overlapping PCB threads */}
        {desktopThreads.map((thread) => (
          <AnimatedBeam
            key={thread.id}
            containerRef={containerRef}
            fromRef={thread.fromRef}
            toRef={thread.toRef}
            shape={thread.shape}
            reverse={thread.reverse}
            startXOffset={thread.startXOffset}
            startYOffset={thread.startYOffset}
            endXOffset={thread.endXOffset}
            endYOffset={thread.endYOffset}
            corridorOffset={thread.corridorOffset}
            sideClearance={thread.sideClearance}
            pathColor="#7A7A7A"
            pathOpacity={0.45}
            pathWidth={1.6}
            duration={thread.duration}
            delay={thread.delay}
            className="hidden sm:block"
          />
        ))}

        {/* Mobile (< sm): stacked parallel threads above and below chip */}
        {mobileThreads.map((thread) => (
          <AnimatedBeam
            key={thread.id}
            containerRef={containerRef}
            fromRef={thread.fromRef}
            toRef={thread.toRef}
            shape={thread.shape}
            reverse={thread.reverse}
            startXOffset={thread.startXOffset}
            startYOffset={thread.startYOffset}
            endXOffset={thread.endXOffset}
            endYOffset={thread.endYOffset}
            pathColor="#7A7A7A"
            pathOpacity={0.45}
            pathWidth={1.6}
            duration={thread.duration}
            delay={thread.delay}
            className="sm:hidden"
          />
        ))}
      </div>
    </section>
  );
}
