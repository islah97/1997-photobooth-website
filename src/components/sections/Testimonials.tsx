import { Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import type { Dictionary } from "@/lib/i18n";

type Props = {
  testimonials: Dictionary["testimonials"];
  showSampleNote: boolean;
};

export function Testimonials({ testimonials, showSampleNote }: Props) {
  return (
    <Section eyebrow={testimonials.eyebrow} title={testimonials.title}>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.items.map((item, index) => (
          <Reveal key={index} delay={index * 0.12} className="h-full">
            <figure className="glass-card flex h-full flex-col rounded-2xl p-8 transition duration-500 hover:-translate-y-1.5">
              <div role="img" aria-label={testimonials.ratingLabel} className="flex gap-1.5 text-gold">
                {Array.from({ length: 5 }, (_, star) => (
                  <Star key={star} className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-6 grow font-serif text-2xl leading-snug text-ivory italic">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-8 border-t border-gold/20 pt-5">
                <span className="label-caps block text-champagne">{item.author}</span>
                <span className="mt-2 block text-sm">{item.role}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      {showSampleNote && (
        <p className="mt-10 text-center text-xs italic">{testimonials.sampleNote}</p>
      )}
    </Section>
  );
}
