import { ButtonLink } from "@/components/Button";
import { Card } from "@/components/Card";
import { CtaBand } from "@/components/CtaBand";
import { Section, SectionHeader } from "@/components/Section";
import { Placeholder } from "@/components/Placeholder";
import {
  ArrowRightIcon,
  PawIcon,
  StarIcon,
  iconForService,
} from "@/components/icons";
import { services, site } from "@/lib/content";
import Link from "next/link";

const valueProps = [
  {
    title: "24/7 staff on-site",
    body: "Dogs are never alone overnight — real humans on duty around the clock.",
  },
  {
    title: "Climate-controlled suites",
    body: "Cozy in winter, breezy in summer. Each suite is its own little hotel room.",
  },
  {
    title: "Webcam access",
    body: "Peek in anytime from the parent portal. Yes, even at 2 a.m.",
  },
];

const guests = [
  { name: "Biscuit", caption: "Professional zoomies athlete." },
  { name: "Pippin", caption: "Snack diplomat. Belly: undefeated." },
  { name: "Juno", caption: "Three-time fetch champion." },
  { name: "Moose", caption: "Mostly noodles. 90% love." },
  { name: "Goose", caption: "Will trade tricks for cheese." },
];

const testimonials = [
  {
    quote:
      "We used to dread leaving town. Now Biscuit literally pulls us into the lobby — that's how we know.",
    author: "Sara M.",
    dog: "Biscuit, golden",
  },
  {
    quote:
      "The team learned our anxious rescue's quirks faster than our own family did. Daily photos sealed it.",
    author: "Devon R.",
    dog: "Pippin, mutt extraordinaire",
  },
  {
    quote:
      "Tour, intro, and a little goodie bag at drop-off. They thought of everything.",
    author: "Marcus L.",
    dog: "Juno, border collie",
  },
];

const steps = [
  {
    n: 1,
    title: "Book online or call",
    body: "Pick your dates in 60 seconds. We confirm same-day.",
  },
  {
    n: 2,
    title: "Drop off & meet the pack",
    body: "Quick tour, intro, and a treat for the road.",
  },
  {
    n: 3,
    title: "Relax — we've got it",
    body: "Daily updates, photos, and a tired pup at pickup.",
  },
];

