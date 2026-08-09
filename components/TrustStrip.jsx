"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";

function CountUp({ value, suffix }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    if (!el) return;

    const run = () => {
      if (started.current) return;
      started.current = true;
      if (reduce) {
        setDisplay(value);
        return;
      }
      const dur = 1400;
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setDisplay(Math.round(eased * value));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="font-display text-3xl font-extrabold text-accent sm:text-4xl">
      {display}
      {suffix}
    </span>
  );
}

export default function TrustStrip() {
  return (
    <section aria-label="PowerLuxe by the numbers" className="border-y border-surface bg-surface/40">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-8 px-4 py-10 sm:px-6 md:grid-cols-4">
        {site.stats.map((s) => (
          <div key={s.label} className="text-center">
            <CountUp value={s.value} suffix={s.suffix} />
            <p className="mt-2 text-xs font-medium uppercase tracking-wider text-muted sm:text-sm">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
