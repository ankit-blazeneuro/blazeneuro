import type { ReactNode } from "react";
import { AtomIcon } from "@solar-icons/react/line-duotone/atom";
import { CpuBoltIcon } from "@solar-icons/react/line-duotone/cpu-bolt";
import { Rocket2Icon } from "@solar-icons/react/line-duotone/rocket-2";
import { cn } from "@/lib/utils";

const SPLIT_BOX_COLORS = [
  "bg-[#F0F0F0]",
  "bg-[#D9D9D9]",
  "bg-[#BDBDBD]",
  "bg-[#2E2E2E]",
] as const;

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
        "flex min-h-44 flex-col justify-between gap-4 rounded-3xl p-5 sm:min-h-52 sm:p-6 dark:bg-card",
        className
      )}
    >
      <div className="text-foreground">{icon}</div>
      <div className="flex flex-col gap-1.5">
        <h3 className="font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {title}
        </h3>
        <p className="text-xs leading-relaxed text-foreground/75 sm:text-sm dark:text-muted-foreground">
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
          <div className="flex flex-col justify-start gap-3 lg:col-span-4">
            <h2
              id="for-heading"
              className="font-heading text-left text-2xl leading-tight font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              Built for Researchers, Engineers, and Visionaries.
            </h2>
            <p className="max-w-sm text-left text-sm leading-relaxed text-muted-foreground">
              Tools, architectures, and low-latency systems designed to turn
              sparse signals into scalable intelligence.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:col-span-8">
            <AudienceCard
              icon={<AtomIcon size={24} />}
              title="Researchers"
              description="Model sparse graphs, run reproducible studies, and inspect signal behavior cleanly."
              className="bg-[#EFEFEF] sm:translate-x-10 lg:translate-x-16"
            />
            <div className="hidden min-h-44 sm:block sm:min-h-52">
              <svg
                viewBox="0 0 320 208"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="size-full"
              >
                <path
                  d="M 135 207.5 L 291 207.5 A 28 28 0 0 0 319 179.5 L 319 28.5 A 28 28 0 0 0 271.53 8.38 L 115.53 159.38 A 28 28 0 0 0 135 207.5 Z"
                  className="fill-[#242424] dark:fill-card"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          <div className="hidden min-h-44 grid-cols-2 grid-rows-2 gap-2.5 sm:grid sm:min-h-52 sm:gap-3">
            {SPLIT_BOX_COLORS.map((bgClass, index) => (
              <div
                key={index}
                className={cn("rounded-2xl dark:bg-card", bgClass)}
              />
            ))}
          </div>
          <AudienceCard
            icon={<CpuBoltIcon size={24} />}
            title="Engineers"
            description="Ship deterministic inference pipelines with low-latency routing and compact footprints."
            className="bg-[#E5E5E5]"
          />
          <div className="hidden min-h-44 sm:block sm:min-h-52">
            <svg
              viewBox="0 0 240 208"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="size-full"
            >
              <path
                d="M 25 207 L 215 207 A 24 24 0 0 0 239 183 L 239 25 A 24 24 0 0 0 215 1 L 196 1 C 172 1 166 54 138 56 C 114 58 102 36 86 38 C 68 40 58 1 36 1 L 25 1 A 24 24 0 0 0 1 25 L 1 183 A 24 24 0 0 0 25 207 Z"
                className="fill-[#D1D1D1] dark:fill-card"
              />
            </svg>
          </div>
          <AudienceCard
            icon={<Rocket2Icon size={24} />}
            title="Visionaries"
            description="Turn complex sensory and spatial data into adaptive intelligence at scale."
            className="bg-[#DCDCDC]"
          />
        </div>
      </div>
    </section>
  );
}
