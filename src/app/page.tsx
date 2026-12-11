import SiteShell from "@/components/site-shell";
import Sheet from "@/components/sheet";
import About from "@/sections/about";
import Contact from "@/sections/contact";
import Footer from "@/sections/footer";
import Hero from "@/sections/hero";
import Industries from "@/sections/industries";
import Insights from "@/sections/insights";
import Services from "@/sections/services";
import Stats from "@/sections/stats";
import TechStack from "@/sections/tech-stack";
import Testimonials from "@/sections/testimonials";
import Work from "@/sections/work";

export default function HomePage() {
  return (
    <SiteShell>
      <Sheet tone="white" hero>
        <Hero />
      </Sheet>
      <Sheet tone="blue">
        <About />
      </Sheet>
      <Sheet tone="white">
        <Services />
      </Sheet>
      <Sheet tone="blue">
        <TechStack />
      </Sheet>
      <Sheet tone="white">
        <Work />
      </Sheet>
      <Sheet tone="blue">
        <Stats />
      </Sheet>
      <Sheet tone="white">
        <Testimonials />
      </Sheet>
      <Sheet tone="blue">
        <Industries />
      </Sheet>
      <Sheet tone="white">
        <Insights />
      </Sheet>
      <Sheet tone="blue">
        <Contact />
      </Sheet>
      <Sheet tone="white">
        <Footer />
      </Sheet>
    </SiteShell>
  );
}
