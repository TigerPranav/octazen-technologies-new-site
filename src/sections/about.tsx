"use client";

import Badge from "@/components/badge";
import Card from "@/components/card";
import SlideEffect from "@/components/slide-effect";

const values = [
  {
    title: "Client-Focused Design",
    description:
      "Every solution is built around your business goals and your users' needs.",
  },
  {
    title: "Agile, Flexible Delivery",
    description:
      "We build in short cycles and use regular feedback to deliver on time and on budget.",
  },
  {
    title: "Scalable Architecture",
    description:
      "Your product can grow with your business, from first MVP to Enterprise scale.",
  },
  {
    title: "Quality First",
    description:
      "Thorough testing and code reviews keep the software reliable and ready for production.",
  },
];

const commitments = [
  "Keep clients informed at every stage",
  "Stay patient and understanding throughout the process",
  "Solve problems early, before they block progress",
  "Use up-to-date technical knowledge effectively",
  "Keep improving with every delivery",
];

export default function About() {
  return (
    <section
      id="about"
      className="space-y-6 sm:space-y-7 md:space-y-8 lg:space-y-10 mx-auto text-center"
    >
      <SlideEffect>
        <Badge number={1} text="About Octazen" />
      </SlideEffect>

      <SlideEffect>
        <h2 className="text-header text-balance font-medium leading-tight pb-1 text-black">
          About Us
        </h2>
      </SlideEffect>

      <SlideEffect className="px-2 sm:px-10 md:px-0 w-full md:max-w-3/4 mx-auto text-base md:text-lg">
        Founded by seasoned industry professionals, Octazen is an IT company
        specializing in custom mobile and web app development alongside
        AI-powered solutions. We build intuitive, user-centric products
        designed to scale with your business.
      </SlideEffect>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 text-start">
        <SlideEffect
          direction="right"
          className="col-span-1 lg:col-span-3 h-full"
          isSpring={false}
        >
          <Card>
            <h3 className="text-title text-black font-medium">
              Our Story
            </h3>
            <p>
              We design and develop software with a focus on creativity,
              precision, and performance. By combining good design with solid
              engineering, we turn ideas into useful digital products.
            </p>
            <p>
              Our team uses current technologies and agile methods to build
              reliable solutions. We work closely with our clients and keep
              improving as we go, so every stage of a project is clear and
              dependable.
            </p>
          </Card>
        </SlideEffect>

        <SlideEffect
          direction="left"
          duration={1.3}
          className="col-span-1 lg:col-span-2 h-full"
          isSpring={false}
        >
          <Card>
            <h3 className="text-title text-black font-medium">
              Our Commitments
            </h3>
            <ul className="space-y-3">
              {commitments.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </SlideEffect>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-start">
        {values.map((value, index) => (
          <SlideEffect key={value.title} isSpring={false} delay={index * 0.05}>
            <Card>
              <h3 className="text-title text-black font-medium">{value.title}</h3>
              <p>{value.description}</p>
            </Card>
          </SlideEffect>
        ))}
      </div>
    </section>
  );
}
