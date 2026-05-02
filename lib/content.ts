export const site = {
  kennelName: "[Kennel Name]",
  city: "[City]",
  state: "[State]",
  tagline: "Where every dog has their day.",
  phone: "(555) 123-WOOF",
  phoneHref: "tel:5551239663",
  textHref: "sms:5551239663",
  email: "hello@kennelname.com",
  address: "123 Wagging Tail Lane, [City], [State] 00000",
  founded: 2013,
  rating: 4.9,
  reviewCount: 280,
  hours: [
    { day: "Mon – Fri", hours: "6:30 am – 7:30 pm" },
    { day: "Saturday", hours: "8:00 am – 6:00 pm" },
    { day: "Sunday", hours: "8:00 am – 12:00 pm (pickup only)" },
  ],
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },
};

export const services = [
  {
    slug: "boarding",
    name: "Boarding",
    icon: "moon",
    blurb: "Cozy overnight suites with 24/7 staff and tuck-ins included.",
  },
  {
    slug: "daycare",
    name: "Daycare",
    icon: "sun",
    blurb: "All-day play and naps with a vetted, well-matched pack.",
  },
  {
    slug: "grooming",
    name: "Grooming",
    icon: "scissors",
    blurb: "Baths, cuts, and spa add-ons by certified groomers.",
  },
  {
    slug: "training",
    name: "Training",
    icon: "paw",
    blurb: "Positive-reinforcement classes, privates, and board-and-train.",
  },
] as const;

export const navLinks = [
  { href: "/boarding", label: "Boarding" },
  { href: "/daycare", label: "Daycare" },
  { href: "/grooming", label: "Grooming" },
  { href: "/training", label: "Training" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];
