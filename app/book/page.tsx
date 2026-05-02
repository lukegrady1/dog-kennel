"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/Button";
import { CheckIcon, PhoneIcon } from "@/components/icons";
import { services, site } from "@/lib/content";

const steps = [
  { n: 1, label: "Service" },
  { n: 2, label: "Dates" },
  { n: 3, label: "Your dog" },
  { n: 4, label: "You" },
] as const;

type FormState = {
  service: string;
  dropoff: string;
  pickup: string;
  dogName: string;
  breed: string;
  age: string;
  notes: string;
  ownerName: string;
  email: string;
  phone: string;
};

const initial: FormState = {
  service: "",
  dropoff: "",
  pickup: "",
  dogName: "",
  breed: "",
  age: "",
  notes: "",
  ownerName: "",
  email: "",
  phone: "",
};

export default function BookPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [form, setForm] = useState(initial);

  const update = (k: keyof FormState, v: string) =>
    setForm((s) => ({ ...s, [k]: v }));

  if (step === 5) {
    return (
      <>
        <section className="pt-32 md:pt-40 pb-24">
          <div className="container-wide max-w-2xl text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-marigold text-charcoal">
              <CheckIcon size={40} strokeWidth={2.5} />
            </div>
            <h1 className="mt-6 font-display text-display-m md:text-display-l text-forest">
              Pawsome — you're booked.
            </h1>
            <p className="mt-4 text-body-l text-stone">
              Check your email for the details. We'll text you the day before with our cheerful drop-off reminder.
            </p>
            <div className="mt-8 grid gap-3 text-left rounded-card bg-bone p-6">
              <Row k="Service" v={form.service} />
              <Row k="Dates" v={`${form.dropoff || "—"} → ${form.pickup || "—"}`} />
              <Row k="Dog" v={form.dogName} />
              <Row k="Owner" v={form.ownerName} />
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/" variant="secondary">
                Back to home
              </ButtonLink>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 font-bold text-marigold hover:text-sunset"
              >
                <PhoneIcon /> Need to change something? Call us
              </a>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="pt-32 md:pt-40 pb-12">
        <div className="container-wide max-w-3xl">
          <span className="font-hand text-2xl text-clay">Book a stay</span>
          <h1 className="mt-2 font-display text-display-m md:text-display-l text-forest">
            Tell us about your pup.
          </h1>
          <p className="mt-3 text-body-l text-stone">
            Four quick steps. Reservations confirm same-day. Need help?{" "}
            <a href={site.phoneHref} className="font-bold text-marigold">
              Call {site.phone}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-wide max-w-3xl">
          {/* Stepper */}
          <ol className="mb-10 flex items-center justify-between gap-2">
            {steps.map((s) => {
              const active = step === s.n;
              const done = step > s.n;
              return (
                <li key={s.n} className="flex flex-1 items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold ${
                      done
                        ? "bg-forest text-cream"
                        : active
                          ? "bg-marigold text-charcoal"
                          : "bg-bone text-stone"
                    }`}
                  >
                    {done ? <CheckIcon size={18} strokeWidth={2.5} /> : s.n}
                  </div>
                  <span
                    className={`hidden sm:block text-body-s font-medium ${
                      active ? "text-forest" : "text-stone"
                    }`}
                  >
                    {s.label}
                  </span>
                  {s.n < 4 && (
                    <div className="h-px flex-1 bg-forest/15" />
                  )}
                </li>
              );
            })}
          </ol>

          <form
            className="rounded-card bg-bone p-8"
            onSubmit={(e) => {
              e.preventDefault();
              if (step < 4) setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
              else setStep(5);
            }}
          >
            {step === 1 && (
              <fieldset className="space-y-6">
                <legend className="font-display text-heading-l text-forest">
                  What service?
                </legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  {services.map((s) => (
                    <label
                      key={s.slug}
                      className={`block cursor-pointer rounded-card border-2 p-5 transition-all ${
                        form.service === s.name
                          ? "border-marigold bg-cream"
                          : "border-forest/10 bg-cream hover:border-forest/30"
                      }`}
                    >
                      <input
                        type="radio"
                        name="service"
                        value={s.name}
                        checked={form.service === s.name}
                        onChange={(e) => update("service", e.target.value)}
                        className="sr-only"
                        required
                      />
                      <div className="font-display text-heading-m text-forest">
                        {s.name}
                      </div>
                      <p className="mt-1 text-body-s text-stone">{s.blurb}</p>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset className="space-y-6">
                <legend className="font-display text-heading-l text-forest">
                  When are you thinking?
                </legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Drop-off"
                    name="dropoff"
                    type="date"
                    value={form.dropoff}
                    onChange={(v) => update("dropoff", v)}
                    required
                  />
                  <Field
                    label="Pickup"
                    name="pickup"
                    type="date"
                    value={form.pickup}
                    onChange={(v) => update("pickup", v)}
                    required
                  />
                </div>
                <p className="text-body-s text-stone">
                  Half-day daycare? Just put the same date in both. We'll sort it out.
                </p>
              </fieldset>
            )}

            {step === 3 && (
              <fieldset className="space-y-5">
                <legend className="font-display text-heading-l text-forest">
                  About your dog.
                </legend>
                <Field
                  label="Dog's name"
                  name="dogName"
                  value={form.dogName}
                  onChange={(v) => update("dogName", v)}
                  required
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Breed"
                    name="breed"
                    value={form.breed}
                    onChange={(v) => update("breed", v)}
                  />
                  <Field
                    label="Age"
                    name="age"
                    value={form.age}
                    onChange={(v) => update("age", v)}
                  />
                </div>
                <Textarea
                  label="Anything we should know? Quirks, meds, favorite snack."
                  name="notes"
                  value={form.notes}
                  onChange={(v) => update("notes", v)}
                />
                <div className="rounded-lg bg-cream p-4 text-body-s text-stone">
                  We'll request your vaccination records by email after you submit. Keeps things easy.
                </div>
              </fieldset>
            )}

            {step === 4 && (
              <fieldset className="space-y-5">
                <legend className="font-display text-heading-l text-forest">
                  Last bit — how do we reach you?
                </legend>
                <Field
                  label="Your name"
                  name="ownerName"
                  value={form.ownerName}
                  onChange={(v) => update("ownerName", v)}
                  required
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(v) => update("email", v)}
                  required
                />
                <Field
                  label="Phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(v) => update("phone", v)}
                  required
                />
              </fieldset>
            )}

            <div className="mt-8 flex justify-between gap-4">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setStep((s) => Math.max(1, s - 1) as 1 | 2 | 3 | 4)}
                className={step === 1 ? "invisible" : ""}
              >
                Back
              </Button>
              <Button type="submit">
                {step === 4 ? "Confirm booking" : "Continue"}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-forest/10 pb-2 last:border-0 last:pb-0">
      <span className="text-stone">{k}</span>
      <span className="font-bold text-forest">{v || "—"}</span>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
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
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="mt-1 w-full rounded-lg border-2 border-forest/15 bg-cream px-4 py-3 text-body-m focus:border-forest outline-none"
      />
    </label>
  );
}

function Textarea({
  label,
  name,
  value,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-body-s font-bold text-forest">{label}</span>
      <textarea
        name={name}
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border-2 border-forest/15 bg-cream px-4 py-3 text-body-m focus:border-forest outline-none resize-y"
      />
    </label>
  );
}
