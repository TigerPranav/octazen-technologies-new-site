"use client";

import Logo from "./logo";
import Link from "next/link";
import { Button } from "./ui/button";
import { AlignJustify, X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-m";
import { useLenis } from "lenis/react";
import { SECTION_PAGES, usePageFlip } from "@/components/page-flip-context";
import { useCallback, useEffect, useRef, useState } from "react";

const settings = {
  navLinks: [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Tech", href: "#tech" },
    { name: "Work", href: "#work" },
    { name: "Blog", href: "#insights" },
    { name: "Contact", href: "#contact" },
  ],
  cta: {
    content: "Start Your Project",
    href: "#contact",
  },
};

function NavLink({
  name,
  href,
  active,
  onSelect,
  layoutId,
}: {
  name: string;
  href: string;
  active: boolean;
  onSelect: () => void;
  layoutId: string;
}) {
  return (
    <motion.div className="group relative inline-flex" whileHover={{ y: -1 }} transition={{ type: "spring", stiffness: 500, damping: 30 }}>
      <Link
        href={href}
        title={name}
        onClick={onSelect}
        className={`relative inline-flex px-3.5 py-2 text-sm transition-colors duration-200 ${
          active ? "font-semibold text-[#0A3494]" : "font-medium text-neutral-900 group-hover:text-[#0A3494]"
        }`}
      >
        <span
          className={`absolute inset-0 rounded-full bg-[#1A6FE8]/0 transition-colors duration-200 ${
            active ? "" : "group-hover:bg-[#1A6FE8]/8"
          }`}
        />
        {active && (
          <motion.span
            layoutId={layoutId}
            className="absolute inset-0 rounded-full bg-[#1A6FE8]/12"
            transition={{ type: "spring", stiffness: 520, damping: 42, mass: 0.7 }}
          />
        )}
        <span className="relative">{name}</span>
        {active && (
          <motion.span
            layoutId={`${layoutId}-line`}
            className="absolute inset-x-3.5 bottom-1.5 h-0.5 rounded-full bg-[#1A6FE8]"
            transition={{ type: "spring", stiffness: 560, damping: 40, mass: 0.6 }}
          />
        )}
      </Link>
    </motion.div>
  );
}

function hrefForPage(page: number) {
  if (page <= 0) return "";
  let href = "";
  let best = -1;
  for (const link of settings.navLinks) {
    const index = SECTION_PAGES[link.href];
    if (index <= page && index > best) {
      best = index;
      href = link.href;
    }
  }
  return href;
}

export default function Navbar() {
  const flip = usePageFlip();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [scrollActive, setScrollActive] = useState("");
  const active = flip ? hrefForPage(flip.page) : scrollActive;
  const lastToggle = useRef(0);

  const toggleMenu = (event?: { preventDefault?: () => void; stopPropagation?: () => void }) => {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    const now = performance.now();
    if (now - lastToggle.current < 500) return;
    lastToggle.current = now;
    setIsOpen((open) => !open);
  };

  const select = (href: string) => {
    setIsOpen(false);
    if (flip) {
      flip.goTo(SECTION_PAGES[href]);
      return;
    }
    setScrollActive(href);
  };

  const syncActive = useCallback(() => {
    const line = Math.min(168, window.innerHeight * 0.22);
    let current = "";
    for (const link of settings.navLinks) {
      const section = document.getElementById(link.href.slice(1));
      if (!section) continue;
      if (section.getBoundingClientRect().top <= line) current = link.href;
    }
    setScrollActive(current);
  }, []);

  useLenis(syncActive);

  useEffect(() => {
    if (flip) return;
    syncActive();
    window.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("resize", syncActive);
    return () => {
      window.removeEventListener("scroll", syncActive);
      window.removeEventListener("resize", syncActive);
    };
  }, [flip, syncActive]);

  return (
    <header className="fixed top-4 inset-x-0 z-[80] touch-manipulation px-4">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between rounded-full border border-black/10 bg-white px-3 shadow-[0_10px_40px_rgba(10,52,148,0.12)] md:px-4">
        <Link
          href="/"
          title="Octazen Technologies"
          id="Logo"
          className="flex h-full shrink-0 items-center"
          onClick={(event) => {
            if (flip) {
              event.preventDefault();
              flip.goTo(0);
              return;
            }
            setScrollActive("");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Logo />
        </Link>

        <div className="items-center justify-center gap-5 hidden lg:flex">
          <ul className="flex items-center justify-center gap-3 select-none">
            {settings.navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  name={link.name}
                  href={link.href}
                  active={active === link.href}
                  onSelect={() => select(link.href)}
                  layoutId="nav-active"
                />
              </li>
            ))}
          </ul>

          <Button href={settings.cta.href} size="sm">
            {settings.cta.content}
          </Button>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="flex size-11 items-center justify-center text-black lg:hidden touch-manipulation"
          onTouchEnd={toggleMenu}
          onClick={toggleMenu}
        >
          {!isOpen && <AlignJustify size={20} />}
          {isOpen && <X size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mx-auto mt-3 max-w-5xl rounded-3xl border border-black/10 bg-white shadow-[0_10px_40px_rgba(10,52,148,0.12)] lg:hidden"
          >
            <div className="flex flex-col p-6 space-y-6">
              <ul className="flex flex-col items-start gap-2 select-none">
                {settings.navLinks.map((link) => (
                  <li key={link.name} className="w-fit">
                    <NavLink
                      name={link.name}
                      href={link.href}
                      active={active === link.href}
                      onSelect={() => select(link.href)}
                      layoutId="nav-active-mobile"
                    />
                  </li>
                ))}
              </ul>

              <Button
                href={settings.cta.href}
                className="w-full"
                onClick={() => setIsOpen(false)}
              >
                {settings.cta.content}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
