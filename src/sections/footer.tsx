"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

const services = [
  { title: "Mobile App Development", href: "#services" },
  { title: "Web Development", href: "#services" },
  { title: "API Integration", href: "#services" },
  { title: "UI/UX Design", href: "#services" },
  { title: "Cloud & DevOps", href: "#services" },
  { title: "AI Integration", href: "#services" },
];

const company = [
  { title: "About", href: "#about" },
  { title: "Portfolio", href: "#work" },
  { title: "Blog", href: "#insights" },
  { title: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="w-full space-y-10">
      <div className="rounded-2xl bg-secondary p-8 md:p-12 text-center space-y-5">
        <h2 className="text-header text-balance font-medium leading-tight text-black pb-1">
          Ready to build something great?
        </h2>
        <p className="text-base md:text-lg">Let&apos;s turn your vision into a powerful digital product.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button href="#contact" size="lg">
            Start a Project
          </Button>
          <Button href="https://wa.me/919890983532" size="lg" variant="secondary">
            WhatsApp Us
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm md:text-base border-t border-border pt-10">
        <div className="space-y-3">
          <p className="text-black font-medium">Octazen Technologies LLP</p>
          <p>
            Innovate. Elevate. Succeed. We build digital products that deliver
            real results.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-black font-medium">Services</p>
          {services.map((item) => (
            <Link key={item.title} href={item.href} className="block hover:text-black">
              {item.title}
            </Link>
          ))}
        </div>

        <div className="space-y-2">
          <p className="text-black font-medium">Company</p>
          {company.map((item) => (
            <Link key={item.title} href={item.href} className="block hover:text-black">
              {item.title}
            </Link>
          ))}
          <Link href="/privacy" className="block hover:text-black">
            Privacy Policy
          </Link>
          <Link href="/terms" className="block hover:text-black">
            Terms of Service
          </Link>
        </div>

        <div className="space-y-2">
          <p className="text-black font-medium">Contact</p>
          <a href="mailto:contact@octazentechnologies.com" className="block">
            contact@octazentechnologies.com
          </a>
          <a href="tel:+919890983532" className="block">
            +91 989 098 3532
          </a>
          <p>
            2nd Floor, Shrisathi tower
            <br />
            saneguruji vasahat, RADHANAGRI ROD
            <br />
            Saneguruji, Radhanagari Rd
            <br />
            Kolhapur, Maharashtra 416011
          </p>
        </div>
      </div>

      <p className="text-center text-sm pb-8">
        © 2026 Octazen Technologies LLP. All rights reserved.
      </p>
    </footer>
  );
}
