import { ButtonLink } from "@/components/Button";
import { Card } from "@/components/Card";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Placeholder } from "@/components/Placeholder";
import { Section, SectionHeader } from "@/components/Section";
import { ArrowRightIcon } from "@/components/icons";

const sizes = ["Toy (under 15 lb)", "Small (15–25 lb)", "Medium (25–50 lb)", "Large (50–80 lb)", "XL (80+ lb)"];

const services = [
  { name: "Bath & brush", prices: [35, 45, 60, 75, 95] },
  { name: "Full groom", prices: [65, 80, 100, 125, 155] },
  { name: "Nail trim", prices: [18, 18, 22, 22, 26] },
  { name: "De-shed treatment", prices: [25, 35, 50, 65, 80] },
  { name: "Teeth brushing", prices: [12, 12, 15, 15, 18] },
];

const addons = [
  { name: "Blueberry facial", price: 8, blurb: "Smells incredible. Looks adorable." },
  { name: "Paw balm", price: 6, blurb: "For cracked or sandy pads." },
  { name: "Bandana or bow tie", price: 5, blurb: "Pickup-ready glamour." },
  { name: "Cologne spritz", price: 4, blurb: "Subtle. Promise." },
];

export const metadata = { title: "Grooming" };

export default function GroomingPage() {
  return (
    <>
      <PageHero
        eyebrow="Spa day"
        title="Looking good, feeling great."
        subtitle="Certified groomers, low-stress techniques, and a finish that smells incredible. Your dog leaves the spa smiling."
        imageCaption="Close-up of a freshly groomed face"
        tone="cool"
        cta={
          <ButtonLink href="/book" size="lg">
            Book Grooming <ArrowRightIcon />
          </ButtonLink>
        }
      />

      <Section bg="cream">
        <SectionHeader
          eyebrow="Service menu"
          title="Pricing by size."
          description="Final price depends on coat condition. We always quote before scissors."
        />
        <div className="overflow-x-auto rounded-card bg-bone">
          <table className="w-full min-w-[640px] text-left">
            <thead className="bg-forest text-cream">
              <tr>
                <th className="px-6 py-4 font-display text-heading-m">Service</th>
                {sizes.map((s) => (
                  <th key={s} className="px-4 py-4 font-display text-body-m">
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {services.map((s, i) => (
                <tr key={s.name} className={i % 2 ? "bg-cream/40" : ""}>
                  <td className="px-6 py-4 font-bold text-forest">{s.name}</td>
                  {s.prices.map((p, j) => (
                    <td key={j} className="px-4 py-4 text-body-m text-charcoal">
                      ${p}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section bg="bone">
        <SectionHeader
          eyebrow="Add-ons"
          title="A little extra something."
          description="Treat-yourself energy, dog edition."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {addons.map((a) => (
            <Card key={a.name}>
              <h3 className="font-display text-heading-m text-forest">
                {a.name}
              </h3>
              <div className="mt-1 font-display text-heading-l text-marigold">
                +${a.price}
              </div>
              <p className="mt-2 text-body-m text-stone">{a.blurb}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section bg="cream">
        <SectionHeader
          eyebrow="Before & after"
          title="Real dogs, real glow-ups."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Placeholder
              key={i}
              caption={`Before/after #${i + 1}`}
              tone={i % 2 ? "warm" : "earth"}
              aspect="aspect-square"
            />
          ))}
        </div>
      </Section>

      <Section bg="sky">
        <div className="grid gap-12 md:grid-cols-[2fr_3fr] md:items-center">
          <Placeholder
            caption="Photo of head groomer + cert badge"
            tone="warm"
            aspect="aspect-[4/5]"
          />
          <div>
            <span className="font-hand text-2xl text-clay">Meet your groomer</span>
            <h2 className="mt-2 font-display text-display-m text-forest">
              [Groomer Name], NCMG
            </h2>
            <p className="mt-4 text-body-l text-stone">
              Twelve years behind the table. Certified Master Groomer through the National Dog Groomers Association.
              Specialty: anxious dogs, senior dogs, and the impossible matt that another shop turned away.
            </p>
            <p className="mt-4 text-body-m text-stone">
              Every appointment includes a written hand-off note: what we trimmed, what we noticed, and what to watch for.
            </p>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Time for a touch-up?"
        subtitle="Most clients book a full groom every 6–8 weeks. We'll text reminders if you'd like."
        primaryLabel="Book Grooming"
      />
    </>
  );
}
