import Link from "next/link";
import { site } from "@/lib/content";
import { CalendarIcon, MessageIcon, PhoneIcon } from "./icons";

export function MobileBottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 md:hidden">
      <div className="m-3 grid grid-cols-3 rounded-full bg-forest text-cream shadow-lg">
        <a
          href={site.phoneHref}
          className="flex items-center justify-center gap-2 py-3 font-medium border-r border-cream/20"
        >
          <PhoneIcon /> Call
        </a>
        <a
          href={site.textHref}
          className="flex items-center justify-center gap-2 py-3 font-medium border-r border-cream/20"
        >
          <MessageIcon /> Text
        </a>
        <Link
          href="/book"
          className="flex items-center justify-center gap-2 py-3 font-bold bg-marigold text-charcoal rounded-r-full"
        >
          <CalendarIcon /> Book
        </Link>
      </div>
    </div>
  );
}
