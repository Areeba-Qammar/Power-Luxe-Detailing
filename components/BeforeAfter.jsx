"use client";

import { useCallback, useRef, useState } from "react";
import Reveal from "./Reveal";
import { site } from "@/config/site";

function Slider({ pair }) {
  const wrapRef = useRef(null);
  const [pos, setPos] = useState(50);

  const setFromClientX = useCallback((clientX) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(98, Math.max(2, p)));
  }, []);

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e) => {
    if (e.buttons !== 1) return;
    setFromClientX(e.clientX);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(2, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(98, p + 4));
  };

  return (
    <figure>
      <div
        ref={wrapRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        className="relative aspect-[4/3] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl border border-surface"
      >
        <img
          src={pair.after}
          alt={`${pair.label} after detailing`}
          loading="lazy"
          draggable="false"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img
            src={pair.before}
            alt={`${pair.label} before detailing`}
            loading="lazy"
            draggable="false"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        {/* handle */}
        <div
          role="slider"
          aria-label={`Compare before and after, ${pair.label}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="absolute inset-y-0 z-10 w-[3px] bg-accent outline-none"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent bg-ink text-accent shadow-lg">
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
              <path d="M5 1 1 7l4 6M13 1l4 6-4 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-cream backdrop-blur">
          Before
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">
          After
        </span>
      </div>
      <figcaption className="mt-3 text-center text-sm font-medium text-muted">
        {pair.label}, drag to compare
      </figcaption>
    </figure>
  );
}

export default function BeforeAfter() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          The proof
        </p>
        <h2 className="mt-3 text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Before and after, same car
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted">
          Drag the gold handle. Demo note: the before images are simulated from our real photos
          while we collect real before shots.
        </p>
      </Reveal>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {site.beforeAfter.map((pair, i) => (
          <Reveal key={pair.label} delay={i * 0.12}>
            <Slider pair={pair} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
