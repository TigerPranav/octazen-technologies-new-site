"use client";

import Badge from "@/components/badge";
import Card from "@/components/card";
import SlideEffect from "@/components/slide-effect";

const industries = [
  {
    title: "Healthcare",
    focus: "HIPAA-compliant apps for clinics and healthcare providers.",
  },
  {
    title: "Finance and Fintech",
    focus: "Secure fintech and banking solutions.",
  },
  {
    title: "Real Estate",
    focus: "Property platforms and construction tools.",
  },
  {
    title: "E-Commerce",
    focus: "End-to-end e-commerce and retail systems.",
  },
  {
    title: "Education",
    focus: "EdTech and learning management (LMS) platforms.",
  },
  {
    title: "Logistics",
    focus: "Fleet management and tracking systems.",
  },
  {
    title: "Manufacturing",
    focus: "ERP and production monitoring tools.",
  },
  {
    title: "Retail",
    focus: "POS and omnichannel retail solutions.",
  },
];

export default function Industries() {
  return (
    <section
      id="industries"
      className="space-y-6 sm:space-y-7 md:space-y-8 lg:space-y-10 mx-auto text-center"
    >
      <SlideEffect>
        <Badge number={7} text="Industries" />
      </SlideEffect>

      <SlideEffect>
        <h2 className="text-header text-balance font-medium leading-tight pb-1 text-black">
          Industries We Serve
        </h2>
      </SlideEffect>

      <SlideEffect className="px-2 sm:px-10 md:px-0 w-full md:max-w-3/4 mx-auto text-base md:text-lg">
        We know the industries we work in, so we understand your business and
        not just the technology.
      </SlideEffect>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-start">
        {industries.map((industry) => (
          <Card key={industry.title} className="p-6 md:p-6">
            <h3 className="text-title text-black font-medium">{industry.title}</h3>
            <p>{industry.focus}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
