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
    <div className="flex flex-1 flex-col overflow-x-clip bg-zinc-50 font-sans dark:bg-black">
      <Navbar className="w-[92%] max-w-none sm:w-[85%] lg:w-[70%]" />
      <section
        id="hero-section"
        className="relative mx-auto -mt-[4.625rem] flex min-h-[100svh] w-full flex-col overflow-hidden bg-shader-bg pt-[4.625rem] sm:mt-0 sm:min-h-[calc(100vh-4.625rem)] sm:w-[85%] sm:overflow-visible sm:bg-transparent sm:pt-0 lg:h-[calc(100vh-4.625rem)] lg:w-[70%]"
      >
        <HeroAnimation
          className="pointer-events-none absolute inset-0 size-full overflow-hidden bg-shader-bg sm:hidden"
          morphClassName="absolute inset-x-0 top-[44%] bottom-[10%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/30 to-black/70 sm:hidden"
        />
        <main className="relative z-10 flex min-h-0 w-full flex-1 flex-col gap-6 px-5 pt-10 pb-8 sm:gap-8 sm:px-6 sm:pt-10 sm:pb-8">
          <div className="grid w-full grid-cols-1 items-start gap-4 md:grid-cols-12 md:items-end md:gap-12">
            <h1 className="text-left text-3xl leading-tight font-semibold tracking-tight text-white uppercase sm:text-4xl sm:text-foreground lg:text-5xl md:col-span-8">
              Where Data Sparks Ideas and Neurons Build Intelligence.
            </h1>
            <p className="max-w-xs text-left text-sm leading-snug font-normal text-zinc-300 sm:text-base sm:text-muted-foreground md:col-span-4 md:justify-self-end">
              Blazing the Future, Beyond the Boundaries of Intelligence.
            </p>
          </div>
          <div className="flex min-h-0 w-full flex-1 flex-col gap-6 sm:gap-5">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="-translate-y-1.5">
                <Link
                  href="#learn-more"
                  className={cn(
                    buttonVariants({ variant: "link", size: "lg" }),
                    "text-white underline sm:text-primary"
                  )}
                >
                  Learn More
                </Link>
              </div>
              <div className="translate-y-1.5">
                <Link
                  href="#get-started"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "from-white to-neutral-200 text-neutral-950 hover:from-neutral-100 hover:to-neutral-300 sm:from-neutral-800 sm:to-neutral-950 sm:text-white sm:hover:from-neutral-700 sm:hover:to-neutral-900 sm:dark:from-white sm:dark:to-neutral-200 sm:dark:text-neutral-950 sm:dark:hover:from-neutral-100 sm:dark:hover:to-neutral-300"
                  )}
                >
                  Get Started
                </Link>
              </div>
            </div>
            <div className="mt-auto flex min-h-0 w-full flex-col items-stretch gap-3 sm:mt-0 sm:flex-1 sm:flex-row sm:gap-6">
              <HeroAnimation
                className="hidden sm:relative sm:block sm:min-h-[340px] sm:min-w-0 sm:flex-1 sm:overflow-hidden sm:bg-shader-bg lg:min-h-[240px]"
                morphClassName="absolute inset-0"
              />
              <div className="flex shrink-0 items-center justify-center">
                <span className="font-heading text-base font-semibold tracking-[0.36em] whitespace-nowrap text-white/90 uppercase sm:text-2xl sm:tracking-[0.28em] sm:text-foreground sm:[writing-mode:vertical-rl] xl:text-3xl">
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
