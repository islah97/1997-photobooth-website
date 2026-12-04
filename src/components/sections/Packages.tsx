import { Check, Crown } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { site } from "@/config/site";
import type { resolveBusiness } from "@/lib/booking-data";
import type { Dictionary } from "@/lib/i18n";
import { fillTemplate } from "@/lib/whatsapp";

type Props = {
  packages: Dictionary["packages"];
  tiers: ReturnType<typeof resolveBusiness>["tiers"];
  extraHourPrice: string;
};

export function Packages({ packages, tiers, extraHourPrice }: Props) {
  return (
    <Section id="packages" eyebrow={packages.eyebrow} title={packages.title} subtitle={packages.subtitle}>
      <div className="relative mx-auto grid max-w-md gap-10 lg:max-w-none lg:grid-cols-3 lg:gap-6">
        <div aria-hidden="true" className="ambient-glow top-1/2 left-1/2 size-[46rem] -translate-1/2" />

        {tiers.map((tier, index) => {
          const { id, price } = tier;
          const isFeatured = id === site.featuredPackage;

          return (
            <Reveal key={id} delay={index * 0.12} className={`relative ${isFeatured ? "lg:-my-6" : ""}`}>
              <article
                className={`relative flex h-full flex-col rounded-3xl p-8 transition duration-500 hover:-translate-y-2 sm:p-10 ${
                  isFeatured
                    ? "border border-gold bg-charcoal shadow-[0_0_70px_-14px_rgb(212_175_55/0.55)] lg:py-14"
                    : "glass-card hover:border-gold/50!"
                }`}
              >
                {isFeatured && (
                  <p className="label-caps bg-gold-gradient absolute top-0 left-1/2 flex -translate-1/2 items-center gap-2 rounded-full px-5 py-2 whitespace-nowrap text-obsidian">
                    <Crown className="size-3.5" />
                    {packages.popular}
                  </p>
                )}
                <h3 className="text-center text-3xl font-medium text-balance">{tier.name}</h3>
                <p className="mt-2 text-center text-sm">{tier.tagline}</p>
                <div className="hairline my-7" />
                <p className="text-center">
                  <span className="label-caps block">{packages.from}</span>
                  <span className="text-gold-gradient mt-2 inline-block font-serif text-5xl font-semibold lining-nums">
                    {price}
                  </span>
                </p>
                <ul className="mt-8 mb-10 grow space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm leading-relaxed text-ivory/85">
                      <Check className="mt-1 size-4 shrink-0 text-gold" strokeWidth={1.75} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={site.bookingUrl}
                  data-umami-event="booking"
                  data-umami-event-place="packages"
                  external
                  variant={isFeatured ? "gold" : "outline"}
                  className="w-full"
                >
                  {packages.cta}
                </ButtonLink>
              </article>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-10 text-center text-xs italic">
        {fillTemplate(packages.note, { price: extraHourPrice })}
      </p>
    </Section>
  );
}
