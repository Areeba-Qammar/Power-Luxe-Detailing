import { site } from "@/config/site";

export default function Marquee() {
  const row = [...site.marquee, ...site.marquee];
  return (
    <section aria-label="Recent work" className="overflow-hidden bg-ink py-12">
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.3em] text-muted">
        Recent PowerLuxe work
      </p>
      <div className="flex w-max animate-marquee gap-4 pl-4">
        {row.map((img, i) => (
          <figure
            key={`${img.src}-${i}`}
            className="relative h-52 w-72 shrink-0 overflow-hidden rounded-xl border border-surface sm:h-60 sm:w-80"
          >
            <img
              src={img.src}
              alt={i < site.marquee.length ? img.alt : ""}
              aria-hidden={i >= site.marquee.length}
              loading="lazy"
              className="h-full w-full object-cover"
              style={img.pos ? { objectPosition: img.pos } : undefined}
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
