import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import type { Dictionary } from "@/lib/i18n";

export function Process({ process }: { process: Dictionary["process"] }) {
  return (
    <Section tone="charcoal" eyebrow={process.eyebrow} title={process.title}>
      <ol className="relative grid gap-14 md:grid-cols-3 md:gap-8">
        <li aria-hidden="true" className="hairline absolute inset-x-0 top-8 hidden md:block" />
        {process.steps.map((step, index) => (
          <li key={step.title} className="relative">
            <Reveal delay={index * 0.15} className="text-center">
              <span className="mx-auto flex size-16 items-center justify-center rounded-full border border-gold/50 bg-charcoal font-serif text-2xl text-champagne lining-nums shadow-[0_0_30px_-10px_rgb(212_175_55/0.7)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-7 text-2xl font-medium">{step.title}</h3>
              <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
