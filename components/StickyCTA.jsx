"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";

export default function StickyCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-[70] p-3 transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-md gap-2 rounded-2xl border border-accent/30 bg-ink/95 p-2 shadow-[0_-8px_40px_rgba(0,0,0,0.5)] backdrop-blur">
        <a
          href={`tel:${site.phoneDial}`}
          className="flex-1 rounded-xl border border-surface py-3 text-center font-display text-sm font-bold uppercase tracking-wide text-cream"
        >
          Call now
        </a>
        <a
          href="#book"
          className="flex-1 rounded-xl bg-accent py-3 text-center font-display text-sm font-bold uppercase tracking-wide text-ink"
        >
          Book a detail
        </a>
      </div>
    </div>
  );
}
