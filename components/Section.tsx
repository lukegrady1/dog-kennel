import type { ReactNode } from "react";

export function Section({
  children,
  bg = "cream",
  className = "",
  id,
}: {
  children: ReactNode;
  bg?: "cream" | "bone" | "sky" | "forest" | "marigold";
  className?: string;
  id?: string;
}) {
  const bgs = {
    cream: "bg-cream text-charcoal",
    bone: "bg-bone text-charcoal",
    sky: "bg-sky/40 text-charcoal",
    forest: "bg-forest text-cream",
    marigold: "bg-marigold text-charcoal",
  } as const;

  return (
    <section id={id} className={`${bgs[bg]} py-20 md:py-28 ${className}`}>
      <div className="container-wide">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`mb-12 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <span className="inline-block font-hand text-2xl text-clay">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2 font-display text-display-m md:text-display-l text-forest">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-body-l text-stone">{description}</p>
      )}
    </div>
  );
}
