import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-bold rounded-full transition-all duration-200 ease-out focus-visible:outline-none";

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-body-m",
  lg: "px-8 py-4 text-body-l",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-marigold text-charcoal shadow-md hover:bg-sunset hover:-translate-y-0.5 hover:shadow-lg",
  secondary:
    "bg-transparent text-forest border-2 border-forest hover:bg-forest hover:text-cream",
  ghost: "text-forest underline-offset-4 hover:underline",
};

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps & ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps & ComponentProps<"button">) {
  return (
    <button
      {...props}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
