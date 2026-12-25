import CircularCarousel, {
  type CircularCarouselItem,
} from "@/components/circular-carousel";
import { cn } from "@/lib/utils";

const RESEARCH_ITEMS: CircularCarouselItem[] = [
  {
    src: "/assets/researches/research_1.png",
    alt: "RedR by BlazeNeuro geospatial hydrodynamic wave propagation dashboard",
    title: "Hydrodynamic Wave Propagation & Dam Simulation",
    subtitle: "RedR · Geospatial AI",
  },
  {
    src: "/assets/researches/research_2.png",
    alt: "SparePulse industrial spare parts and verified stockist matching platform",
    title: "Instant Industrial Spare Parts Matching",
    subtitle: "SparePulse · Supply Chain",
  },
  {
    src: "/assets/researches/research_3.png",
    alt: "CareMatrix emergency coordination with spatial alerts and patient consent",
    title: "Real-Time Spatial Alerts & Verified Consent",
    subtitle: "CareMatrix · Health Tech",
  },
  {
    src: "/assets/researches/research_4.png",
    alt: "Quantitative commodity analytics and Z-score spread tracking suite",
    title: "Commodity Price Normalization & Z-Score Engine",
    subtitle: "Quant · Analytics Suite",
  },
  {
    src: "/assets/researches/research_1.png",
    alt: "RedR by BlazeNeuro breach outflow and basin storage simulation",
    title: "Breach Outflow & Basin Storage Telemetry",
    subtitle: "RedR · Geospatial AI",
  },
  {
    src: "/assets/researches/research_2.png",
    alt: "SparePulse rapid inventory indexing and supplier matching interface",
    title: "Rapid Inventory Indexing & Fulfillment",
    subtitle: "SparePulse · Supply Chain",
  },
  {
    src: "/assets/researches/research_3.png",
    alt: "CareMatrix blockchain-verified emergency coordination workflow",
    title: "Cryptographic Emergency Coordination",
    subtitle: "CareMatrix · Health Tech",
  },
  {
    src: "/assets/researches/research_4.png",
    alt: "Bullion open interest and margin spread analytics dashboard",
    title: "High-Frequency Spread & Margin Analytics",
    subtitle: "Quant · Analytics Suite",
  },
];

/** 100vh research section powered by the React Bits CircularCarousel component. */
export function ResearchSection({ className }: { className?: string }) {
  return (
    <section
      id="learn-more"
      aria-labelledby="research-heading"
      className={cn(
        "flex min-h-screen w-full flex-col justify-center px-4 py-8 sm:px-6 sm:py-10 lg:h-screen",
        className
      )}
    >
      <div className="mb-3 flex flex-col items-center gap-2 text-center sm:mb-4">
        <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
          Research
        </span>
        <h2
          id="research-heading"
          className="font-heading text-2xl leading-tight font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
        >
          Selected Studies & Systems.
        </h2>
      </div>

      <div className="relative h-[520px] w-full flex-1 sm:h-[580px] lg:min-h-[560px]">
        <CircularCarousel
          items={RESEARCH_ITEMS}
          preset="cylinder"
          intro="rise"
          cardWidth={360}
          aspectRatio={16 / 10}
          gap={32}
          speed={14}
          cornerRadius={16}
          fadeColor="var(--background)"
          captions
          captionPosition="top"
        />
      </div>
    </section>
  );
}
