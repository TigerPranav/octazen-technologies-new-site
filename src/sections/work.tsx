"use client";

import Badge from "@/components/badge";
import SlideEffect from "@/components/slide-effect";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const filters = [
  "All Projects",
  "Mobile Apps",
  "Web Apps",
  "Full Stack",
  "API & Backend",
  "Enterprise",
  "AI Solutions",
] as const;

type Filter = (typeof filters)[number];

const techIcon = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;

const techIcons: Record<string, string> = {
  "React.js": techIcon("react/react-original.svg"),
  React: techIcon("react/react-original.svg"),
  "React 18": techIcon("react/react-original.svg"),
  "React Native": techIcon("react/react-original.svg"),
  ".NET": techIcon("dotnetcore/dotnetcore-original.svg"),
  "ASP.NET Core": techIcon("dotnetcore/dotnetcore-original.svg"),
  "SQL Server": techIcon("microsoftsqlserver/microsoftsqlserver-plain.svg"),
  Vite: techIcon("vitejs/vitejs-original.svg"),
  TypeScript: techIcon("typescript/typescript-original.svg"),
  "Tailwind CSS": techIcon("tailwindcss/tailwindcss-original.svg"),
  "Node.js": techIcon("nodejs/nodejs-original.svg"),
  MongoDB: techIcon("mongodb/mongodb-original.svg"),
  Azure: techIcon("azure/azure-original.svg"),
};

type Project = {
  title: string;
  platform: string;
  category: string;
  description: string;
  tech: string[];
  featured?: boolean;
  tags: Filter[];
  image: string;
};

const projects: Project[] = [
  {
    title: "Healthcare System",
    platform: "Web, iOS, Android",
    category: "Healthcare",
    description:
      "A secure web portal and mobile apps for doctors, staff, and patients. They cover registration, appointments, records, notifications, and dashboards, and the system is live on web, iOS, and Android.",
    tech: ["React.js", "React Native", ".NET", "SQL Server"],
    tags: ["Web Apps", "Mobile Apps"],
    image: "/projects/healthcare.jpg",
  },
  {
    title:
      "Sanjeevan Engineering & Technology Institute: AI-Powered College Website and Multilingual Student Assistant",
    platform: "Web",
    category: "Education",
    description:
      "A full-stack web platform for engineering colleges, with a modern, responsive design and a multilingual AI assistant for students.",
    tech: ["React 18", "Vite", "TypeScript", "Tailwind CSS"],
    featured: true,
    tags: ["Web Apps", "Full Stack", "AI Solutions"],
    image: "/projects/sanjeevan.jpg",
  },
  {
    title: "Mahadev Courier ERP (Mahadev Enterprises)",
    platform: "Web",
    category: "Courier and logistics",
    description:
      "A web-based courier management system built for Mahadev Enterprises to handle its daily courier operations.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    featured: true,
    tags: ["Web Apps", "Full Stack"],
    image: "/projects/courier.jpg",
  },
  {
    title: "Construction Oversight System",
    platform: "Web, Mobile",
    category: "Construction",
    description:
      "A central project management platform for tracking multi-site construction work, workforce, and compliance documents.",
    tech: ["React.js", "Node.js", "MongoDB", "Azure"],
    tags: ["Web Apps", "Mobile Apps", "Full Stack"],
    image: "/projects/construction.jpg",
  },
  {
    title: "Fiduciary Management System",
    platform: "iOS, Android",
    category: "Financial services",
    description:
      "An enterprise-grade mobile app that lets fiduciaries manage portfolios, track assets, and create compliance reports in real time.",
    tech: ["React Native", "ASP.NET Core", "SQL Server", "Azure"],
    featured: true,
    tags: ["Mobile Apps", "Enterprise", "API & Backend"],
    image: "/projects/fiduciary.jpg",
  },
];

