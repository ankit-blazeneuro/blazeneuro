import Image from "next/image";
import { cn } from "@/lib/utils";

interface GridTile {
  id: string;
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  sizes: string;
}

const TOP_RIGHT_TILES: GridTile[] = [
  {
    id: "01",
    src: "/assets/researches/research_2.png",
    alt: "SparePulse industrial spare parts and verified stockist matching platform",
    label: "SparePulse / Supply Chain",
    width: 1915,
    height: 956,
    sizes: "(max-width: 768px) 45vw, 18vw",
  },
  {
    id: "02",
    src: "/assets/researches/research_4.png",
    alt: "Quantitative commodity analytics and Z-score spread tracking suite",
    label: "Quant / Telemetry",
    width: 1915,
    height: 956,
    sizes: "(max-width: 768px) 45vw, 18vw",
  },
];

const MIDDLE_ROW_TILES: Array<GridTile & { colClass: string }> = [
  {
    id: "03",
    src: "/assets/researches/research_1.png",
    alt: "RedR by BlazeNeuro geospatial hydrodynamic wave propagation dashboard",
    label: "01 — Hydrodynamic Wave Propagation",
    width: 1920,
    height: 1048,
    sizes: "(max-width: 768px) 92vw, 30vw",
    colClass: "md:col-span-5",
  },
  {
    id: "04",
    src: "/assets/researches/research_3.png",
    alt: "CareMatrix emergency coordination with spatial alerts and patient consent",
    label: "02 — CareMatrix",
    width: 1920,
    height: 1080,
    sizes: "(max-width: 768px) 92vw, 18vw",
    colClass: "md:col-span-3",
  },
  {
    id: "05",
    src: "/assets/researches/research_4.png",
    alt: "Quantitative commodity analytics and Z-score spread tracking suite",
    label: "03 — Quant Z-Score Engine",
    width: 1915,
    height: 956,
    sizes: "(max-width: 768px) 92vw, 24vw",
    colClass: "md:col-span-4",
  },
];

function EditorialTile({
  tile,
  className,
}: {
  tile: GridTile;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "group relative overflow-hidden border border-border bg-card dark:border-white/15 dark:bg-[#0A0A0A]",
        className
      )}
    >
      <Image
        src={tile.src}
        alt={tile.alt}
        width={tile.width}
        height={tile.height}
        sizes={tile.sizes}
        className="block h-auto w-full grayscale contrast-115 transition-[filter] duration-500 group-hover:grayscale-[25%] dark:brightness-90 dark:group-hover:brightness-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 px-3.5 py-2.5 font-mono text-[10px] tracking-[0.16em] text-white/95 uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {tile.label}
      </figcaption>
    </figure>
  );
}

/** Theme-adaptive Swiss asymmetrical modular grid preserving original image dimensions. */
export function ResearchSection({ className }: { className?: string }) {
  return (
    <section
      id="learn-more"
      aria-labelledby="research-heading"
      className="w-full bg-zinc-50 pt-12 pb-20 text-foreground sm:pt-16 sm:pb-28 lg:pt-44 lg:pb-36 xl:pt-48 dark:bg-black"
    >
      <div className={cn("px-4 sm:px-6", className)}>
        {/* Top Row: Large upper-left headline + two small original-ratio panels upper-right */}
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-4">
          <div className="flex flex-col gap-4 pb-2 md:col-span-6 md:pr-6 md:pb-8">
            <span className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              01 / Research
            </span>
            <h2
              id="research-heading"
              className="text-4xl leading-[0.94] font-semibold tracking-[-0.04em] text-foreground uppercase sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Selected Studies &amp; Systems.
            </h2>
          </div>

          <div className="grid grid-cols-2 items-start gap-3 sm:gap-4 md:col-span-5 md:col-start-8">
            {TOP_RIGHT_TILES.map((tile) => (
              <EditorialTile key={tile.id} tile={tile} className="w-full" />
            ))}
          </div>
        </div>

        {/* Middle Row: 3 original-dimension panels in asymmetrical 5 / 3 / 4 tracks */}
        <div className="mt-8 grid grid-cols-1 items-start gap-3 sm:mt-12 sm:gap-4 md:mt-14 md:grid-cols-12">
          {MIDDLE_ROW_TILES.map((tile) => (
            <EditorialTile
              key={tile.id}
              tile={tile}
              className={cn("w-full", tile.colClass)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
