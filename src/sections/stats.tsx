"use client";

import Badge from "@/components/badge";
import Card from "@/components/card";
import SlideEffect from "@/components/slide-effect";

const metrics: { value: string; label: string; date?: boolean }[] = [
  { value: "21 July 2025", label: "Founded", date: true },
  { value: "5", label: "Projects Delivered" },
  { value: "5", label: "Happy Clients" },
  { value: "21", label: "Technologies Used" },
];

const highlights = [
  "Founded on 21 July 2025",
  "Agile approach with a client-first mindset",
  "Clear communication with milestone-based reporting",
  "Timely MVP delivery, with room to expand later",
  "A dedicated and passionate technical team",
  "End-to-end development, from design to deployment",
];

export default function Stats() {
  return (
    <section className="space-y-6 sm:space-y-7 md:space-y-8 lg:space-y-10 mx-auto text-center">
      <SlideEffect>
        <Badge number={5} text="By the Numbers" />
      </SlideEffect>

      <SlideEffect>
        <h2 className="text-header text-balance font-medium leading-tight pb-1 text-black">
          Why Businesses Choose Octazen
        </h2>
      </SlideEffect>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-2xl bg-secondary px-4 py-6">
            {metric.date ? (
              <>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
                  {metric.label}
                </p>
                <p className="mt-2 text-2xl font-medium leading-tight text-black md:text-3xl">
                  {metric.value}
                </p>
              </>
            ) : (
              <>
                <p className="text-3xl font-medium text-black md:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm md:text-base">{metric.label}</p>
              </>
            )}
          </div>
        ))}
      </div>

      <p className="text-sm md:text-base">Our Work shows these 5 projects.</p>

      <SlideEffect isSpring={false}>
        <Card className="text-start">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </SlideEffect>
    </section>
  );
}
