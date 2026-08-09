"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/config/site";

function Entrance({ children, delay = 0, x = 0, y = 24, className = "" }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink pb-16 pt-28 sm:pt-32 lg:pb-24">
      {/* solid branded background with glow + dot texture, no photo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-dots absolute inset-0 opacity-60" />
        <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-accent/15 blur-[110px] animate-pulseGlow" />
        <div className="absolute -bottom-52 -left-32 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[100px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8">
        {/* headline side */}
        <div>
          <Entrance delay={0.05}>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-surface/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Mobile detailing, Phoenix & Glendale
            </p>
          </Entrance>
          <Entrance delay={0.15}>
            <h1 className="text-balance font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Showroom shine,
              <br />
              <span className="text-accent">delivered to your driveway.</span>
            </h1>
          </Entrance>
          <Entrance delay={0.25}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              PowerLuxe brings pro grade interior and exterior detailing to your home or office.
              You park it, we transform it.
            </p>
          </Entrance>
          <Entrance delay={0.35}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#book"
                className="rounded-full bg-accent px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-ink shadow-[0_8px_30px_rgba(229,178,74,0.35)] transition-transform duration-200 hover:scale-[1.04]"
              >
                Book a detail
              </a>
              <a
                href="#services"
                className="rounded-full border border-cream/20 px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-wide text-cream transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                See packages
              </a>
            </div>
          </Entrance>
        </div>

        {/* floating framed photo side */}
        <Entrance delay={0.3} x={26} y={0} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative animate-floaty">
            {/* glow behind the frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2rem] bg-accent/20 blur-2xl"
            />
            <figure className="relative overflow-hidden rounded-[1.6rem] border border-accent/40 bg-surface shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
              <img
                src={site.heroImage}
                alt={site.heroAlt}
                width={1002}
                height={1226}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover sm:aspect-[5/6]"
                style={{ objectPosition: "50% 62%" }}
              />
              {/* light sweep */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-sweep"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent px-5 pb-4 pt-10 text-sm font-medium text-cream">
                {site.heroCaption}
              </figcaption>
            </figure>

            {/* floating proof badges */}
            <div className="absolute -left-4 top-8 animate-floaty2 sm:-left-8">
              <div className="rounded-2xl border border-accent/30 bg-ink/90 px-4 py-3 shadow-xl backdrop-blur">
                <p className="font-display text-lg font-bold leading-none text-accent">5.0 &#9733;</p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted">
                  Google rating
                </p>
              </div>
            </div>
            <div className="absolute -right-3 bottom-16 animate-floaty sm:-right-7">
              <div className="rounded-2xl border border-accent/30 bg-ink/90 px-4 py-3 shadow-xl backdrop-blur">
                <p className="font-display text-sm font-bold leading-tight text-cream">
                  We come <span className="text-accent">to you</span>
                </p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted">
                  Home or office
                </p>
              </div>
            </div>
          </div>
        </Entrance>
      </div>
    </section>
  );
}
