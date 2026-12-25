import type { ReactNode } from "react";
import { AtomIcon } from "@solar-icons/react/line-duotone/atom";
import { CpuBoltIcon } from "@solar-icons/react/line-duotone/cpu-bolt";
import { Rocket2Icon } from "@solar-icons/react/line-duotone/rocket-2";
import { cn } from "@/lib/utils";

const SPLIT_BOX_COUNT = 4;

interface AudienceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}

function AudienceCard({
  icon,
  title,
  description,
  className,
}: AudienceCardProps) {
  return (
    <div
      className={cn(
        "flex min-h-44 flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-5 sm:min-h-52 sm:p-6",
        className
      )}
    >
      <div className="text-foreground">{icon}</div>
      <div className="flex flex-col gap-1.5">
        <h3 className="font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {title}
        </h3>
        <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}

/** Minimal monochrome "For" section (`#for`) combining audience cards and custom geometric accents. */
export function ForSection({ className }: { className?: string }) {
  return (
    <section
      id="for"
      aria-labelledby="for-heading"
      className={cn(
        "flex min-h-screen w-full flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 lg:h-screen",
        className
      )}
    >
      <div className="flex flex-col gap-4 sm:gap-6">
        <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-6 lg:grid-cols-12">
          <div className="flex items-start lg:col-span-4">
            <h2
              id="for-heading"
              className="font-heading text-left text-2xl leading-tight font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              Built for Researchers, Engineers, and Visionaries.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:col-span-8">
            <AudienceCard
              icon={<AtomIcon size={24} />}
              title="Researchers"
              description="Model sparse graphs, run reproducible studies, and inspect signal behavior cleanly."
              className="sm:translate-x-10 lg:translate-x-16"
            />
            <div className="min-h-44 sm:min-h-52">
              <svg
                viewBox="0 0 320 208"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="size-full"
              >
                <path
                  d="M 135 207.5 L 291 207.5 A 28 28 0 0 0 319 179.5 L 319 28.5 A 28 28 0 0 0 271.53 8.38 L 115.53 159.38 A 28 28 0 0 0 135 207.5 Z"
                  className="fill-card stroke-border"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          <div className="grid min-h-44 grid-cols-2 grid-rows-2 gap-2.5 sm:min-h-52 sm:gap-3">
            {Array.from({ length: SPLIT_BOX_COUNT }, (_, index) => (
              <div
                key={index}
                className="rounded-2xl border border-border bg-card"
              />
            ))}
          </div>
          <AudienceCard
            icon={<CpuBoltIcon size={24} />}
            title="Engineers"
            description="Ship deterministic inference pipelines with low-latency routing and compact footprints."
          />
          <div className="min-h-44 sm:min-h-52">
            <svg
              viewBox="0 0 240 208"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="size-full"
            >
              <path
                d="M 25 207 L 215 207 A 24 24 0 0 0 239 183 L 239 25 A 24 24 0 0 0 215 1 L 196 1 C 172 1 166 54 138 56 C 114 58 102 36 86 38 C 68 40 58 1 36 1 L 25 1 A 24 24 0 0 0 1 25 L 1 183 A 24 24 0 0 0 25 207 Z"
                className="fill-card stroke-border"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
          <AudienceCard
            icon={<Rocket2Icon size={24} />}
            title="Visionaries"
            description="Turn complex sensory and spatial data into adaptive intelligence at scale."
          />
        </div>
      </div>
    </section>
  );
}
