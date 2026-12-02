import { Aperture, ConciergeBell, Gem, Printer } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import type { Dictionary } from "@/lib/i18n";

export function Experience({ experience }: { experience: Dictionary["experience"] }) {
  const { portraits, prints, design, concierge } = experience.items;
  const cards = [
    { icon: Aperture, ...portraits },
    { icon: Printer, ...prints },
    { icon: Gem, ...design },
    { icon: ConciergeBell, ...concierge },
  ];

  return (
    <Section id="experience" eyebrow={experience.eyebrow} title={experience.title} subtitle={experience.subtitle}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ icon: Icon, title, text }, index) => (
          <Reveal key={title} delay={index * 0.1} className="h-full">
            <article className="glass-card group h-full rounded-2xl p-8 transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_-24px_rgb(212_175_55/0.45)]">
              <span className="flex size-14 items-center justify-center rounded-full border border-gold/30 text-gold transition duration-500 group-hover:bg-gold group-hover:text-obsidian">
                <Icon className="size-6" strokeWidth={1.25} />
              </span>
              <h3 className="mt-7 text-2xl leading-snug font-medium">{title}</h3>
              <p className="mt-4 text-sm leading-relaxed">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
