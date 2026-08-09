"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { site } from "@/config/site";

const CLEAN_THRESHOLD = 0.92;

export default function RubToClean() {
  const wrapRef = useRef(null);
  const dirtRef = useRef(null); // canvas holding the "before" layer that gets erased
  const fxRef = useRef(null); // sparkle overlay canvas
  const clothRef = useRef(null);
  const imgRef = useRef(null); // loaded before image
  const lastPt = useRef(null);
  const particles = useRef([]);
  const fxRaf = useRef(0);
  const sampleTimer = useRef(0);
  const doneRef = useRef(false);
  const reduceRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [ready, setReady] = useState(false);

  const dpr = () => Math.min(2, window.devicePixelRatio || 1);

  const paintDirt = useCallback(() => {
    const canvas = dirtRef.current;
    const img = imgRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !img || !wrap) return;
    const r = dpr();
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    canvas.width = Math.round(w * r);
    canvas.height = Math.round(h * r);
    const fx = fxRef.current;
    if (fx) {
      fx.width = canvas.width;
      fx.height = canvas.height;
    }
    const ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "source-over";
    // cover-fit the before image
    const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
    canvas.style.opacity = "1";
    doneRef.current = false;
    setDone(false);
    setProgress(0);
  }, []);

  useEffect(() => {
    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = new Image();
    img.src = site.rubToClean.before;
    img.onload = () => {
      imgRef.current = img;
      paintDirt();
      setReady(true);
    };
    const onResize = () => paintDirt();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (fxRaf.current) cancelAnimationFrame(fxRaf.current);
      if (sampleTimer.current) clearTimeout(sampleTimer.current);
    };
  }, [paintDirt]);

  // ---- sparkles (skipped under reduced motion) ----
  const fxLoop = useCallback(() => {
    const fx = fxRef.current;
    if (!fx) return;
    const ctx = fx.getContext("2d");
    ctx.clearRect(0, 0, fx.width, fx.height);
    const ps = particles.current;
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06;
      p.life -= 1;
      if (p.life <= 0) {
        ps.splice(i, 1);
        continue;
      }
      const a = p.life / p.maxLife;
      ctx.globalAlpha = a;
      ctx.fillStyle = p.gold ? "#E5B24A" : "#FFFFFF";
      // 4-point star
      ctx.beginPath();
      const s = p.size * (0.6 + 0.4 * a);
      ctx.moveTo(p.x, p.y - s);
      ctx.lineTo(p.x + s * 0.3, p.y - s * 0.3);
      ctx.lineTo(p.x + s, p.y);
      ctx.lineTo(p.x + s * 0.3, p.y + s * 0.3);
      ctx.lineTo(p.x, p.y + s);
      ctx.lineTo(p.x - s * 0.3, p.y + s * 0.3);
      ctx.lineTo(p.x - s, p.y);
      ctx.lineTo(p.x - s * 0.3, p.y - s * 0.3);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (ps.length > 0) {
      fxRaf.current = requestAnimationFrame(fxLoop);
    } else {
      fxRaf.current = 0;
    }
  }, []);

  const spawnSparkles = useCallback(
    (x, y) => {
      if (reduceRef.current) return;
      const ps = particles.current;
      if (ps.length > 90) return;
      const r = dpr();
      for (let i = 0; i < 4; i++) {
        ps.push({
          x: x * r + (Math.random() - 0.5) * 40 * r,
          y: y * r + (Math.random() - 0.5) * 40 * r,
          vx: (Math.random() - 0.5) * 1.6,
          vy: -Math.random() * 1.8 - 0.4,
          size: (3 + Math.random() * 5) * r,
          life: 26 + Math.random() * 18,
          maxLife: 44,
          gold: Math.random() > 0.4,
        });
      }
      if (!fxRaf.current) fxRaf.current = requestAnimationFrame(fxLoop);
    },
    [fxLoop]
  );

  // ---- coverage sampling, throttled, never per frame ----
  const scheduleSample = useCallback(() => {
    if (sampleTimer.current || doneRef.current) return;
    sampleTimer.current = setTimeout(() => {
      sampleTimer.current = 0;
      const canvas = dirtRef.current;
      if (!canvas) return;
      const off = document.createElement("canvas");
      off.width = 48;
      off.height = 36;
      const octx = off.getContext("2d", { willReadFrequently: true });
      octx.drawImage(canvas, 0, 0, 48, 36);
      const data = octx.getImageData(0, 0, 48, 36).data;
      let cleared = 0;
      const total = 48 * 36;
      for (let i = 3; i < data.length; i += 4) {
        if (data[i] < 96) cleared++;
      }
      const p = cleared / total;
      setProgress(p);
      if (p >= CLEAN_THRESHOLD && !doneRef.current) {
        doneRef.current = true;
        setDone(true);
        // finish the job for them
        canvas.style.transition = "opacity 700ms ease";
        canvas.style.opacity = "0";
        // celebratory burst in the middle
        const wrap = wrapRef.current;
        if (wrap && !reduceRef.current) {
          for (let i = 0; i < 10; i++) {
            spawnSparkles(wrap.clientWidth * (0.2 + Math.random() * 0.6), wrap.clientHeight * (0.25 + Math.random() * 0.5));
          }
        }
      }
    }, 450);
  }, [spawnSparkles]);

  // ---- wiping ----
  const wipeAt = useCallback(
    (clientX, clientY) => {
      const wrap = wrapRef.current;
      const canvas = dirtRef.current;
      if (!wrap || !canvas || doneRef.current) return;
      const rect = wrap.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const r = dpr();
      const ctx = canvas.getContext("2d");
      ctx.globalCompositeOperation = "destination-out";
      const brush = Math.max(30, rect.width * 0.055) * r;

      const from = lastPt.current || { x, y };
      const dist = Math.hypot(x - from.x, y - from.y);
      const steps = Math.max(1, Math.round(dist / (brush / r / 3)));
      for (let i = 0; i <= steps; i++) {
        const px = (from.x + ((x - from.x) * i) / steps) * r;
        const py = (from.y + ((y - from.y) * i) / steps) * r;
        const g = ctx.createRadialGradient(px, py, 0, px, py, brush);
        g.addColorStop(0, "rgba(0,0,0,1)");
        g.addColorStop(0.7, "rgba(0,0,0,0.85)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, brush, 0, Math.PI * 2);
        ctx.fill();
      }
      lastPt.current = { x, y };
      spawnSparkles(x, y);
      scheduleSample();

      // move the cloth, direct DOM write, no React state
      const cloth = clothRef.current;
      if (cloth) {
        cloth.style.opacity = "1";
        cloth.style.transform = `translate(${x - 44}px, ${y - 44}px) rotate(${(x + y) % 24 - 12}deg)`;
      }
    },
    [spawnSparkles, scheduleSample]
  );

  const onPointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    lastPt.current = null;
    wipeAt(e.clientX, e.clientY);
  };
  const onPointerMove = (e) => {
    if (e.buttons !== 1 && e.pointerType !== "touch") {
      // hover: just move the cloth hint
      const wrap = wrapRef.current;
      const cloth = clothRef.current;
      if (wrap && cloth && !doneRef.current) {
        const rect = wrap.getBoundingClientRect();
        cloth.style.opacity = "0.9";
        cloth.style.transform = `translate(${e.clientX - rect.left - 44}px, ${e.clientY - rect.top - 44}px) rotate(-6deg)`;
      }
      return;
    }
    wipeAt(e.clientX, e.clientY);
  };
  const onPointerUp = () => {
    lastPt.current = null;
  };
  const onPointerLeave = () => {
    lastPt.current = null;
    const cloth = clothRef.current;
    if (cloth) cloth.style.opacity = "0";
  };

  const reset = () => {
    const canvas = dirtRef.current;
    if (canvas) canvas.style.transition = "";
    paintDirt();
  };

  const pct = Math.min(100, Math.round(progress * 100));

  return (
    <section aria-label="Interactive rub to clean demo" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          Try it yourself
        </p>
        <h2 className="mt-3 text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Rub the grime away
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted">
          Scrub the photo with your finger or mouse and watch a real PowerLuxe interior appear.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="relative mx-auto mt-10 max-w-3xl">
          <div
            ref={wrapRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerLeave}
            className="relative aspect-[16/9] cursor-none touch-none select-none overflow-hidden rounded-2xl border border-accent/30 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
          >
            {/* clean after image underneath */}
            <img
              src={site.rubToClean.after}
              alt="Spotless BMW X5 interior detailed by PowerLuxe"
              draggable="false"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* dirty layer that gets erased */}
            <canvas ref={dirtRef} className="absolute inset-0 h-full w-full" />
            {/* sparkles */}
            <canvas ref={fxRef} className="pointer-events-none absolute inset-0 h-full w-full" />

            {/* cloth cursor */}
            <img
              ref={clothRef}
              src={site.rubToClean.cloth}
              alt=""
              aria-hidden="true"
              draggable="false"
              className="pointer-events-none absolute left-0 top-0 z-10 h-[88px] w-[88px] opacity-0 drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]"
              style={{ transition: "opacity 200ms ease" }}
            />

            {/* hint */}
            {ready && pct === 0 && !done && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="rounded-full bg-ink/75 px-5 py-2.5 text-sm font-semibold text-cream backdrop-blur">
                  Rub to clean &#10024;
                </span>
              </div>
            )}

            {/* success badge, only when nearly fully cleaned */}
            <div
              className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                done ? "scale-100 opacity-100" : "scale-75 opacity-0"
              }`}
            >
              <div className="rounded-2xl border border-accent bg-ink/90 px-7 py-5 text-center shadow-[0_0_50px_rgba(229,178,74,0.35)] backdrop-blur">
                <p className="font-display text-2xl font-extrabold text-accent">PowerLuxe clean!</p>
                <p className="mt-1 text-sm text-muted">This is our actual work, not a filter.</p>
              </div>
            </div>
          </div>

          {/* progress + reset row */}
          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="flex grow items-center gap-3">
              <div className="h-2 grow overflow-hidden rounded-full bg-surface">
                <div
                  className="h-full rounded-full bg-accent transition-[width] duration-300"
                  style={{ width: `${done ? 100 : pct}%` }}
                />
              </div>
              <span className="w-12 text-right font-display text-sm font-bold text-accent">
                {done ? 100 : pct}%
              </span>
            </div>
            <button
              type="button"
              onClick={reset}
              className="rounded-full border border-surface px-4 py-2 text-xs font-bold uppercase tracking-wider text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Dirty it again
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
