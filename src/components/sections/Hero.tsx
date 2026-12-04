import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { images, site } from "@/config/site";
import type { Dictionary } from "@/lib/i18n";
import type { StripDesign } from "@/lib/site-content";
import { HeroStrips } from "./HeroStrips";

type Props = {
  hero: Dictionary["hero"];
  bookingUrl: string;
  /** The first three are shown; a sample strip fills any place without one. */
  designs: StripDesign[];
};

// The text uses CSS animation so it appears without waiting for JavaScript.
export function Hero({ hero, bookingUrl, designs }: Props) {
  const strips = images.heroStrips.map((sample, index) => designs[index] ?? sample);

  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden px-6 pt-32 pb-20">
      {/* Studio spotlight and gold ambience */}
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_72%_0%,rgb(255_244_214/0.11),transparent_70%)]" />
      <div aria-hidden="true" className="ambient-glow top-1/4 -right-40 size-[44rem]" />
      <div aria-hidden="true" className="ambient-glow -bottom-72 -left-64 size-[36rem]" />
      <div aria-hidden="true" className="camera-flash" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <p className="label-caps animate-rise text-gold">{hero.eyebrow}</p>
          <h1 className="mt-6 animate-rise text-[2.75rem] leading-[1.08] font-medium text-balance [animation-delay:.1s] sm:text-6xl xl:text-7xl">
            {hero.titleStart}{" "}
            <em className="text-gold-gradient pr-1 box-decoration-clone">{hero.titleAccent}</em>
          </h1>
          <p className="mx-auto mt-8 max-w-xl animate-rise leading-relaxed text-pretty [animation-delay:.2s] sm:text-lg lg:mx-0">
            {hero.subtitle}
          </p>
          <div className="mt-10 flex animate-rise flex-col gap-4 [animation-delay:.3s] sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <ButtonLink href={bookingUrl} data-umami-event="booking" data-umami-event-place="hero" external>
              {hero.primaryCta}
              <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href="#packages" variant="outline">
              {hero.secondaryCta}
            </ButtonLink>
          </div>
        </div>

        <HeroStrips strips={strips} caption={hero.stripCaption} alt={site.name} />
      </div>
    </section>
  );
}
