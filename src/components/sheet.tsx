"use client";

import { forwardRef } from "react";

const Sheet = forwardRef<
  HTMLDivElement,
  {
    tone: "white" | "blue";
    hero?: boolean;
    children: React.ReactNode;
  }
>(function Sheet({ tone, hero, children }, ref) {
  return (
    <div
      ref={ref}
      className={`page-sheet relative bg-white ${tone === "blue" ? "band-blue" : ""}`}
    >
      {hero && (
        <>
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url(/octazen-hero.jpg?v=desk)" }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.86)_0%,rgba(255,255,255,0.55)_46%,rgba(255,255,255,0.22)_100%)]"
            aria-hidden
          />
        </>
      )}
      <div className="page-scroll relative z-10">
        <div
          className={`mx-auto max-w-5xl px-4 xl:px-0 ${
            hero ? "pt-28 pb-16 md:pt-32 md:pb-24" : "pt-28 pb-16 md:pt-32 md:pb-24"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
});

export default Sheet;
