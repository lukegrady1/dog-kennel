"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";

const categories = [
  {
    name: "Booking & Policies",
    qs: [
      {
        q: "How far in advance should I book?",
        a: "Boarding fills out 6+ weeks ahead for major holidays (Thanksgiving, Christmas, July 4th, spring break). Daycare is usually available within a week. Grooming books 2–3 weeks out.",
      },
      {
        q: "What's your cancellation policy?",
        a: "Free cancellation up to 72 hours before drop-off. Within 72 hours: a one-night charge. We waive this for emergencies — just call us.",
      },
      {
        q: "Do you offer multi-pet discounts?",
        a: "Yes — 15% off the second and subsequent dogs from the same household sharing a suite.",
      },
    ],
  },
  {
    name: "Vaccinations & Health",
    qs: [
      {
        q: "What vaccinations are required?",
        a: "Rabies, DHPP (or DHLPP), and Bordetella. Influenza (CIV) is encouraged, especially during outbreaks. We need proof from your vet — email it to us before drop-off.",
      },
      {
        q: "What if my dog has medical needs?",
        a: "We administer most medications at no extra charge. For diabetics, dogs requiring injections, or post-surgery care, we'll do a brief intake call.",
      },
      {
        q: "What if my dog gets sick during their stay?",
        a: "We have a partner vet two miles away and can transport same-day. We'll always call you first unless it's a true emergency.",
      },
    ],
  },
  {
    name: "Daycare",
    qs: [
      {
        q: "What's the temperament test?",
        a: "A free 90-minute meet-and-greet with a small, matched group. We observe and decide together if daycare is the right fit. Most dogs pass — and the ones who don't usually thrive in private play instead.",
      },
      {
        q: "Half-day vs full-day?",
        a: "Half-day is anything under 5 hours. Full-day is 5+ hours, up to our 7 pm pickup. Both include all play sessions and naps.",
      },
      {
        q: "What if my dog doesn't like other dogs?",
        a: "Daycare may not be the fit, but we offer solo enrichment days — one-on-one play with a staff member, puzzle games, and a long walk. Just ask.",
      },
    ],
  },
  {
    name: "Boarding",
    qs: [
      {
        q: "Can I bring my dog's bed?",
        a: "Absolutely — most dogs settle in faster with a familiar item. We just ask that it be machine-washable.",
      },
      {
        q: "Do you feed our food?",
        a: "Yes, please bring pre-portioned meals in labeled bags. Sticking to your dog's diet prevents tummy upset.",
      },
      {
        q: "How often will I hear from you?",
        a: "Daily photo via text, plus a written update every 48 hours. Call anytime — we love a check-in.",
      },
    ],
  },
  {
    name: "Grooming",
    qs: [
      {
        q: "How long does a groom take?",
        a: "Most full grooms take 2–4 hours, scheduled so your dog isn't waiting around. We text when they're 30 minutes from ready.",
      },
      {
        q: "What if my dog is matted?",
        a: "We'll always quote before scissors. Severely matted coats are uncomfortable and risky to brush out — we may recommend a shorter cut.",
      },
    ],
  },
  {
    name: "Training",
    qs: [
      {
        q: "What methods do you use?",
        a: "Positive reinforcement only. No shock, prong, or choke collars. Modern training science says force-free works better and lasts longer.",
      },
      {
        q: "How young can my puppy start?",
        a: "Puppy Foundations starts at 8 weeks (after first round of vaccines). Earlier socialization is huge — don't wait.",
      },
    ],
  },
  {
    name: "Pricing & Payment",
    qs: [
      {
        q: "Do you require a deposit?",
        a: "Boarding requires a one-night deposit at booking. Daycare is paid per visit or via package.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Card (in person or online), Apple Pay, and cash. We don't take checks.",
      },
    ],
  },
];

export default function FaqPage() {
  const [query, setQuery] = useState("");
  const filtered = categories
    .map((c) => ({
      ...c,
      qs: c.qs.filter(
        (item) =>
          !query ||
          item.q.toLowerCase().includes(query.toLowerCase()) ||
          item.a.toLowerCase().includes(query.toLowerCase()),
      ),
    }))
    .filter((c) => c.qs.length > 0);

  return (
    <>
      <section className="pt-32 md:pt-40 pb-12">
        <div className="container-wide max-w-3xl">
          <span className="font-hand text-2xl text-clay">Quick answers</span>
          <h1 className="mt-2 font-display text-display-m md:text-display-l text-forest">
            Everything you wanted to ask.
          </h1>
          <p className="mt-4 text-body-l text-stone">
            Common questions from new pup parents. Don't see yours? <a href="/contact" className="text-marigold hover:text-sunset font-bold">Ask us directly</a>.
          </p>
          <div className="mt-8">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search FAQs…"
              className="w-full rounded-full border-2 border-forest/15 bg-cream px-6 py-4 text-body-l outline-none focus:border-forest"
            />
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-wide max-w-3xl space-y-12">
          {filtered.length === 0 && (
            <p className="text-center text-body-l text-stone">
              No matches. Try different words, or{" "}
              <a href="/contact" className="font-bold text-marigold">
                ask us
              </a>
              .
            </p>
          )}
          {filtered.map((cat) => (
            <div key={cat.name}>
              <h2 className="font-display text-heading-l text-forest">
                {cat.name}
              </h2>
              <div className="mt-4 divide-y divide-forest/10 rounded-card bg-bone">
                {cat.qs.map((item) => (
                  <details
                    key={item.q}
                    className="group p-6 [&_summary::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-heading-m text-forest">
                      {item.q}
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-marigold/20 text-marigold transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-body-m text-stone">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
          <div className="text-center pt-8">
            <p className="font-display text-heading-l text-forest">
              Didn't find your question?
            </p>
            <ButtonLink href="/contact" className="mt-4">
              Ask us directly
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
