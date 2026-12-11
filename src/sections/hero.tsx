"use client";

import SlideEffect from "@/components/slide-effect";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const settings = {
  eyebrow: "Innovate. Elevate. Succeed.",
  headline: "Mobile, Web, and AI Products for Growing Businesses",
  subheadline:
    "Octazen Technologies LLP designs and builds scalable mobile and web apps, AI-powered solutions, and enterprise software.",
  proof:
    "Recent work includes a healthcare platform, a college site, courier software, construction oversight, and a fiduciary app.",
  mainCTA: {
    content: "Start Your Project",
    href: "#contact",
  },
  secondaryCTA: {
    content: "View Our Work",
    href: "#work",
  },
};

export default function Hero() {
  return (
    <div className="relative z-10">
      <section className="flex flex-col gap-8 lg:gap-10 items-center text-center">
        <SlideEffect>
          <p className="text-xs tracking-[0.16em] uppercase text-[#0A3494] font-semibold sm:text-sm sm:tracking-[0.18em]">
            {settings.eyebrow}
          </p>
        </SlideEffect>

        <h1 className="text-hero font-semibold tracking-tight leading-[1.12] pb-1 max-w-4xl text-balance text-black">
          {settings.headline}
        </h1>

        <SlideEffect
          delay={0}
          className="text-base md:text-lg px-2 sm:px-10 md:px-0 md:max-w-3/4 mx-auto text-neutral-900 font-medium"
        >
          {settings.subheadline}
        </SlideEffect>

        <p className="max-w-2xl text-sm font-medium text-neutral-800 sm:text-base">
          {settings.proof}
        </p>

        <SlideEffect className="flex flex-col gap-8 items-center justify-center w-full">
          <div className="flex flex-col md:flex-row items-center w-full justify-center gap-3 md:gap-4">
            <Button href={settings.mainCTA.href} size="lg" className="w-full md:w-auto">
              {settings.mainCTA.content}
              <ArrowRight />
            </Button>

            <Button href={settings.secondaryCTA.href} size="lg" className="w-full md:w-auto" variant="secondary">
              {settings.secondaryCTA.content}
            </Button>
          </div>
        </SlideEffect>
      </section>
    </div>
  );
}
