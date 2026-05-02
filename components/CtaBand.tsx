import { site } from "@/lib/content";
import { ButtonLink } from "./Button";
import { ArrowRightIcon, PhoneIcon } from "./icons";

export function CtaBand({
  title = "Ready to book your dog's next adventure?",
  subtitle,
  primaryHref = "/book",
  primaryLabel = "Book a Stay",
}: {
  title?: string;
  subtitle?: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="relative bg-marigold text-charcoal py-20 overflow-hidden">
      <div className="container-wide grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 className="font-display text-display-m md:text-display-l text-charcoal">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-body-l text-charcoal/80 max-w-xl">{subtitle}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href={primaryHref} variant="primary" size="lg" className="bg-forest text-cream hover:bg-charcoal">
            {primaryLabel} <ArrowRightIcon />
          </ButtonLink>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal px-6 py-4 font-bold hover:bg-charcoal hover:text-cream transition-colors"
          >
            <PhoneIcon /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
