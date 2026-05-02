"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/content";
import { ButtonLink } from "./Button";
import { ArrowRightIcon, CloseIcon, MenuIcon, PawIcon } from "./icons";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-cream/95 backdrop-blur shadow-[0_2px_16px_-8px_rgba(31,42,36,0.25)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-wide flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 text-forest">
          <PawIcon size={28} className="text-marigold" />
          <span className="font-display text-heading-m">{site.kennelName}</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-body-m font-medium text-forest hover:text-sunset transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink
            href="/book"
            size="md"
            className="hidden md:inline-flex"
          >
            Book a Stay <ArrowRightIcon />
          </ButtonLink>
          <button
            type="button"
            className="lg:hidden p-2 text-forest"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-cream lg:hidden">
          <div className="container-wide flex items-center justify-between py-4">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 text-forest"
            >
              <PawIcon size={28} className="text-marigold" />
              <span className="font-display text-heading-m">{site.kennelName}</span>
            </Link>
            <button
              type="button"
              className="p-2 text-forest"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <CloseIcon />
            </button>
          </div>
          <nav className="container-wide flex flex-col gap-2 pt-8">
            {navLinks.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-forest/10 py-4 text-display-m font-display text-forest animate-fade-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {l.label}
              </Link>
            ))}
            <ButtonLink
              href="/book"
              size="lg"
              className="mt-8 self-start"
              onClick={() => setOpen(false)}
            >
              Book a Stay <ArrowRightIcon />
            </ButtonLink>
          </nav>
        </div>
      )}
    </header>
  );
}
