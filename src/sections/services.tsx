"use client";

import Badge from "@/components/badge";
import Card from "@/components/card";
import SlideEffect from "@/components/slide-effect";
import {
  Brain,
  Cloud,
  Code2,
  Globe,
  Palette,
  Smartphone,
} from "lucide-react";

const services = [
  {
    title: "Mobile App Development",
    description:
      "Native and cross-platform apps for iOS and Android with a smooth user experience.",
    icon: Smartphone,
  },
  {
    title: "Web Application Development",
    description:
      "Modern, scalable web apps built with current frameworks and best practices.",
    icon: Globe,
  },
  {
    title: "API Development & Integration",
    description:
      "Reliable REST APIs and third-party integrations that connect your digital systems.",
    icon: Code2,
  },
  {
    title: "UI/UX Design",
    description:
      "Clear, easy-to-use interfaces based on user-centered design and modern design systems.",
    icon: Palette,
  },
  {
    title: "Cloud & DevOps",
    description:
      "Scalable cloud infrastructure and CI/CD pipelines for stable, high-performing deployments.",
    icon: Cloud,
  },
  {
    title: "AI Integration",
    description:
      "AI-powered features inside your apps to automate tasks and provide useful insights.",
    icon: Brain,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="space-y-6 sm:space-y-7 md:space-y-8 lg:space-y-10 mx-auto text-center"
    >
      <SlideEffect>
        <Badge number={2} text="What We Do" />
      </SlideEffect>

      <SlideEffect>
        <h2 className="text-header text-balance font-medium leading-tight pb-1 text-black">
          Software & Service Offerings
        </h2>
      </SlideEffect>

      <SlideEffect className="px-2 sm:px-10 md:px-0 w-full md:max-w-3/4 mx-auto text-base md:text-lg">
        We offer the platforms and professional services your business needs
        for steady digital growth.
      </SlideEffect>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-start">
        {services.map((service, index) => (
          <SlideEffect key={service.title} isSpring={false} delay={index * 0.04}>
            <Card>
              <service.icon className="text-primary" size={28} />
              <h3 className="text-title text-black font-medium">{service.title}</h3>
              <p>{service.description}</p>
            </Card>
          </SlideEffect>
        ))}
      </div>
    </section>
  );
}
