import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  rotate = false,
}: {
  children: ReactNode;
  className?: string;
  rotate?: boolean;
}) {
  return (
    <div
      className={`rounded-card bg-bone p-8 border border-cream/80 transition-all duration-200 ${
        rotate
          ? "hover:-translate-y-1 hover:-rotate-1 hover:shadow-lg"
          : "hover:-translate-y-1 hover:shadow-lg"
      } ${className}`}
    >
      {children}
    </div>
  );
}
