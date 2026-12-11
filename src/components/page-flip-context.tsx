"use client";

import { createContext, useContext } from "react";

export const SECTION_PAGES: Record<string, number> = {
  "/": 0,
  "#about": 1,
  "#services": 2,
  "#tech": 3,
  "#work": 4,
  "#insights": 8,
  "#contact": 9,
};

export const PAGE_COUNT = 11;

type PageFlipValue = {
  page: number;
  goTo: (index: number) => void;
};

const PageFlipContext = createContext<PageFlipValue | null>(null);

export function PageFlipProvider({
  value,
  children,
}: {
  value: PageFlipValue;
  children: React.ReactNode;
}) {
  return <PageFlipContext.Provider value={value}>{children}</PageFlipContext.Provider>;
}

export function usePageFlip() {
  return useContext(PageFlipContext);
}
