import Wordmark from "./Wordmark";
import { site } from "@/config/site";

export default function Footer() {
  return (
    <footer className="border-t border-surface bg-ink pb-28 pt-12 md:pb-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <Wordmark className="text-2xl" />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{site.tagline}</p>
          <p className="mt-4 text-xs text-muted/70">
            Demo website. Booking requests open your own text or email app, nothing is stored.
          </p>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-muted">
            Contact
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`tel:${site.phoneDial}`} className="text-cream transition-colors duration-150 hover:text-accent">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="text-cream transition-colors duration-150 hover:text-accent">
                {site.email}
              </a>
            </li>
            <li className="text-muted">{site.hours}</li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-muted">
            Service area
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-cream">
            {site.serviceAreas.map((c) => (
              <li key={c}>{c}, AZ</li>
            ))}
          </ul>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
          >
            Find us on Google Maps
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-surface px-4 pt-6 sm:px-6">
        <p className="text-xs text-muted/70">
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
