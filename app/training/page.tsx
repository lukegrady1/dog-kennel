import { ButtonLink } from "@/components/Button";
import { Card } from "@/components/Card";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Placeholder } from "@/components/Placeholder";
import { Section, SectionHeader } from "@/components/Section";
import { ArrowRightIcon, ShieldIcon } from "@/components/icons";

const programs = [
  {
    name: "Puppy Foundations",
    duration: "8 weeks · group class",
    price: "$320",
    blurb:
      "Socialization, name response, sit, down, recall, leash basics. Built for 8–20 week olds.",
  },
  {
    name: "Adult Manners",
    duration: "6 weeks · group class",
    price: "$280",
    blurb:
      "Reliable recall, polite greetings, loose-leash walking, and impulse control for dogs over 6 months.",
  },
  {
    name: "Private Sessions",
    duration: "60 min · one-on-one",
    price: "$120",
    blurb:
      "Custom plans for reactivity, fearfulness, separation, or specific behavior goals.",
    featured: true,
  },
  {
    name: "Board-and-Train",
    duration: "2 weeks · in-house",
    price: "$2,400",
    blurb:
      "Your dog stays with us, trains daily with our team, and goes home with handler coaching for you.",
  },
];

const credentials = [
  "CPDT-KA · Certified Professional Dog Trainer",
  "KPA-CTP · Karen Pryor Academy Certified Training Partner",
  "Fear Free Certified",
  "AKC Canine Good Citizen Evaluator",
];

export const metadata = { title: "Training" };

export default function TrainingPage() {
  return (
    <>
      <PageHero
        eyebrow="Better behavior"
        title="Better behavior, stronger bond."
        subtitle="Positive reinforcement, science-based methods, and trainers your dog will be excited to see."
        imageCaption="Trainer giving high-five to a happy dog"
        tone="warm"
        cta={
          <>
            <ButtonLink href="/contact" size="lg">
              Schedule a Consult <ArrowRightIcon />
            </ButtonLink>
            <ButtonLink href="#programs" variant="secondary" size="lg">
              See programs
            </ButtonLink>
          </>
        }
      />

      <Section bg="cream" id="programs">
        <SectionHeader
          eyebrow="Programs"
          title="Pick your path."
          description="Not sure which is right? Free 15-minute consult — we'll match you."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {programs.map((p) => (
            <Card
              key={p.name}
              className={p.featured ? "ring-2 ring-marigold relative" : ""}
            >
              {p.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-marigold px-3 py-1 text-body-s font-bold text-charcoal">
                  Most flexible
                </span>
              )}
              <h3 className="font-display text-heading-l text-forest">{p.name}</h3>
              <div className="mt-1 text-body-s text-stone">{p.duration}</div>
              <div className="mt-3 font-display text-display-m text-forest">
                {p.price}
              </div>
              <p className="mt-3 text-body-m text-stone">{p.blurb}</p>
              <ButtonLink
                href="/book"
                variant="ghost"
                className="mt-4 px-0"
              >
                Enroll <ArrowRightIcon />
              </ButtonLink>
            </Card>
          ))}
        </div>
      </Section>

      <Section bg="bone">
        <div className="grid gap-12 md:grid-cols-[3fr_2fr] md:items-center">
          <div>
            <span className="font-hand text-2xl text-clay">Our methodology</span>
            <h2 className="mt-2 font-display text-display-m text-forest">
              Force-free. Always.
            </h2>
            <p className="mt-4 text-body-l text-stone">
              We don't use shock, prong, or choke collars — ever. We use food, praise, play, and consistency.
              Modern training science says it works better and lasts longer. Your dog learns because they want to,
              not because they're afraid not to.
            </p>
            <p className="mt-4 text-body-m text-stone">
              If a trainer suggests an aversive tool, get a second opinion. Always.
            </p>
          </div>
          <Placeholder
            caption="Trainer with treat pouch and clicker"
            tone="earth"
            aspect="aspect-[4/5]"
          />
        </div>
      </Section>

      <Section bg="cream">
        <SectionHeader
          eyebrow="Credentials"
          title="The letters behind the leash."
        />
        <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
          {credentials.map((c) => (
            <div
              key={c}
              className="flex items-center gap-3 rounded-card bg-bone px-5 py-4 text-body-m text-charcoal"
            >
              <ShieldIcon className="text-marigold" />
              <span>{c}</span>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Ready for a better-behaved best friend?"
        subtitle="Free 15-minute consult by phone or in person. No commitment."
        primaryLabel="Schedule a Consult"
        primaryHref="/contact"
      />
    </>
  );
}
