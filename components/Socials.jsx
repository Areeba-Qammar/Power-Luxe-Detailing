import Reveal from "./Reveal";
import { site } from "@/config/site";

const ICONS = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.62 2.2 15.24 2.2 12s0-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.5 0-4.74.07-1.08.05-1.55.23-1.9.37-.44.17-.77.38-1.1.71-.33.33-.54.66-.71 1.1-.14.35-.32.82-.37 1.9C3.1 9.4 3.1 9.75 3.1 12s0 2.6.08 3.85c.05 1.08.23 1.55.37 1.9.17.44.38.77.71 1.1.33.33.66.54 1.1.71.35.14.82.32 1.9.37 1.24.07 1.59.07 4.74.07s3.5 0 4.74-.07c1.08-.05 1.55-.23 1.9-.37.44-.17.77-.38 1.1-.71.33-.33.54-.66.71-1.1.14-.35.32-.82.37-1.9.08-1.25.08-1.6.08-3.85s0-2.6-.08-3.85c-.05-1.08-.23-1.55-.37-1.9a2.9 2.9 0 0 0-.71-1.1 2.9 2.9 0 0 0-1.1-.71c-.35-.14-.82-.32-1.9-.37C15.5 4 15.15 4 12 4Zm0 3.06a4.94 4.94 0 1 1 0 9.88 4.94 4.94 0 0 1 0-9.88Zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28Zm5.15-2.98a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.9 3.77-3.9 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.57v1.88h2.78l-.45 2.9h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
    </svg>
  ),
  maps: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 2a7.2 7.2 0 0 0-7.2 7.2c0 5.4 7.2 12.8 7.2 12.8s7.2-7.4 7.2-12.8A7.2 7.2 0 0 0 12 2Zm0 9.8a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2Z" />
    </svg>
  ),
};

const HOVER = {
  instagram: "hover:border-[#E1306C] hover:text-[#E1306C] hover:shadow-[0_0_24px_rgba(225,48,108,0.35)]",
  facebook: "hover:border-[#1877F2] hover:text-[#1877F2] hover:shadow-[0_0_24px_rgba(24,119,242,0.35)]",
  maps: "hover:border-[#34A853] hover:text-[#34A853] hover:shadow-[0_0_24px_rgba(52,168,83,0.35)]",
};

export default function Socials() {
  return (
    <section aria-label="Follow PowerLuxe" className="border-t border-surface py-14">
      <Reveal>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-muted">
          Follow the shine
        </p>
        <ul className="mt-6 flex justify-center gap-4">
          {site.socials.map((s) => (
            <li key={s.id}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className={`flex h-12 w-12 items-center justify-center rounded-full border border-surface bg-ink text-muted transition-all duration-200 ${HOVER[s.id] ?? "hover:border-accent hover:text-accent"}`}
              >
                {ICONS[s.id]}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
