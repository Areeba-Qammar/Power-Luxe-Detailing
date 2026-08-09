import Reveal from "./Reveal";
import { site } from "@/config/site";

export default function AboutBand() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <figure className="relative overflow-hidden rounded-2xl border border-surface">
            <img
              src={site.aboutImage}
              alt="PowerLuxe detailing a sedan on location"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent px-5 pb-4 pt-12 text-sm text-cream/90">
              On location, mid detail. Your driveway is our shop.
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            We come to you
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Zero drop-offs. Zero waiting rooms.
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            PowerLuxe is fully mobile. We bring water, power, and every product we need to your home
            or office anywhere in our service area. Book it, park it, and get on with your day. Most
            details are done in 2 to 3 hours.
          </p>
          <div className="mt-7">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-muted">
              Serving
            </h3>
            <ul className="mt-3 flex flex-wrap gap-3">
              {site.serviceAreas.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-accent/30 bg-surface/60 px-5 py-2 font-display text-sm font-semibold text-cream"
                >
                  {c}, AZ
                </li>
              ))}
              <li className="rounded-full border border-surface px-5 py-2 text-sm text-muted">
                {site.hours}
              </li>
            </ul>
          </div>
          <a
            href={`sms:${site.phoneDial}`}
            className="mt-8 inline-block rounded-full border border-accent px-6 py-3 font-display text-sm font-bold uppercase tracking-wide text-accent transition-colors duration-200 hover:bg-accent hover:text-ink"
          >
            Text us your location
          </a>
        </Reveal>
      </div>
    </section>
  );
}
