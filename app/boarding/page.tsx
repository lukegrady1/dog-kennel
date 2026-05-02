import { ButtonLink } from "@/components/Button";
import { Card } from "@/components/Card";
import { Checklist } from "@/components/Checklist";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Placeholder } from "@/components/Placeholder";
import { Section, SectionHeader } from "@/components/Section";
import { ArrowRightIcon } from "@/components/icons";

const tiers = [
  {
    name: "Standard Suite",
    price: 55,
    sqft: "4 × 6 ft",
    desc: "Cozy, climate-controlled, raised cot, full visibility to staff station.",
    perks: ["Twice-daily meals", "4+ outdoor playtimes", "Nightly tuck-in"],
  },
  {
    name: "Deluxe Suite",
    price: 75,
    sqft: "6 × 8 ft",
    desc: "More room to stretch, plush bed, private window, calming music station.",
    perks: ["Everything in Standard", "Plush memory-foam bed", "Private window"],
    featured: true,
  },
  {
    name: "Luxury Suite",
    price: 110,
    sqft: "8 × 10 ft",
    desc: "Hotel-style room with raised platform bed, TV with calming dog channel, webcam.",
    perks: ["Everything in Deluxe", "Live webcam", "1:1 cuddle session daily"],
  },
];

const included = [
  "Twice-daily meals (your food)",
  "4+ supervised outdoor playtimes",
  "Climate-controlled suite",
  "Nightly tuck-in & lights-out",
  "Daily photo update via text",
  "Medication administration",
];

const bring = [
  "Pre-portioned food in labeled bags",
  "Vaccination records (rabies, DHPP, Bordetella)",
  "One comfort item (blanket or t-shirt)",
  "Any medications + dosing notes",
  "A flat collar with ID tag",
];

const pricing = [
  { nights: "1 night", rate: "Standard rate" },
  { nights: "3+ nights", rate: "10% off" },
  { nights: "7+ nights", rate: "15% off" },
  { nights: "14+ nights", rate: "20% off" },
];

export const metadata = { title: "Boarding" };

export default function BoardingPage() {
  return (
    <>
      <PageHero
        eyebrow="Overnight stays"
        title="Overnight stays that feel like home."
        subtitle="Climate-controlled suites, 24/7 staff, and a nightly tuck-in. Your dog sleeps easy. So do you."
        imageCaption="Cozy suite with a sleepy dog"
        tone="earth"
        cta={
          <>
            <ButtonLink href="/book" size="lg">
              Reserve Boarding <ArrowRightIcon />
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Tour the Facility
            </ButtonLink>
          </>
        }
      />

      <Section bg="cream">
        <SectionHeader
          eyebrow="Pick your room"
          title="Three suite tiers, every dog welcome."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <Card
              key={t.name}
              className={
                t.featured
                  ? "ring-2 ring-marigold relative bg-cream"
                  : ""
              }
            >
              {t.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-marigold px-3 py-1 text-body-s font-bold text-charcoal">
                  Most popular
                </span>
              )}
              <Placeholder
                caption={`Photo of ${t.name.toLowerCase()}`}
                tone={t.featured ? "warm" : "earth"}
                aspect="aspect-[4/3]"
                className="mb-5"
              />
              <h3 className="font-display text-heading-l text-forest">
                {t.name}
              </h3>
              <div className="mt-1 text-body-s text-stone">{t.sqft}</div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-display text-display-m text-forest">
                  ${t.price}
                </span>
                <span className="text-body-s text-stone">/ night</span>
              </div>
              <p className="mt-3 text-body-m text-stone">{t.desc}</p>
              <ul className="mt-5 space-y-2 text-body-m text-charcoal">
                {t.perks.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-marigold">•</span> {p}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section bg="bone">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-display-m text-forest">
              What's included.
            </h2>
            <p className="mt-3 text-body-l text-stone">
              Every stay, every suite. No nickel-and-diming.
            </p>
            <div className="mt-8">
              <Checklist items={included} />
            </div>
          </div>
          <div>
            <h2 className="font-display text-display-m text-forest">
              What to bring.
            </h2>
            <p className="mt-3 text-body-l text-stone">
              We'll handle the rest. Email us if you forget anything.
            </p>
            <div className="mt-8">
              <Checklist items={bring} tone="forest" />
            </div>
          </div>
        </div>
      </Section>

      <Section bg="cream">
        <SectionHeader
          eyebrow="Stay longer, save more"
          title="Multi-night discounts."
        />
        <div className="mx-auto max-w-2xl overflow-hidden rounded-card bg-bone">
          <table className="w-full text-left">
            <thead className="bg-forest text-cream">
              <tr>
                <th className="px-6 py-4 font-display text-heading-m">Stay</th>
                <th className="px-6 py-4 font-display text-heading-m">Discount</th>
              </tr>
            </thead>
            <tbody>
              {pricing.map((p, i) => (
                <tr
                  key={p.nights}
                  className={i % 2 ? "bg-cream/40" : ""}
                >
                  <td className="px-6 py-4 text-body-l text-forest">{p.nights}</td>
                  <td className="px-6 py-4 text-body-l font-bold text-marigold">
                    {p.rate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <CtaBand
        title="Holidays book out 6+ weeks ahead."
        subtitle="Reserve your dates now and lock in the suite you want."
        primaryLabel="Reserve Boarding"
      />
    </>
  );
}
