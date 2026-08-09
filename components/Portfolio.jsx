import Reveal from "./Reveal";
import { site } from "@/config/site";

// 8 images in a strict 4-column grid on desktop, 2 on mobile.
// Every cell is the same aspect ratio so the grid always fills with no gaps.
export default function Portfolio() {
  return (
    <section aria-label="Portfolio" className="bg-surface/30 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Portfolio
          </p>
          <h2 className="mt-3 text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Fresh off the microfiber
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {site.portfolio.map((img, i) => (
            <Reveal key={img.src} delay={(i % 4) * 0.06}>
              <figure className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-surface">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  style={img.pos ? { objectPosition: img.pos } : undefined}
                />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/95 to-transparent px-4 pb-3 pt-10 text-xs font-medium text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {img.alt}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
