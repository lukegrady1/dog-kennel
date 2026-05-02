import { CheckIcon } from "./icons";

export function Checklist({
  items,
  columns = 1,
  tone = "marigold",
}: {
  items: string[];
  columns?: 1 | 2;
  tone?: "marigold" | "forest";
}) {
  const grid = columns === 2 ? "sm:grid-cols-2" : "";
  const color = tone === "marigold" ? "text-marigold" : "text-forest";
  return (
    <ul className={`grid gap-3 ${grid}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-body-m text-charcoal">
          <span
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream ${color}`}
          >
            <CheckIcon size={16} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
