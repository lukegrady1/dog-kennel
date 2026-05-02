type IconProps = {
  className?: string;
  size?: number;
  strokeWidth?: number;
};

const base = (size: number, className: string) =>
  ({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  }) as const;

export function PawIcon({ size = 24, strokeWidth = 1.8, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <ellipse cx="6.5" cy="9" rx="1.6" ry="2.2" transform="rotate(-20 6.5 9)" />
      <ellipse cx="10" cy="6" rx="1.4" ry="2" />
      <ellipse cx="14" cy="6" rx="1.4" ry="2" />
      <ellipse cx="17.5" cy="9" rx="1.6" ry="2.2" transform="rotate(20 17.5 9)" />
      <path d="M8.5 16c0-2.5 1.6-4 3.5-4s3.5 1.5 3.5 4-1.6 3.5-3.5 3.5S8.5 18.5 8.5 16Z" />
    </svg>
  );
}

export function MoonIcon({ size = 24, strokeWidth = 1.8, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

export function SunIcon({ size = 24, strokeWidth = 1.8, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4" />
    </svg>
  );
}

export function ScissorsIcon({ size = 24, strokeWidth = 1.8, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M8 7.5 20 18M8 16.5 20 6" />
    </svg>
  );
}

export function PhoneIcon({ size = 20, strokeWidth = 1.8, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A14 14 0 0 1 4 7a3 3 0 0 1 1-3Z" />
    </svg>
  );
}

export function MessageIcon({ size = 20, strokeWidth = 1.8, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <path d="M4 5h16v11H8l-4 4Z" />
    </svg>
  );
}

export function CalendarIcon({ size = 20, strokeWidth = 1.8, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </svg>
  );
}

export function CheckIcon({ size = 20, strokeWidth = 2.2, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <path d="m5 12 5 5 9-11" />
    </svg>
  );
}

export function StarIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M12 2 14.6 8.6 22 9.3l-5.6 4.9L18.2 22 12 18.3 5.8 22l1.8-7.8L2 9.3l7.4-.7Z" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 18, strokeWidth = 2, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

export function MenuIcon({ size = 24, strokeWidth = 2, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ size = 24, strokeWidth = 2, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function InstagramIcon({ size = 20, strokeWidth = 1.8, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ size = 20, strokeWidth = 1.8, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <path d="M14 8h2.5V5H14a3 3 0 0 0-3 3v2H9v3h2v8h3v-8h2.4l.6-3H14V8.5c0-.3.2-.5.5-.5Z" />
    </svg>
  );
}

export function HomeIcon({ size = 24, strokeWidth = 1.8, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" />
    </svg>
  );
}

export function ShieldIcon({ size = 24, strokeWidth = 1.8, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <path d="M12 3 4 6v6c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V6Z" />
    </svg>
  );
}

export function CameraIcon({ size = 24, strokeWidth = 1.8, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <path d="M4 8h3l1.5-2h7L17 8h3v11H4Z" />
      <circle cx="12" cy="13.5" r="3.5" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 20, strokeWidth = 2, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)} strokeWidth={strokeWidth}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function iconForService(name: string, props: IconProps = {}) {
  switch (name) {
    case "moon": return <MoonIcon {...props} />;
    case "sun": return <SunIcon {...props} />;
    case "scissors": return <ScissorsIcon {...props} />;
    case "paw": return <PawIcon {...props} />;
    default: return <PawIcon {...props} />;
  }
}
