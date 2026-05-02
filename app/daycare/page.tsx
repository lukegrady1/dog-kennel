import { ButtonLink } from "@/components/Button";
import { Card } from "@/components/Card";
import { Checklist } from "@/components/Checklist";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Placeholder } from "@/components/Placeholder";
import { Section, SectionHeader } from "@/components/Section";
import { ArrowRightIcon } from "@/components/icons";

const day = [
  { time: "7:00 am", title: "Drop-off", body: "Wags, sniffs, and a quick check-in." },
  { time: "8:00 am", title: "Morning play", body: "Group play in size-and-temperament-matched packs." },
  { time: "11:30 am", title: "Naptime", body: "Lights down, calming music. Even the wild ones nap." },
  { time: "1:30 pm", title: "Afternoon play", body: "Yard rotation: turf, splash pad in summer, agility toys." },
  { time: "5:00 pm", title: "Wind-down", body: "Treat puzzles, cuddle time, gentle activity." },
  { time: "6:00 pm", title: "Pickup", body: "A tired pup, a daily report card, and probably a sticker." },
];

const packages = [
  { name: "Single Day", price: "$45", per: "/ day" },
  { name: "5-Pack", price: "$200", per: "($40/day)" },
  { name: "10-Pack", price: "$370", per: "($37/day)" },
  { name: "Unlimited", price: "$525", per: "/ month", featured: true },
];

const requirements = [
  "Vaccinations: Rabies, DHPP, Bordetella (Influenza encouraged)",
  "At least 4 months old",
  "Spayed or neutered if 7+ months",
  "Free temperament test before first day",
  "Flea & tick prevention",
];

export const metadata = { title: "Daycare" };

export default function DaycarePage() {
  return (
    <>
      <PageHero
        eyebrow="Daily play"
        title="Tired dogs are happy dogs."
        subtitle="Supervised, structured play with a vetted pack. Your dog comes home happy, exercised, and ready to nap."
        imageCaption="Six dogs mid-play in the yard"
        tone="sunset"
        cta={
          <>
            <ButtonLink href="/book" size="lg">
              Start Daycare <ArrowRightIcon />
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Book a Free Tour
            </ButtonLink>
          </>
        }
      />

      <Section bg="cream">
        <SectionHeader
          eyebrow="A day in the life"
          title="From drop-off to dog-tired."
        />
        <ol className="grid gap-6 md:grid-cols-3">
          {day.map((d, i) => (
            <li key={d.time} className="relative">
              <Placeholder
                caption={`${d.title.toLowerCase()} photo`}
                tone={i % 2 ? "warm" : "cool"}
                aspect="aspect-[4/3]"
              />
              <div className="mt-4 font-hand text-2xl text-clay">{d.time}</div>
              <h3 className="font-display text-heading-l text-forest">
                {d.title}
              </h3>
              <p className="mt-1 text-body-m text-stone">{d.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section bg="bone">
        <SectionHeader
          eyebrow="Packages"
          title="Pricing that rewards regulars."
          description="Save more the more your pup plays."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((p) => (
            <Card
              key={p.name}
              className={p.featured ? "ring-2 ring-marigold relative" : ""}
            >
              {p.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-marigold px-3 py-1 text-body-s font-bold text-charcoal">
                  Best value
                </span>
              )}
              <h3 className="font-display text-heading-l text-forest">{p.name}</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-display text-display-m text-forest">
                  {p.price}
                </span>
                <span className="text-body-s text-stone">{p.per}</span>
              </div>
              <ButtonLink
                href="/book"
                variant="ghost"
                size="md"
                className="mt-4 px-0"
              >
                Choose <ArrowRightIcon />
              </ButtonLink>
            </Card>
          ))}
        </div>
      </Section>

      <Section bg="cream">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <Placeholder
            caption="Dog meeting the pack on temperament test"
            tone="warm"
            aspect="aspect-[4/3]"
          />
          <div>
            <span className="font-hand text-2xl text-clay">Is my dog ready?</span>
            <h2 className="mt-2 font-display text-display-m text-forest">
              Every pup gets a free temperament test.
            </h2>
            <p className="mt-4 text-body-l text-stone">
              We don't just throw your dog into the deep end. The test is a low-stress, 90-minute meet-and-greet
              with a small, matched group — we observe, take notes, and decide together if daycare is the right fit.
              No pressure, no charge.
            </p>
            <ButtonLink href="/contact" className="mt-6">
              Schedule a temperament test
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section bg="bone">
        <SectionHeader
          eyebrow="Requirements"
          title="What we need from you."
        />
        <div className="mx-auto max-w-2xl">
          <Checklist items={requirements} />
        </div>
      </Section>

      <CtaBand
        title="Set your dog up for the best week of their life."
        subtitle="First full day is 50% off after a successful temperament test."
        primaryLabel="Start Daycare"
      />
    </>
  );
}
