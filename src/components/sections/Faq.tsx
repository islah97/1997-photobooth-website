import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import type { Dictionary } from "@/lib/i18n";
import { Accordion } from "./Accordion";

export function Faq({ faq }: { faq: Dictionary["faq"] }) {
  return (
    <Section id="faq" tone="charcoal" eyebrow={faq.eyebrow} title={faq.title}>
      <Reveal className="mx-auto max-w-3xl">
        <Accordion items={faq.items} />
      </Reveal>
    </Section>
  );
}
