"use client";

import Badge from "@/components/badge";
import SlideEffect from "@/components/slide-effect";
import { Button } from "@/components/ui/button";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";

type Inquiry = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  subject: string;
  message: string;
};

const services = [
  "Mobile App Development",
  "Web Application Development",
  "API Development & Integration",
  "UI/UX Design",
  "Cloud & DevOps",
  "AI Integration",
];

const fieldClass =
  "rounded-xl bg-white px-4 py-3 text-base text-black outline-none focus:ring-2 focus:ring-primary/40";

function ServiceField() {
  const [open, setOpen] = useState(false);
  const [above, setAbove] = useState(false);
  const [value, setValue] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const openMenu = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    const bounds = buttonRef.current?.closest(".page-scroll")?.getBoundingClientRect();
    if (rect) {
      const limitTop = bounds?.top ?? 0;
      const limitBottom = bounds?.bottom ?? window.innerHeight;
      const spaceBelow = limitBottom - rect.bottom;
      const spaceAbove = rect.top - limitTop;
      setAbove(spaceBelow < 240 && spaceAbove > spaceBelow);
    }
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`relative ${open ? "z-20" : ""}`}>
      <input type="hidden" name="service" value={value} />
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => (open ? setOpen(false) : openMenu())}
        className={`${fieldClass} flex w-full items-center justify-between gap-3 text-left`}
      >
        <span className={value ? "text-black" : "text-black/40"}>
          {value || "Select a service..."}
        </span>
        <ChevronDown
          className={`size-4 shrink-0 text-black/50 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul
          role="listbox"
          className={`absolute left-0 right-0 z-20 max-h-64 overflow-y-auto rounded-xl bg-white py-1.5 text-base text-black shadow-[0_12px_32px_rgba(10,52,148,0.12)] ring-1 ring-black/5 ${
            above ? "bottom-[calc(100%+0.375rem)]" : "top-[calc(100%+0.375rem)]"
          }`}
        >
          {services.map((service) => {
            const selected = value === service;
            return (
              <li key={service}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setValue(service);
                    setOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left transition-colors hover:bg-[#F3F7FC] ${
                    selected ? "bg-[#F3F7FC] text-primary" : ""
                  }`}
                >
                  {service}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function Contact() {
  const [sent, setSent] = useState<Inquiry | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const inquiry: Inquiry = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      company: String(data.get("company") ?? ""),
      service: String(data.get("service") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
      });
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setError(payload.error || "The message could not be sent. Please email us directly.");
        return;
      }
      setSent(inquiry);
    } catch {
      setError("The message could not be sent. Please email us directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="space-y-6 sm:space-y-7 md:space-y-8 lg:space-y-10 mx-auto text-center"
    >
      <SlideEffect>
        <Badge number={9} text="Get In Touch" />
      </SlideEffect>

      <SlideEffect>
        <h2 className="text-header text-balance font-medium leading-tight pb-1 text-black">
          Let&apos;s Build Something Together
        </h2>
      </SlideEffect>

      <SlideEffect className="px-2 sm:px-10 md:px-0 w-full md:max-w-3/4 mx-auto text-base md:text-lg">
        Have a project in mind? Send a message and we usually reply within
        24 hours.
      </SlideEffect>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 text-start">
        <div className="lg:col-span-2 space-y-4">
          <a
            href="mailto:contact@octazentechnologies.com"
            className="flex gap-3 rounded-2xl bg-secondary p-5 text-black"
          >
            <Mail className="text-primary shrink-0" />
            <span>
              <span className="block text-sm text-foreground">Email</span>
              contact@octazentechnologies.com
            </span>
          </a>
          <a
            href="tel:+919890983532"
            className="flex gap-3 rounded-2xl bg-secondary p-5 text-black"
          >
            <Phone className="text-primary shrink-0" />
            <span>
              <span className="block text-sm text-foreground">Phone</span>
              +91 989 098 3532
              <span className="mt-1 block text-sm text-foreground">
                Usually within 24 hours
              </span>
            </span>
          </a>
          <div className="flex gap-3 rounded-2xl bg-secondary p-5 text-black">
            <MapPin className="text-primary shrink-0" />
            <span>
              <span className="block text-sm text-foreground">Location</span>
              2nd Floor, Shrisathi tower
              <br />
              saneguruji vasahat, RADHANAGRI ROD
              <br />
              Saneguruji, Radhanagari Rd
              <br />
              Kolhapur, Maharashtra 416011
            </span>
          </div>
        </div>

        {sent ? (
          <div className="lg:col-span-3 rounded-2xl bg-secondary p-6 md:p-8 text-black space-y-3">
            <p className="text-title font-medium">Thanks, {sent.name}.</p>
            <p className="text-base">
              Your message was sent to contact@octazentechnologies.com. We will
              reply to {sent.email}.
            </p>
          </div>
        ) : (
        <form
          onSubmit={onSubmit}
          className="lg:col-span-3 rounded-2xl bg-secondary p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <label className="flex flex-col gap-2 text-sm text-black">
            Full Name
            <input
              required
              name="name"
              placeholder="John Doe"
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-black">
            Email Address
            <input
              required
              type="email"
              name="email"
              placeholder="you@company.com"
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-black">
            Phone
            <input
              name="phone"
              placeholder="+91 ..."
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-black">
            Company
            <input
              name="company"
              placeholder="Your Company"
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-black sm:col-span-2">
            Service Interested In
            <ServiceField />
          </label>
          <label className="flex flex-col gap-2 text-sm text-black sm:col-span-2">
            Subject
            <input
              required
              name="subject"
              placeholder="Project Discussion"
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-black sm:col-span-2">
            Message
            <textarea
              required
              name="message"
              rows={5}
              placeholder="Tell us about your project..."
              className={`${fieldClass} resize-y`}
            />
          </label>
          {error && (
            <p className="sm:col-span-2 text-sm text-red-700">{error}</p>
          )}
          <div className="sm:col-span-2">
            <Button type="submit" size="lg" disabled={sending}>
              {sending ? "Sending..." : "Send Message"}
            </Button>
          </div>
        </form>
        )}
      </div>
    </section>
  );
}
