"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import research1 from "@/public/assets/researches/research_1.png";
import research2 from "@/public/assets/researches/research_2.png";
import research3 from "@/public/assets/researches/research_3.png";
import research4 from "@/public/assets/researches/research_4.png";

interface ResearchSlide {
  code: string;
  category: string;
  title: string;
  summary: string;
  href: string;
  image: StaticImageData;
}

const RESEARCH_SLIDES: readonly ResearchSlide[] = [
  {
    code: "01",
    category: "RedR · Geospatial AI",
    title: "Hydrodynamic Wave Propagation & Dam Impact Simulation",
    summary:
      "Real-time 2D shallow water and FNO-2D flood modeling integrating Copernicus terrain data to forecast breach outflow and basin storage.",
    href: "#research-redr",
    image: research1,
  },
  {
    code: "02",
    category: "SparePulse · Supply Chain",
    title: "Instant Industrial Spare Parts & Stockist Matching",
    summary:
      "Matching factory breakdowns with nearby verified stockists in minutes using rapid inventory indexing and one-tap fulfillment.",
    href: "#research-sparepulse",
    image: research2,
  },
  {
    code: "03",
    category: "CareMatrix · Health Tech",
    title: "Real-Time Spatial Alerts & Verified Patient Consent",
    summary:
      "Coordinating emergency response pipelines with spatial telemetry and cryptographic, blockchain-verified patient consent.",
    href: "#research-carematrix",
    image: research3,
  },
  {
    code: "04",
    category: "Quant · Analytics Suite",
    title: "Commodity Price Normalization & Z-Score Spread Engine",
    summary:
      "High-frequency bullion analytics tracking relative spreads, standardized Z-score distributions, and contract open interest.",
    href: "#research-analytics",
    image: research4,
  },
];

const WHEEL_SLOTS: readonly ResearchSlide[] = [
  ...RESEARCH_SLIDES,
  ...RESEARCH_SLIDES,
  ...RESEARCH_SLIDES,
];

/** 100vh research showcase with a 30°-spaced semicircle wheel on the right showing 3 slides and active info at slope 0 on the left. */
export function ResearchCircleSlider({ className }: { className?: string }) {
  const [stepIndex, setStepIndex] = useState(0);
  const slotCount = WHEEL_SLOTS.length;
  const stepDeg = 360 / slotCount;
  const activeSlot = ((stepIndex % slotCount) + slotCount) % slotCount;
  const activeSlide = WHEEL_SLOTS[activeSlot];

  const handleSelect = (targetSlot: number) => {
    let delta = targetSlot - activeSlot;
    if (delta > slotCount / 2) delta -= slotCount;
    if (delta < -slotCount / 2) delta += slotCount;
    if (delta !== 0) {
      setStepIndex((prev) => prev + delta);
    }
  };

  return (
    <section
      id="learn-more"
      aria-labelledby="research-heading"
      className={cn(
        "relative flex min-h-screen w-full flex-col justify-center overflow-hidden py-10 sm:py-12 lg:h-screen lg:py-0",
        className
      )}
    >
      <div className="mx-auto grid w-[92%] grid-cols-1 items-center gap-12 px-4 sm:w-[85%] sm:px-6 lg:w-[70%] lg:grid-cols-12 lg:gap-6">
        {/* Left column: info for the image currently at horizontal slope 0 */}
        <div className="flex flex-col gap-6 lg:col-span-4">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              Research · {activeSlide.code} / {activeSlide.category}
            </span>
            <h2
              id="research-heading"
              className="font-heading text-2xl leading-tight font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              {activeSlide.title}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              {activeSlide.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => setStepIndex((prev) => prev - 1)}
                aria-label="Previous research item"
              >
                <ArrowUpIcon className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => setStepIndex((prev) => prev + 1)}
                aria-label="Next research item"
              >
                <ArrowDownIcon className="size-4" />
              </Button>
              <span className="ml-2 font-mono text-xs text-muted-foreground">
                {activeSlide.code} / 0{RESEARCH_SLIDES.length}
              </span>
            </div>

            <Link
              href={activeSlide.href}
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-foreground transition-opacity hover:opacity-75"
            >
              <span>Explore study</span>
              <ArrowUpRightIcon
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Mobile (< lg): clean full-width slope-0 active image directly below the details text */}
        <div className="w-full lg:hidden">
          <div className="relative aspect-video w-full overflow-hidden rounded-md bg-card shadow-md">
            <Image
              key={activeSlide.code}
              src={activeSlide.image}
              alt={activeSlide.title}
              sizes="(max-width: 640px) 92vw, 85vw"
              className="size-full object-cover"
            />
          </div>
        </div>

        {/* Desktop (lg+): 100vh semicircle wheel anchored at the right edge; slides stand orthogonally 30° apart */}
        <div className="hidden items-center justify-center lg:pointer-events-none lg:static lg:col-span-8 lg:flex">
          <div
            className="pointer-events-auto relative lg:absolute lg:top-1/2 lg:right-0 lg:flex lg:size-[clamp(540px,84vh,840px)] lg:shrink-0 lg:translate-x-[54%] lg:-translate-y-1/2 lg:items-center lg:justify-center lg:[--orbit-r:clamp(238px,37vh,370px)]"
            aria-label="Research circular image slider"
          >
            {/* Bigger outer circle (slides stand orthogonally on this rim) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6%] rounded-full border border-border/90"
            />
            {/* Smaller inner circle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[22%] rounded-full border border-dashed border-border/50"
            />
            {/* Slope-0 horizontal axis pointing left toward the info panel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-0 flex w-1/2 -translate-y-1/2 items-center"
            >
              <span className="h-px w-full bg-border" />
            </div>

            {/* Rotating 12-slot wheel (30° steps; left semicircle displays 3 slides at 150°, 180°, 210°) */}
            <div
              className="absolute inset-0 transition-transform duration-500 ease-out"
              style={{
                transform: `rotate(${-stepIndex * stepDeg}deg)`,
              }}
            >
              {WHEEL_SLOTS.map((slide, index) => {
                const isActive = index === activeSlot;
                const baseAngle = 180 + index * stepDeg;

                return (
                  <button
                    key={`${slide.code}-${index}`}
                    type="button"
                    onClick={() => handleSelect(index)}
                    aria-label={`Select ${slide.title}`}
                    aria-pressed={isActive}
                    style={{
                      transform: `rotate(${baseAngle}deg) translateX(calc(var(--orbit-r) + var(--slide-pull, 0px))) translateX(50%) rotate(180deg)`,
                    }}
                    className={cn(
                      "group absolute top-1/2 left-1/2 -mt-16 -ml-28 h-32 w-56 transition-all duration-500 ease-out [--slide-pull:0px] focus-visible:outline-none",
                      isActive
                        ? "z-20 [--slide-pull:clamp(12px,2.5vw,56px)]"
                        : "z-10"
                    )}
                  >
                    <div
                      className={cn(
                        "size-full origin-right overflow-hidden rounded-md bg-card transition-all duration-500 ease-out group-focus-visible:ring-2 group-focus-visible:ring-ring",
                        isActive
                          ? "scale-[1.75] shadow-xl opacity-100 xl:scale-[2.05]"
                          : "scale-100 opacity-70 hover:opacity-95"
                      )}
                    >
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        sizes="(min-width: 1280px) 520px, 420px"
                        className="size-full object-cover"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
