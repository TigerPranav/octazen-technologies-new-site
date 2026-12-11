"use client";

import HTMLFlipBook from "react-pageflip";
import Navbar from "@/components/navbar";
import { PAGE_COUNT, PageFlipProvider, SECTION_PAGES } from "@/components/page-flip-context";
import { useCallback, useEffect, useRef, useState } from "react";

type FlipApi = {
  flipNext: (corner?: "top" | "bottom") => void;
  flipPrev: (corner?: "top" | "bottom") => void;
  flip: (page: number, corner?: "top" | "bottom") => void;
  turnToPage: (page: number) => void;
  getCurrentPageIndex: () => number;
  getState: () => string;
  getFlipController?: () => { setState?: (state: string) => void };
};

type BookHandle = {
  pageFlip: () => FlipApi | null;
};

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const book = useRef<BookHandle>(null);
  const apiRef = useRef<FlipApi | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const pageRef = useRef(0);
  const lock = useRef(false);
  const [page, setPage] = useState(0);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = stage.current;
    if (!node || reduce) return;
    const measure = () => setBox({ w: node.clientWidth, h: node.clientHeight });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [reduce]);

  const remember = useCallback((index: number) => {
    pageRef.current = index;
    setPage(index);
    const hash = Object.entries(SECTION_PAGES).find(([, value]) => value === index)?.[0];
    const next = hash && hash.startsWith("#") ? hash : "/";
    if (`${window.location.pathname}${window.location.hash}` !== `${window.location.pathname}${next === "/" ? "" : next}`) {
      window.history.replaceState(null, "", next);
    }
  }, []);

  const alignTop = useRef(false);

  const showFromStart = useCallback((index: number) => {
    const hash = Object.entries(SECTION_PAGES).find(([, value]) => value === index)?.[0];
    const apply = () => {
      if (document.scrollingElement) document.scrollingElement.scrollTop = 0;
      if (hash?.startsWith("#")) {
        document.querySelectorAll(`[id="${hash.slice(1)}"]`).forEach((el) => {
          const scroller = el.closest(".page-scroll");
          if (scroller instanceof HTMLElement) scroller.scrollTop = 0;
        });
        return;
      }
      document.querySelectorAll(".page-scroll").forEach((node) => {
        if (node instanceof HTMLElement) node.scrollTop = 0;
      });
    };
    apply();
    requestAnimationFrame(apply);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(PAGE_COUNT - 1, index));
      alignTop.current = true;
      showFromStart(next);
      const api = apiRef.current ?? book.current?.pageFlip();
      if (!api || reduce) {
        remember(next);
        const id = Object.entries(SECTION_PAGES).find(([, value]) => value === next)?.[0];
        if (id?.startsWith("#")) {
          document.getElementById(id.slice(1))?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        }
        return;
      }
      if (api.getState() !== "read") api.getFlipController?.()?.setState?.("read");
      api.turnToPage(next);
      remember(next);
      showFromStart(next);
    },
    [reduce, remember, showFromStart],
  );

  useEffect(() => {
    if (reduce) return;
    const release = window.setTimeout(() => {
      lock.current = false;
    }, 1000);
    return () => window.clearTimeout(release);
  }, [page, reduce]);

  useEffect(() => {
    if (reduce) return;
    let wheelDebt = 0;
    let touchStart = 0;

    const scrollerOf = (target: EventTarget | null) =>
      target instanceof Element ? (target.closest(".page-scroll") as HTMLElement | null) : null;

    const atEnd = (el: HTMLElement | null, direction: number) => {
      if (!el) return true;
      if (el.scrollHeight <= el.clientHeight + 2) return true;
      if (direction > 0) return el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
      return el.scrollTop <= 1;
    };

    const flipBy = (direction: number) => {
      const api = apiRef.current ?? book.current?.pageFlip();
      if (!api) return;
      if (api.getState() === "read") lock.current = false;
      if (lock.current || api.getState() !== "read") return;
      const current = api.getCurrentPageIndex();
      if (direction > 0 && current >= PAGE_COUNT - 1) return;
      if (direction < 0 && current <= 0) return;
      lock.current = true;
      if (direction > 0) api.flipNext("top");
      else api.flipPrev("top");
    };

    const inDialog = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest("[data-project-dialog]"));

    const onWheel = (event: WheelEvent) => {
      if (inDialog(event.target)) return;
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const scroller = scrollerOf(event.target);
      if (!atEnd(scroller, event.deltaY)) {
        wheelDebt = 0;
        return;
      }
      event.preventDefault();
      wheelDebt += event.deltaY;
      if (Math.abs(wheelDebt) < 36) return;
      const direction = wheelDebt > 0 ? 1 : -1;
      wheelDebt = 0;
      flipBy(direction);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (inDialog(event.target)) return;
      touchStart = event.changedTouches[0]?.clientY ?? 0;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (inDialog(event.target)) return;
      const end = event.changedTouches[0]?.clientY ?? touchStart;
      const delta = touchStart - end;
      if (Math.abs(delta) < 48) return;
      const scroller = scrollerOf(event.target);
      if (!atEnd(scroller, delta)) return;
      flipBy(delta > 0 ? 1 : -1);
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("wheel", onWheel, true);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [reduce, box]);

  useEffect(() => {
    if (reduce) return;
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !(href in SECTION_PAGES)) return;
      if (anchor.getAttribute("target") === "_blank") return;
      event.preventDefault();
      goTo(SECTION_PAGES[href]);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [goTo, reduce]);

  if (reduce) {
    return (
      <div>
        <Navbar />
        <div>{children}</div>
      </div>
    );
  }

  return (
    <PageFlipProvider value={{ page, goTo }}>
      <Navbar />
      <div ref={stage} className="page-stage h-dvh w-full overflow-hidden bg-white">
        {box && (
          <HTMLFlipBook
            key={`${box.w}x${box.h}`}
            width={box.w}
            height={box.h}
            size="stretch"
            minWidth={box.w}
            maxWidth={box.w}
            minHeight={box.h}
            maxHeight={box.h}
            drawShadow
            flippingTime={900}
            usePortrait
            startZIndex={1}
            autoSize={false}
            maxShadowOpacity={0.55}
            showCover={false}
            mobileScrollSupport
            clickEventForward
            useMouseEvents={false}
            swipeDistance={30}
            showPageCorners={false}
            disableFlipByClick={false}
            startPage={pageRef.current}
            renderOnlyPageLengthChange
            className="page-book"
            style={{ width: "100%", height: "100%" }}
            onInit={(event: { object?: FlipApi }) => {
              if (event.object) apiRef.current = event.object;
              event.object?.turnToPage(pageRef.current);
            }}
            onFlip={(event: { data?: number; object?: FlipApi }) => {
              if (event.object) apiRef.current = event.object;
              if (typeof event.data === "number") remember(event.data);
              lock.current = false;
              if (alignTop.current) {
                alignTop.current = false;
                showFromStart(typeof event.data === "number" ? event.data : pageRef.current);
              }
            }}
            onChangeState={(event: { data?: string; object?: FlipApi }) => {
              if (event.object) apiRef.current = event.object;
              if (event.data === "read") {
                lock.current = false;
                if (alignTop.current) showFromStart(pageRef.current);
              }
            }}
          >
            {children}
          </HTMLFlipBook>
        )}
      </div>
    </PageFlipProvider>
  );
}
