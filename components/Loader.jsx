"use client";

import { useEffect, useState } from "react";
import Wordmark from "./Wordmark";

export default function Loader() {
  const [gone, setGone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setGone(true), 1150);
    const t2 = setTimeout(() => setHidden(true), 1700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink transition-opacity duration-500 ${
        gone ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <Wordmark className="text-3xl sm:text-4xl" />
      <div className="relative mt-5 h-[3px] w-44 overflow-hidden rounded-full bg-surface">
        <div className="absolute inset-y-0 w-1/3 rounded-full bg-accent animate-loaderSweep" />
      </div>
      <p className="mt-4 text-xs uppercase tracking-[0.3em] text-muted">Mobile Auto Detailing</p>
    </div>
  );
}
