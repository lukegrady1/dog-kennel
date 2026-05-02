"use client";

import Link from "next/link";
import { navLinks, services, site } from "@/lib/content";
import { FacebookIcon, InstagramIcon, PawIcon } from "./icons";

export function Footer() {
  return (
    <footer className="bg-forest text-cream pt-20 pb-10 mt-24">
      <div className="container-wide grid gap-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <PawIcon size={28} className="text-marigold" />
            <span className="font-display text-heading-m">{site.kennelName}</span>
          </div>
          <p className="mt-4 text-cream/80 text-body-m max-w-xs">
            {site.tagline} Family-owned in {site.city} since {site.founded}.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.social.instagram}
              aria-label="Instagram"
              className="rounded-full border border-cream/30 p-2 hover:bg-marigold hover:text-charcoal hover:border-marigold transition-colors"
            >
              <InstagramIcon />
            </a>
            <a
              href={site.social.facebook}
              aria-label="Facebook"
              className="rounded-full border border-cream/30 p-2 hover:bg-marigold hover:text-charcoal hover:border-marigold transition-colors"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <h3 className="font-display text-heading-m text-cream">Services</h3>
            <ul className="mt-4 space-y-2 text-cream/80">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`} className="hover:text-marigold">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-heading-m text-cream">Visit Us</h3>
            <ul className="mt-4 space-y-2 text-cream/80">
              {navLinks
                .filter((l) =>
                  ["/about", "/faq", "/contact"].includes(l.href),
                )
                .map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-marigold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              <li>
                <Link href="/book" className="hover:text-marigold">
                  Book a Stay
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div>
          <h3 className="font-display text-heading-m text-cream">Stay in touch</h3>
          <p className="mt-4 text-cream/80 text-body-m">
            Monthly pup tips and the occasional boarding deal. No spam, ever.
          </p>
          <form
            className="mt-4 flex gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="you@yourpup.com"
              aria-label="Email address"
              className="flex-1 rounded-full bg-cream/10 border border-cream/30 px-4 py-2 text-cream placeholder:text-cream/50 focus:border-marigold focus:bg-cream/15 outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-marigold text-charcoal px-4 py-2 font-bold hover:bg-sunset transition-colors"
            >
              Join
            </button>
          </form>
          <ul className="mt-6 space-y-1 text-body-s text-cream/70">
            <li>{site.address}</li>
            <li>
              <a href={site.phoneHref} className="hover:text-marigold">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-marigold">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-wide mt-14 flex flex-col gap-2 border-t border-cream/15 pt-6 text-body-s text-cream/60 md:flex-row md:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {site.kennelName}. Insured &amp; bonded.
        </p>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-marigold">Privacy</Link>
          <Link href="#" className="hover:text-marigold">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