function TechChips({ tech, onDark = false }: { tech: string[]; onDark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tech.map((name) => (
        <li
          key={name}
          className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${
            onDark ? "bg-white/95 text-black" : "bg-[#F3F7FC] text-black"
          }`}
        >
          {techIcons[name] && (
            <img src={techIcons[name]} alt="" className="size-3.5 shrink-0" />
          )}
          {name}
        </li>
      ))}
    </ul>
  );
}

function shortestOffset(index: number, current: number, length: number) {
  let diff = index - current;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  return diff;
}

export default function Work() {
  const [active, setActive] = useState<Filter>("All Projects");
  const [index, setIndex] = useState(0);
  const [wide, setWide] = useState(false);
  const [detail, setDetail] = useState<Project | null>(null);
  const visible =
    active === "All Projects"
      ? projects
      : projects.filter((project) => project.tags.includes(active));

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const update = () => setWide(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const goTo = (next: number) => {
    if (visible.length === 0) return;
    setIndex((next + visible.length) % visible.length);
  };

  const project = visible[index];
  const spread = wide ? 200 : 104;
  const cardWidth = wide ? 360 : 236;
  const cardHeight = wide ? 300 : 252;

  useEffect(() => {
    if (!detail) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDetail(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [detail]);

  return (
    <section
      id="work"
      className="space-y-6 sm:space-y-7 md:space-y-8 lg:space-y-10 mx-auto text-center"
    >
      <SlideEffect>
        <Badge number={4} text="Our Work" />
      </SlideEffect>

      <SlideEffect>
        <h2 className="text-header text-balance font-medium leading-tight pb-1 text-black">
          Projects That Make an Impact
        </h2>
      </SlideEffect>

      <SlideEffect className="px-2 sm:px-10 md:px-0 w-full md:max-w-3/4 mx-auto text-base md:text-lg">
        We have delivered digital solutions for clients across many industries,
        from healthcare to fintech.
      </SlideEffect>

      <div className="flex flex-wrap justify-center gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => {
              setActive(filter);
              setIndex(0);
              setDetail(null);
            }}
            className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
              active === filter
                ? "bg-primary text-white"
                : "bg-secondary text-black hover:bg-muted"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {project ? (
        <div>
          <motion.div
            className="cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              if (info.offset.x < -40) goTo(index + 1);
              else if (info.offset.x > 40) goTo(index - 1);
            }}
          >
          <div
            className="relative mx-auto h-[280px] w-full md:h-[340px]"
            style={{ perspective: 1400 }}
          >
            {visible.map((item, itemIndex) => {
              const offset = shortestOffset(itemIndex, index, visible.length);
              const distance = Math.abs(offset);
              if (distance > 2) return null;
              const activeCard = offset === 0;

              return (
                <motion.div
                  key={item.title}
                  onClick={() => goTo(itemIndex)}
                  animate={{
                    x: `calc(-50% + ${offset * spread}px)`,
                    y: "-50%",
                    rotateY: offset * -46,
                    scale: activeCard ? 1 : 0.84 - distance * 0.06,
                    z: activeCard ? 120 : -distance * 90,
                    opacity: distance === 2 ? 0.72 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                  style={{
                    zIndex: 20 - distance,
                    width: cardWidth,
                    height: cardHeight,
                    transformStyle: "preserve-3d",
                  }}
                  className={`absolute left-1/2 top-1/2 overflow-hidden rounded-2xl text-left shadow-[0_18px_40px_rgba(10,52,148,0.28)] ${
                    activeCard ? "ring-0" : ""
                  }`}
                >
                  <div className="relative flex h-full w-full flex-col justify-end p-3.5 text-white md:p-4">
                    <img
                      src={item.image}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041833]/92 via-[#041833]/45 to-[#041833]/15" />
                    <p className="relative text-xs uppercase tracking-wider text-white/80">
                      {item.category}
                    </p>
                    <p className="relative mt-1 line-clamp-2 text-sm font-medium leading-snug md:text-base">
                      {item.title}
                    </p>
                    {activeCard && (
                      <>
                        <div className="relative mt-2">
                          <TechChips tech={item.tech} onDark />
                        </div>
                        <button
                          type="button"
                          onPointerDown={(event) => event.stopPropagation()}
                          onClick={(event) => {
                            event.stopPropagation();
                            setDetail(item);
                          }}
                          className="relative mt-2 inline-flex w-fit rounded-full bg-white px-3 py-1 text-xs font-medium text-[#0A3494]"
                        >
                          See Details
                        </button>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
          </motion.div>

          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => goTo(index - 1)}
              className="flex size-10 items-center justify-center rounded-full border border-black/10 bg-white text-black shadow-sm"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {visible.map((item, dot) => (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`Show project ${dot + 1}`}
                  onClick={() => goTo(dot)}
                  className={`h-2 rounded-full transition-all ${
                    dot === index ? "w-6 bg-primary" : "w-2 bg-black/20"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => goTo(index + 1)}
              className="flex size-10 items-center justify-center rounded-full border border-black/10 bg-white text-black shadow-sm"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      ) : (
        <p className="text-sm">No projects in this category yet.</p>
      )}

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {detail && (
              <motion.div
                data-project-dialog
                className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <button
                  type="button"
                  aria-label="Close project details"
                  className="absolute inset-0 bg-[#041833]/55"
                  onClick={() => setDetail(null)}
                />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="project-detail-title"
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 340, damping: 30 }}
                  className="relative max-h-[min(40rem,88dvh)] w-full max-w-lg overflow-y-auto rounded-2xl bg-white text-left shadow-[0_24px_60px_rgba(10,52,148,0.28)]"
                >
                  <img
                    src={detail.image}
                    alt=""
                    className="h-44 w-full object-cover sm:h-52"
                  />
                  <button
                    type="button"
                    aria-label="Close"
                    onClick={() => setDetail(null)}
                    className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white/95 text-black shadow-sm"
                  >
                    <X size={18} />
                  </button>
                  <div className="space-y-4 p-5 md:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-secondary px-2.5 py-1 text-black">
                        {detail.category}
                      </span>
                      <span className="rounded-full bg-secondary px-2.5 py-1 text-black">
                        {detail.platform}
                      </span>
                      {detail.featured && (
                        <span className="rounded-full bg-primary px-2.5 py-1 text-white">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3
                      id="project-detail-title"
                      className="text-title font-medium leading-snug text-black"
                    >
                      {detail.title}
                    </h3>
                    <p className="text-base text-[#3f4650]">{detail.description}</p>
                    <TechChips tech={detail.tech} />
                    <Button href="#contact" onClick={() => setDetail(null)}>
                      Discuss this project
                    </Button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
