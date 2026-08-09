"use client";

import { useMemo, useState } from "react";
import Reveal from "./Reveal";
import { site } from "@/config/site";

const STEPS = ["Service", "Vehicle", "You"];

export default function BookingForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    service: site.services[2].name,
    addons: [],
    vehicle: site.vehicleTypes[0],
    date: "",
    name: "",
    area: site.serviceAreas[0],
    notes: "",
  });

  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));
  const toggleAddon = (name) =>
    setData((d) => ({
      ...d,
      addons: d.addons.includes(name) ? d.addons.filter((a) => a !== name) : [...d.addons, name],
    }));

  const message = useMemo(() => {
    const lines = [
      `Hi PowerLuxe! I'd like to book a ${data.service}.`,
      `Vehicle: ${data.vehicle}`,
      data.addons.length ? `Add-ons: ${data.addons.join(", ")}` : null,
      data.date ? `Preferred date: ${data.date}` : null,
      `Location: ${data.area}, AZ`,
      data.name ? `Name: ${data.name}` : null,
      data.notes ? `Notes: ${data.notes}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  }, [data]);

  const smsHref = `sms:${site.phoneDial}?&body=${encodeURIComponent(message)}`;
  const mailHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Booking request, ${data.service}`
  )}&body=${encodeURIComponent(message)}`;
  const telHref = `tel:${site.phoneDial}`;

  const canNext = step === 0 ? Boolean(data.service) : step === 1 ? Boolean(data.vehicle) : true;

  return (
    <section id="book" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <Reveal>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          Book a detail
        </p>
        <h2 className="mt-3 text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Three quick steps
        </h2>
        <p className="mx-auto mt-4 max-w-md text-center text-sm text-muted">
          Demo form. Nothing is stored, submitting opens a prefilled text or email to us.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10 rounded-2xl border border-surface bg-surface/40 p-6 sm:p-8">
          {/* step indicator */}
          <ol className="flex items-center justify-center gap-2 sm:gap-4">
            {STEPS.map((label, i) => (
              <li key={label} className="flex items-center gap-2 sm:gap-4">
                <button
                  type="button"
                  onClick={() => i < step && setStep(i)}
                  className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${
                    i === step
                      ? "bg-accent text-ink"
                      : i < step
                        ? "bg-accent/20 text-accent"
                        : "bg-ink text-muted"
                  }`}
                >
                  <span>{i + 1}</span>
                  <span className="hidden sm:inline">{label}</span>
                </button>
                {i < STEPS.length - 1 && <span className="h-px w-5 bg-muted/40 sm:w-8" />}
              </li>
            ))}
          </ol>

          <div className="mt-8">
            {step === 0 && (
              <fieldset>
                <legend className="mb-4 font-display font-bold">Which package?</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {site.services.map((s) => (
                    <label
                      key={s.id}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 transition-colors duration-150 ${
                        data.service === s.name
                          ? "border-accent bg-accent/10"
                          : "border-surface bg-ink hover:border-muted"
                      }`}
                    >
                      <span className="text-sm font-semibold">{s.name}</span>
                      <span className="font-display text-sm font-bold text-accent">${s.price}+</span>
                      <input
                        type="radio"
                        name="service"
                        value={s.name}
                        checked={data.service === s.name}
                        onChange={() => set("service", s.name)}
                        className="sr-only"
                      />
                    </label>
                  ))}
                </div>
                <p className="mb-3 mt-6 text-sm font-semibold text-muted">Add-ons (optional)</p>
                <div className="flex flex-wrap gap-2">
                  {site.addons.map((a) => (
                    <label
                      key={a.name}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors duration-150 ${
                        data.addons.includes(a.name)
                          ? "border-accent bg-accent/15 text-accent"
                          : "border-surface bg-ink text-muted hover:border-muted"
                      }`}
                    >
                      {a.name} +${a.price}
                      <input
                        type="checkbox"
                        checked={data.addons.includes(a.name)}
                        onChange={() => toggleAddon(a.name)}
                        className="sr-only"
                      />
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 1 && (
              <fieldset>
                <legend className="mb-4 font-display font-bold">Your vehicle</legend>
                <div className="flex flex-wrap gap-2">
                  {site.vehicleTypes.map((v) => (
                    <label
                      key={v}
                      className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                        data.vehicle === v
                          ? "border-accent bg-accent/15 text-accent"
                          : "border-surface bg-ink text-cream hover:border-muted"
                      }`}
                    >
                      {v}
                      <input
                        type="radio"
                        name="vehicle"
                        value={v}
                        checked={data.vehicle === v}
                        onChange={() => set("vehicle", v)}
                        className="sr-only"
                      />
                    </label>
                  ))}
                </div>
                <label className="mt-6 block">
                  <span className="mb-2 block text-sm font-semibold text-muted">Preferred date</span>
                  <input
                    type="date"
                    value={data.date}
                    onChange={(e) => set("date", e.target.value)}
                    className="w-full rounded-xl border border-surface bg-ink px-4 py-3 text-cream outline-none transition-colors duration-150 focus:border-accent"
                  />
                </label>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset>
                <legend className="mb-4 font-display font-bold">Almost done</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-muted">First name</span>
                    <input
                      type="text"
                      value={data.name}
                      onChange={(e) => set("name", e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-surface bg-ink px-4 py-3 text-cream outline-none transition-colors duration-150 placeholder:text-muted/60 focus:border-accent"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-muted">Your area</span>
                    <select
                      value={data.area}
                      onChange={(e) => set("area", e.target.value)}
                      className="w-full appearance-none rounded-xl border border-surface bg-ink px-4 py-3 text-cream outline-none transition-colors duration-150 focus:border-accent"
                    >
                      {site.serviceAreas.map((c) => (
                        <option key={c} value={c}>
                          {c}, AZ
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="mt-4 block">
                  <span className="mb-2 block text-sm font-semibold text-muted">
                    Anything we should know? (pet hair, stains, parking)
                  </span>
                  <textarea
                    rows={3}
                    value={data.notes}
                    onChange={(e) => set("notes", e.target.value)}
                    placeholder="Optional"
                    className="w-full resize-none rounded-xl border border-surface bg-ink px-4 py-3 text-cream outline-none transition-colors duration-150 placeholder:text-muted/60 focus:border-accent"
                  />
                </label>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <a
                    href={smsHref}
                    className="rounded-full bg-accent px-5 py-3.5 text-center font-display text-sm font-bold uppercase tracking-wide text-ink transition-transform duration-200 hover:scale-[1.03]"
                  >
                    Text it to us
                  </a>
                  <a
                    href={mailHref}
                    className="rounded-full border border-accent px-5 py-3.5 text-center font-display text-sm font-bold uppercase tracking-wide text-accent transition-colors duration-200 hover:bg-accent hover:text-ink"
                  >
                    Email instead
                  </a>
                  <a
                    href={telHref}
                    className="rounded-full border border-surface px-5 py-3.5 text-center font-display text-sm font-bold uppercase tracking-wide text-cream transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    Or just call
                  </a>
                </div>
              </fieldset>
            )}
          </div>

          {/* nav buttons */}
          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-muted transition-colors duration-150 hover:text-cream disabled:invisible"
            >
              &larr; Back
            </button>
            {step < 2 && (
              <button
                type="button"
                onClick={() => canNext && setStep((s) => Math.min(2, s + 1))}
                className="rounded-full bg-accent px-7 py-2.5 font-display text-sm font-bold uppercase tracking-wide text-ink transition-transform duration-200 hover:scale-[1.04]"
              >
                Next &rarr;
              </button>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
