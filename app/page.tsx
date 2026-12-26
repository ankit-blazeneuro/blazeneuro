import Link from "next/link";
import { Footer } from "@/components/footer";
import { ForSection } from "@/components/for-section";
import { HeroAnimation } from "@/components/hero-animation";
import { Navbar } from "@/components/navbar";
import { PoweredBySection } from "@/components/powered-by-section";
import { ResearchSection } from "@/components/research-section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <Navbar className="w-[92%] max-w-none sm:w-[85%] lg:w-[70%]" />
      <section className="relative mx-auto flex min-h-[calc(100vh-4.625rem)] w-[92%] flex-col sm:w-[85%] lg:h-[calc(100vh-4.625rem)] lg:w-[70%]">
        <main className="relative z-10 flex min-h-0 w-full flex-1 flex-col gap-6 px-4 pt-8 pb-6 sm:gap-8 sm:px-6 sm:pt-10 sm:pb-8">
          <div className="grid w-full grid-cols-1 items-start gap-4 md:grid-cols-12 md:items-end md:gap-12">
            <h1 className="text-left text-3xl leading-tight font-semibold tracking-tight text-foreground uppercase sm:text-4xl lg:text-5xl md:col-span-8">
              Where Data Sparks Ideas and Neurons Build Intelligence.
            </h1>
            <p className="max-w-xs text-left text-sm leading-snug font-normal text-muted-foreground sm:text-base md:col-span-4 md:justify-self-end">
              Blazing the Future, Beyond the Boundaries of Intelligence.
            </p>
          </div>
          <div className="flex min-h-0 w-full flex-1 flex-col gap-4 sm:gap-5">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="-translate-y-1.5">
                <Link
                  href="#learn-more"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "lg" }),
                    "border-0 bg-transparent dark:bg-transparent"
                  )}
                >
                  Learn More
                </Link>
              </div>
              <div className="translate-y-1.5">
                <Link
                  href="#get-started"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" })
                  )}
                >
                  Get Started
                </Link>
              </div>
            </div>
            <div className="flex min-h-0 w-full flex-1 flex-col items-stretch gap-3 sm:flex-row sm:gap-6">
              <HeroAnimation className="relative min-h-[320px] min-w-0 flex-1 overflow-hidden bg-shader-bg sm:min-h-[340px] lg:min-h-[240px]" />
              <div className="flex shrink-0 items-center justify-center">
                <span className="font-heading text-lg font-semibold tracking-[0.14em] whitespace-nowrap text-foreground uppercase sm:text-2xl sm:tracking-[0.12em] sm:[writing-mode:vertical-rl] xl:text-3xl">
                  Connecting Neurons
                </span>
              </div>
            </div>
          </div>
        </main>
      </section>
      <ForSection className="mx-auto w-[92%] sm:w-[85%] lg:w-[70%]" />
      <PoweredBySection className="mx-auto w-[92%] sm:w-[85%] lg:w-[70%]" />
      <ResearchSection className="mx-auto w-[92%] sm:w-[85%] lg:w-[70%]" />
      <Footer className="mx-auto w-[92%] sm:w-[85%] lg:w-[70%]" />
    </div>
  );
}
