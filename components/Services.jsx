import Reveal from "./Reveal";
import { site } from "@/config/site";

export default function Services() {
  return (
    <section id="services" className="bg-surface/30 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Packages
          </p>
          <h2 className="mt-3 text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Pick your shine
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-muted">
            Every package is performed at your location in {site.serviceAreas.join(" and ")}. Prices
            are starting points and vary by vehicle size and condition.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08} className="h-full">
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-ink transition-transform duration-300 hover:-translate-y-1.5 ${
                  s.popular ? "border-accent/60 shadow-[0_0_40px_rgba(229,178,74,0.12)]" : "border-surface"
                }`}
              >
                {s.popular && (
                  <span className="absolute right-3 top-3 z-10 rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">
                    Most popular
                  </span>
                )}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={s.image}
                    alt={`${s.name} example`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={s.pos ? { objectPosition: s.pos } : undefined}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink to-transparent" />
                </div>
                <div className="flex grow flex-col p-5">
                  <h3 className="font-display text-lg font-bold">{s.name}</h3>
                  <p className="mt-1 font-display text-2xl font-extrabold text-accent">
                    ${s.price}
                    <span className="ml-1 text-xs font-semibold uppercase text-muted">from</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.blurb}</p>
                  <ul className="mt-4 space-y-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-cream/90">
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0l-3.5-3.5a1 1 0 1 1 1.4-1.4l2.8 2.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#book"
                    className={`mt-auto pt-5 text-sm font-bold uppercase tracking-wide transition-colors duration-200 ${
                      s.popular ? "text-accent hover:text-cream" : "text-muted hover:text-accent"
                    }`}
                  >
                    Book this package &rarr;
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-2xl border border-surface bg-ink p-6">
            <h3 className="text-center font-display text-sm font-bold uppercase tracking-[0.2em] text-muted">
              Popular add-ons
            </h3>
            <ul className="mt-4 flex flex-wrap justify-center gap-3">
              {site.addons.map((a) => (
                <li
                  key={a.name}
                  className="rounded-full border border-accent/25 bg-surface/60 px-4 py-2 text-sm text-cream"
                >
                  {a.name} <span className="font-bold text-accent">+${a.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