const faqTeaser = [
  {
    q: "What vaccinations do you require?",
    a: "Rabies, DHPP, and Bordetella for all dogs. Influenza is encouraged but not required.",
  },
  {
    q: "What should I bring?",
    a: "Pre-portioned food in labeled bags, vaccine records, and one comfort item (we provide the rest).",
  },
  {
    q: "Do you offer half-days?",
    a: "Yes — daycare comes in half-day (under 5 hr) and full-day rates, plus 5- and 10-day packages.",
  },
  {
    q: "Is there a first-time discount?",
    a: "First-time daycare guests get a free temperament test and 50% off their first full day.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate min-h-[88vh] flex items-center pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 animate-slow-zoom bg-gradient-to-br from-marigold/30 via-cream to-sky/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/80 to-cream/30" />
        </div>
        <PawIcon
          size={180}
          className="absolute -bottom-6 -right-6 -z-10 text-marigold/30 rotate-12"
        />
        <div className="container-wide grid gap-10 md:grid-cols-[1.1fr_1fr] items-center">
          <div>
            <span className="font-hand text-3xl text-clay animate-fade-up">
              {site.tagline}
            </span>
            <h1 className="mt-3 font-display text-[44px] sm:text-[56px] lg:text-display-xl text-forest leading-[1.05] animate-fade-up-delay-1">
              A vacation for your dog.
              <br />
              <span className="text-sunset">Peace of mind</span> for you.
            </h1>
            <p className="mt-6 max-w-xl text-body-l text-stone animate-fade-up-delay-2">
              Full-service boarding, daycare, grooming, and training in{" "}
              {site.city}. Where tails wag from drop-off to pickup.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 animate-fade-up-delay-3">
              <ButtonLink href="/book" size="lg">
                Book a Stay <ArrowRightIcon />
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Schedule a Free Tour
              </ButtonLink>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-body-s text-stone animate-fade-up-delay-3">
              <span className="flex items-center gap-1 text-marigold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} size={18} />
                ))}
              </span>
              <span>
                <strong className="text-forest">{site.rating}</strong> from{" "}
                {site.reviewCount}+ reviews
              </span>
              <span>·</span>
              <span>Family-owned since {site.founded}</span>
              <span>·</span>
              <span>Certified pet-care professionals</span>
            </div>
          </div>
          <div className="animate-fade-up-delay-2">
            <Placeholder
              caption="Hero photo: 3–5 dogs mid-play, golden hour"
              tone="warm"
              aspect="aspect-[4/5]"
              className="shadow-xl rotate-1"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <Section bg="cream">
        <SectionHeader
          eyebrow="What we do"
          title="Everything your pup needs"
          description="One trusted home for boarding, daycare, grooming, and training — all under one roof."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Link key={s.slug} href={`/${s.slug}`} className="group">
              <Card rotate>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-marigold/20 text-clay">
                  {iconForService(s.icon, { size: 28 })}
                </div>
                <h3 className="mt-5 font-display text-heading-l text-forest">
                  {s.name}
                </h3>
                <p className="mt-2 text-body-m text-stone">{s.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-1 font-bold text-marigold group-hover:text-sunset">
                  Learn more <ArrowRightIcon />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* Why us */}
      <Section bg="bone">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <Placeholder
            caption="Staff member with a happy dog, candid"
            tone="earth"
            aspect="aspect-[4/5]"
          />
          <div>
            <span className="font-hand text-2xl text-clay">Why we're different</span>
            <h2 className="mt-2 font-display text-display-m md:text-display-l text-forest">
              Care that earns trust on day one.
            </h2>
            <ul className="mt-8 space-y-6">
              {valueProps.map((v) => (
                <li key={v.title} className="flex gap-4">
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-marigold text-charcoal">
                    <PawIcon size={22} />
                  </span>
                  <div>
                    <h3 className="font-display text-heading-m text-forest">
                      {v.title}
                    </h3>
                    <p className="mt-1 text-body-m text-stone">{v.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Stats band */}
      <section className="bg-marigold py-10">
        <div className="container-wide grid grid-cols-1 gap-6 sm:grid-cols-3 text-center text-charcoal">
          <Stat n="2,400+" label="happy guests" />
          <Stat n="12 yrs" label="of tail-wagging" />
          <Stat n="48" label="five-star reviews this year" />
        </div>
      </section>

      {/* Recent guests */}
      <Section bg="cream">
        <SectionHeader
          eyebrow="From our pack"
          title="Meet some recent guests"
          description="Fresh from the play yard. New faces every week."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {guests.map((g, i) => (
            <figure
              key={g.name}
              className={`${i === 0 ? "row-span-2 col-span-2 md:col-span-1 md:row-span-2" : ""}`}
            >
              <Placeholder
                caption={`@${g.name.toLowerCase()}`}
                tone={i % 2 ? "sunset" : "warm"}
                aspect={i === 0 ? "aspect-[4/5]" : "aspect-square"}
              />
              <figcaption className="mt-2 font-hand text-xl text-clay">
                {g.name}, {g.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section bg="sky">
        <SectionHeader
          eyebrow="Word from the pack"
          title="People love us. Their dogs love us more."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.author} className="bg-cream">
              <div className="flex gap-1 text-marigold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} size={18} />
                ))}
              </div>
              <blockquote className="mt-4 font-display text-heading-l text-forest">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <Placeholder
                  caption=""
                  tone="warm"
                  aspect="aspect-square"
                  rounded="rounded-full"
                  className="h-12 w-12"
                />
                <div>
                  <div className="font-bold text-forest">{t.author}</div>
                  <div className="text-body-s text-stone">{t.dog}</div>
                </div>
              </figcaption>
            </Card>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section bg="cream">
        <SectionHeader
          eyebrow="How it works"
          title="Three steps from hello to happy."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-marigold font-display text-display-m text-charcoal">
                {s.n}
              </div>
              <h3 className="mt-5 font-display text-heading-l text-forest">
                {s.title}
              </h3>
              <p className="mt-2 text-body-m text-stone">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ teaser */}
      <Section bg="bone">
        <SectionHeader
          eyebrow="Quick answers"
          title="Frequently asked"
        />
        <div className="mx-auto max-w-3xl divide-y divide-forest/10 rounded-card bg-cream">
          {faqTeaser.map((f) => (
            <details
              key={f.q}
              className="group p-6 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-heading-m text-forest">
                {f.q}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-marigold/20 text-marigold transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-body-m text-stone">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/faq" className="inline-flex items-center gap-1 font-bold text-marigold hover:text-sunset">
            See all FAQs <ArrowRightIcon />
          </Link>
        </div>
      </Section>

      <CtaBand subtitle="Reservations confirm same-day. Holidays book out fast." />
    </>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-display text-display-m">{n}</div>
      <div className="text-body-m">{label}</div>
    </div>
  );
}
