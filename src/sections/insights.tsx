"use client";

import Badge from "@/components/badge";
import Card from "@/components/card";
import SlideEffect from "@/components/slide-effect";

const topics = [
  {
    title: "Building Scalable React Native Apps",
    category: "Mobile Development",
    summary:
      "Best practices for designing mobile apps that can grow while staying fast and reliable.",
  },
  {
    title: "Why ASP.NET Core is Perfect for Enterprise APIs",
    category: "Backend",
    summary:
      "A closer look at building fast, secure REST APIs with ASP.NET Core, and why many enterprises choose it.",
  },
  {
    title: "Integrating AI into Your Mobile App: A Practical Guide",
    category: "AI & Innovation",
    summary:
      "How to add AI features, from OpenAI to on-device models, in ways that truly improve the user experience.",
  },
];

export default function Insights() {
  return (
    <section
      id="insights"
      className="space-y-6 sm:space-y-7 md:space-y-8 lg:space-y-10 mx-auto text-center"
    >
      <SlideEffect>
        <Badge number={8} text="Blog" />
      </SlideEffect>

      <SlideEffect>
        <h2 className="text-header text-balance font-medium leading-tight pb-1 text-black">
          Blog
        </h2>
      </SlideEffect>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-start">
        {topics.map((topic) => (
          <Card key={topic.title}>
            <p className="text-xs uppercase tracking-wider text-primary md:text-sm">
              {topic.category}
            </p>
            <h3 className="text-title text-black font-medium">{topic.title}</h3>
            <p>{topic.summary}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
