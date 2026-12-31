import { Footer } from "@/components/footer";
import { ForSection } from "@/components/for-section";
import HeroSection from "@/components/hero-section";
import { Navbar } from "@/components/navbar";
import { PoweredBySection } from "@/components/powered-by-section";
import { ResearchSection } from "@/components/research-section";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col overflow-x-clip bg-zinc-50 font-sans dark:bg-black">
      <Navbar className="w-[92%] max-w-none sm:w-[85%] lg:w-[70%]" />
      <HeroSection />
      <ForSection className="mx-auto w-[92%] sm:w-[85%] lg:w-[70%]" />
      <PoweredBySection className="mx-auto w-[92%] sm:w-[85%] lg:w-[70%]" />
      <ResearchSection className="mx-auto w-[92%] sm:w-[85%] lg:w-[70%]" />
      <Footer className="mx-auto w-[92%] sm:w-[85%] lg:w-[70%]" />
    </div>
  );
}
