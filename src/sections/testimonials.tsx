"use client";

import Badge from "@/components/badge";
import Card from "@/components/card";
import SlideEffect from "@/components/slide-effect";

const quotes = [
  {
    quote:
      "Working with Octazen Technologies was a great experience. They delivered everything I asked for in my system without any problems. They also suggested extra features and added them to my system, and these have been very useful to me. Thank you, Octazen team, for your work.",
    name: "Mahadev Enterprises",
    role: "Client of Mahadev Courier ERP",
  },
  {
    quote:
      "I am a student at Sanjeevan Engineering & Technology Institute. I wanted to build an AI-based solution for my final project. The Octazen team helped me build it and guided me throughout the project, so I could complete it and make it as good as possible.",
    name: "Amey",
    role: "Student, Sanjeevan Engineering & Technology Institute",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="space-y-6 sm:space-y-7 md:space-y-8 lg:space-y-10 mx-auto text-center"
    >
      <SlideEffect>
        <Badge number={6} text="Client Voices" />
      </SlideEffect>

      <SlideEffect>
        <h2 className="text-header text-balance font-medium leading-tight pb-1 text-black">
          What Our Clients Say
        </h2>
      </SlideEffect>

      <div className="grid grid-cols-1 gap-6 text-start md:grid-cols-2">
        {quotes.map((item) => (
          <SlideEffect key={item.name} isSpring={false}>
            <Card className="h-full">
              <p className="text-base leading-relaxed text-black md:text-lg">&ldquo;{item.quote}&rdquo;</p>
              <div>
                <p className="font-medium text-black">{item.name}</p>
                <p className="text-sm md:text-base">{item.role}</p>
              </div>
            </Card>
          </SlideEffect>
        ))}
      </div>
    </section>
  );
}
