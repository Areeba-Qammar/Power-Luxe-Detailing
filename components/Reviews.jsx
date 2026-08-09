import Reveal from "./Reveal";
import { site } from "@/config/site";

function Stars({ n }) {
  return (
    <span aria-label={`${n} out of 5 stars`} className="text-accent">
      {"★".repeat(n)}
    </span>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-surface/30 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Reviews
          </p>
          <h2 className="mt-3 text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Phoenix and Glendale drivers love the shine
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {site.reviews.map((r, i) => (
            <Reveal key={r.name} delay={(i % 3) * 0.08} className={i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <blockquote className="flex h-full flex-col rounded-2xl border border-surface bg-ink p-6 transition-colors duration-300 hover:border-accent/40">
                <Stars n={r.stars} />
                <p className="mt-4 grow leading-relaxed text-cream/90">&ldquo;{r.text}&rdquo;</p>
                <footer className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 font-display text-sm font-bold text-accent">
                    {r.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{r.name}</p>
                    <p className="text-xs text-muted">{r.city}, AZ</p>
                  </div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-center text-sm text-muted">
            Demo reviews shown.{" "}
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline-offset-4 hover:underline"
            >
              Read our real reviews on Google
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
