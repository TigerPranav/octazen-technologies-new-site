"use client";

import Badge from "@/components/badge";
import SlideEffect from "@/components/slide-effect";
import { useState } from "react";

const categories = [
  "All",
  "Frontend",
  "Backend",
  "Mobile",
  "Database",
  "Cloud",
  "DevOps",
  "Tools",
  "AI & Design",
] as const;

type Category = (typeof categories)[number];

const icon = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;

const technologies: {
  name: string;
  icon: string;
  category: Exclude<Category, "All">;
}[] = [
  { name: "React.js", icon: icon("react/react-original.svg"), category: "Frontend" },
  { name: "TypeScript", icon: icon("typescript/typescript-original.svg"), category: "Frontend" },
  { name: "Angular", icon: icon("angular/angular-original.svg"), category: "Frontend" },
  { name: "Node.js", icon: icon("nodejs/nodejs-original.svg"), category: "Backend" },
  { name: "ASP.NET Core", icon: icon("dotnetcore/dotnetcore-original.svg"), category: "Backend" },
  { name: "Python", icon: icon("python/python-original.svg"), category: "Backend" },
  { name: "C#", icon: icon("csharp/csharp-original.svg"), category: "Backend" },
  { name: "React Native", icon: icon("react/react-original.svg"), category: "Mobile" },
  { name: "Flutter", icon: icon("flutter/flutter-original.svg"), category: "Mobile" },
  { name: "MongoDB", icon: icon("mongodb/mongodb-original.svg"), category: "Database" },
  { name: "PostgreSQL", icon: icon("postgresql/postgresql-original.svg"), category: "Database" },
  { name: "SQL Server", icon: icon("microsoftsqlserver/microsoftsqlserver-plain.svg"), category: "Database" },
  { name: "Firebase", icon: icon("firebase/firebase-plain.svg"), category: "Database" },
  { name: "Azure", icon: icon("azure/azure-original.svg"), category: "Cloud" },
  { name: "AWS", icon: icon("amazonwebservices/amazonwebservices-original.svg"), category: "Cloud" },
  { name: "GCP", icon: icon("googlecloud/googlecloud-original.svg"), category: "Cloud" },
  { name: "Docker", icon: icon("docker/docker-original.svg"), category: "DevOps" },
  { name: "Figma", icon: icon("figma/figma-original.svg"), category: "Tools" },
  { name: "Vite", icon: icon("vitejs/vitejs-original.svg"), category: "Tools" },
  { name: "Tailwind CSS", icon: icon("tailwindcss/tailwindcss-original.svg"), category: "Frontend" },
  { name: "OpenAI / Copilot", icon: "https://cdn.simpleicons.org/githubcopilot", category: "AI & Design" },
];

export default function TechStack() {
  const [active, setActive] = useState<Category>("All");
  const visible =
    active === "All"
      ? technologies
      : technologies.filter((item) => item.category === active);

  return (
    <section
      id="tech"
      className="space-y-6 sm:space-y-7 md:space-y-8 lg:space-y-10 mx-auto text-center"
    >
      <SlideEffect>
        <Badge number={3} text="Tech Stack" />
      </SlideEffect>

      <SlideEffect>
        <h2 className="text-header text-balance font-medium leading-tight pb-1 text-black">
          Our Technical Expertise
        </h2>
      </SlideEffect>

      <SlideEffect className="px-2 sm:px-10 md:px-0 w-full md:max-w-3/4 mx-auto text-base md:text-lg">
        With expertise across more than 20 technologies spanning frontend,
        backend, mobile, cloud and AI, we always choose the right tool for the
        job.
      </SlideEffect>

      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
              active === category
                ? "bg-primary text-white"
                : "bg-secondary text-black hover:bg-muted"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {visible.map((tech) => (
          <span
            key={`${tech.category}-${tech.name}`}
            className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-4 py-2 text-sm font-medium text-black shadow-sm"
          >
            <img
              src={tech.icon}
              alt=""
              width={18}
              height={18}
              className="size-[18px]"
            />
            {tech.name}
          </span>
        ))}
      </div>
    </section>
  );
}
