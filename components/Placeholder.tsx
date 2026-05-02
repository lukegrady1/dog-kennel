type Tone = "warm" | "cool" | "earth" | "sunset";

const tones: Record<Tone, string> = {
  warm: "bg-gradient-to-br from-marigold/40 via-bone to-clay/30",
  cool: "bg-gradient-to-br from-sky/60 via-cream to-forest/20",
  earth: "bg-gradient-to-br from-forest/30 via-bone to-clay/40",
  sunset: "bg-gradient-to-br from-sunset/40 via-marigold/30 to-bone",
};

export function Placeholder({
  caption,
  tone = "warm",
  aspect = "aspect-[16/10]",
  rounded = "rounded-card",
  className = "",
}: {
  caption: string;
  tone?: Tone;
  aspect?: string;
  rounded?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={caption}
      className={`relative overflow-hidden ${rounded} ${aspect} ${tones[tone]} ${className}`}
    >
      <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
        <span className="font-hand text-2xl text-forest/70">{caption}</span>
      </div>
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-forest/10" />
    </div>
  );
}
