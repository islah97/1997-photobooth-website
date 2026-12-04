import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import type { Dictionary } from "@/lib/i18n";

export function FinalCta({ finalCta, bookingUrl }: { finalCta: Dictionary["finalCta"]; bookingUrl: string }) {
  return (
    <section className="relative overflow-hidden bg-obsidian px-6 py-24 sm:py-32">
      <Reveal className="relative mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-charcoal px-6 py-20 text-center sm:px-16">
          <div aria-hidden="true" className="ambient-glow -top-80 left-1/2 size-[44rem] -translate-x-1/2" />
          <div className="relative">
            <p className="label-caps text-gold">{finalCta.eyebrow}</p>
            <h2 className="mx-auto mt-6 max-w-3xl text-4xl leading-tight font-medium text-balance sm:text-6xl">
              {finalCta.title}
            </h2>
            <p className="mx-auto mt-7 max-w-xl leading-relaxed text-pretty">{finalCta.subtitle}</p>
            <ButtonLink href={bookingUrl} data-umami-event="booking" data-umami-event-place="final-cta" external className="mt-10">
              {finalCta.button}
              <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
