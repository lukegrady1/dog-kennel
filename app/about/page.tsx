import { Card } from "@/components/Card";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Placeholder } from "@/components/Placeholder";
import { Section, SectionHeader } from "@/components/Section";
import {
  HomeIcon,
  PawIcon,
  ShieldIcon,
  StarIcon,
} from "@/components/icons";
import { site } from "@/lib/content";

const team = [
  { name: "[Founder Name]", role: "Founder & Head Caregiver", quote: "Old goldens are my weakness." },
  { name: "[Manager Name]", role: "Daycare Manager", quote: "Anything from the herding group, all day." },
  { name: "[Groomer Name]", role: "Lead Groomer", quote: "I'd marry a Newfie if I could." },
  { name: "[Trainer Name]", role: "Lead Trainer", quote: "Mutts. Always mutts." },
  { name: "[Staff Name]", role: "Boarding Lead", quote: "Greyhounds nap better than I do." },
  { name: "[Staff Name]", role: "Overnight Crew", quote: "The bigger the snorer, the better." },
];

const values = [
  { icon: PawIcon, title: "Dogs first", body: "Every decision starts with: what's best for the dog in front of us?" },
  { icon: ShieldIcon, title: "Safety, always", body: "Vetted introductions, locked gates, trained staff. No shortcuts." },
  { icon: HomeIcon, title: "A real home", body: "We want your dog to feel like family. Because they are." },
  { icon: StarIcon, title: "Earn the trust", body: "Daily updates, transparent pricing, no surprises at pickup." },
];

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Our pack started with one good boy."
        subtitle={`Family-owned in ${site.city} since ${site.founded}. We built the kennel we wished existed when we couldn't find anyone we trusted with our own dogs.`}
        imageCaption="Founder + their dog, candid"
        tone="warm"
      />

      <Section bg="cream">
        <div className="mx-auto max-w-3xl prose-lg">
          <p className="text-body-l text-charcoal leading-relaxed">
            In {site.founded - 1}, we were two regular dog parents staring at a shut-down kennel and a calendar full of work trips.
            The places we called either had three-week waits, scary online reviews, or a vibe that just felt wrong.
          </p>
          <p className="mt-4 text-body-l text-charcoal leading-relaxed">
            So we did the unreasonable thing: we opened our own. Six dogs the first weekend. Twelve the next.
            A decade later, we've cared for over 2,400 dogs — many of them starting as nervous puppies and growing into senior regulars
            who pull their owners through our front door.
          </p>
          <p className="mt-4 text-body-l text-charcoal leading-relaxed">
            We're still family-owned. Still answer the phone ourselves on weekends. Still know every dog by name.
            And we still build every part of this place around the question: <em>what would I want for my own dog?</em>
          </p>
        </div>
      </Section>

      <Section bg="bone">
        <SectionHeader
          eyebrow="The humans"
          title="Meet the team."
          description="The faces your dog already loves."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <Card key={m.name + m.role}>
              <Placeholder
                caption={`Photo: ${m.name}`}
                tone="warm"
                aspect="aspect-[4/5]"
                className="mb-5"
              />
              <h3 className="font-display text-heading-l text-forest">{m.name}</h3>
              <div className="text-body-s text-stone">{m.role}</div>
              <p className="mt-3 font-hand text-xl text-clay">
                &ldquo;Favorite breed: {m.quote}&rdquo;
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section bg="cream">
        <SectionHeader
          eyebrow="Take a look around"
          title="Tour the facility."
          description="Always open for in-person tours — bring the kids, bring the dog."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            "Lobby & check-in",
            "Indoor play yard",
            "Outdoor turf yard",
            "Suite hallway",
            "Grooming station",
            "Naptime nook",
            "Splash pad",
            "Training room",
          ].map((c, i) => (
            <Placeholder
              key={c}
              caption={c}
              tone={(["warm", "cool", "earth", "sunset"] as const)[i % 4]}
              aspect={i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"}
            />
          ))}
        </div>
      </Section>

      <Section bg="sky">
        <SectionHeader
          eyebrow="Our values"
          title="Four things we won't compromise on."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-marigold text-charcoal">
                <v.icon size={28} />
              </div>
              <h3 className="mt-4 font-display text-heading-m text-forest">
                {v.title}
              </h3>
              <p className="mt-2 text-body-m text-stone">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Come see for yourself."
        subtitle="Tours are free, no appointment needed. Bring your dog."
        primaryLabel="Schedule a Tour"
        primaryHref="/contact"
      />
    </>
  );
}
