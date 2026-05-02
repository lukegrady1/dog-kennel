"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { Placeholder } from "@/components/Placeholder";
import { CalendarIcon, MessageIcon, PhoneIcon } from "@/components/icons";
import { site } from "@/lib/content";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <section className="pt-32 md:pt-40 pb-12">
        <div className="container-wide max-w-3xl text-center">
          <span className="font-hand text-2xl text-clay">Say hi</span>
          <h1 className="mt-2 font-display text-display-m md:text-display-l text-forest">
            Talk to a real human <span className="text-sunset">(and probably a dog).</span>
          </h1>
          <p className="mt-4 text-body-l text-stone">
            Send a note, give us a ring, or just drop in for a tour. We answer fast.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-wide grid gap-12 md:grid-cols-2">
          {/* Form */}
          <div className="rounded-card bg-bone p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <h2 className="font-display text-display-m text-forest">
                  Pawsome — got it.
                </h2>
                <p className="mt-3 text-body-l text-stone">
                  We'll be in touch within one business day.
                </p>
              </div>
            ) : (
              <form
                className="space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <h2 className="font-display text-heading-l text-forest">
                  Send us a note
                </h2>
                <Field label="Your name" name="name" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Phone" name="phone" type="tel" />
                <Field label="Dog's name" name="dog" />
                <Select
                  label="What's this about?"
                  name="topic"
                  options={[
                    "General question",
                    "Boarding inquiry",
                    "Daycare inquiry",
                    "Grooming inquiry",
                    "Training inquiry",
                    "Schedule a tour",
                  ]}
                />
                <Textarea label="Tell us about your pup." name="message" />
                <Button type="submit" size="lg">
                  Send message
                </Button>
                <p className="text-body-s text-stone">
                  We reply within one business day. Need us sooner? Call{" "}
                  <a href={site.phoneHref} className="font-bold text-marigold">
                    {site.phone}
                  </a>
                  .
                </p>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div className="rounded-card bg-cream p-8 ring-1 ring-forest/10">
              <h2 className="font-display text-heading-l text-forest">
                Visit us
              </h2>
              <address className="mt-3 not-italic text-body-l text-charcoal">
                {site.address}
              </address>
              <div className="mt-6 grid gap-3">
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-3 text-body-l text-forest hover:text-sunset"
                >
                  <PhoneIcon /> {site.phone}
                </a>
                <a
                  href={site.textHref}
                  className="flex items-center gap-3 text-body-l text-forest hover:text-sunset"
                >
                  <MessageIcon /> Text us
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 text-body-l text-forest hover:text-sunset break-all"
                >
                  <CalendarIcon /> {site.email}
                </a>
              </div>
            </div>

            <div className="rounded-card bg-cream p-8 ring-1 ring-forest/10">
              <h2 className="font-display text-heading-l text-forest">Hours</h2>
              <table className="mt-4 w-full">
                <tbody>
                  {site.hours.map((h) => (
                    <tr key={h.day} className="border-b border-forest/10 last:border-0">
                      <td className="py-2 font-bold text-forest">{h.day}</td>
                      <td className="py-2 text-charcoal">{h.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Placeholder
              caption="Embedded Google Map of the facility"
              tone="cool"
              aspect="aspect-[4/3]"
            />
            <Placeholder
              caption="Photo of the front entrance"
              tone="warm"
              aspect="aspect-[16/9]"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-body-s font-bold text-forest">
        {label}
        {required && <span className="text-clay"> *</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1 w-full rounded-lg border-2 border-forest/15 bg-cream px-4 py-3 text-body-m focus:border-forest outline-none"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="text-body-s font-bold text-forest">{label}</span>
      <select
        name={name}
        defaultValue=""
        className="mt-1 w-full rounded-lg border-2 border-forest/15 bg-cream px-4 py-3 text-body-m focus:border-forest outline-none"
      >
        <option value="" disabled>
          Pick one
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Textarea({ label, name }: { label: string; name: string }) {
  return (
    <label className="block">
      <span className="text-body-s font-bold text-forest">{label}</span>
      <textarea
        name={name}
        rows={4}
        className="mt-1 w-full rounded-lg border-2 border-forest/15 bg-cream px-4 py-3 text-body-m focus:border-forest outline-none resize-y"
      />
    </label>
  );
}
