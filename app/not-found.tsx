import { ButtonLink } from "@/components/Button";
import { PawIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="pt-32 md:pt-44 pb-32">
      <div className="container-wide max-w-2xl text-center">
        <PawIcon size={80} className="mx-auto text-marigold animate-spin-slow" />
        <h1 className="mt-8 font-display text-display-l text-forest">404</h1>
        <p className="mt-3 font-display text-heading-l text-charcoal">
          Looks like this page chased a squirrel.
        </p>
        <p className="mt-3 text-body-l text-stone">
          The link you followed may be broken, or the page may have been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
