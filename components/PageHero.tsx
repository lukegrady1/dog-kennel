import type { ReactNode } from "react";
import { Placeholder } from "./Placeholder";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  cta,
  imageCaption,
  tone = "warm",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  cta?: ReactNode;
  imageCaption: string;
  tone?: "warm" | "cool" | "earth" | "sunset";
}) {
  return (
    <section className="pt-32 md:pt-40 pb-16">
      <div className="container-wide grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          {eyebrow && (
            <span className="font-hand text-2xl text-clay">{eyebrow}</span>
          )}
          <h1 className="mt-2 font-display text-display-m md:text-display-l text-forest animate-fade-up">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-body-l text-stone max-w-xl animate-fade-up-delay-1">
              {subtitle}
            </p>
          )}
          {cta && (
            <div className="mt-8 flex flex-wrap gap-4 animate-fade-up-delay-2">
              {cta}
            </div>
          )}
        </div>
        <div className="animate-fade-up-delay-2">
          <Placeholder
            caption={imageCaption}
            tone={tone}
            aspect="aspect-[5/4]"
          />
        </div>
      </div>
    </section>
  );
}
