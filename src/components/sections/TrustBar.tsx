import { Camera, ConciergeBell, Palette, Printer } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { Dictionary } from "@/lib/i18n";

export function TrustBar({ highlights }: { highlights: Dictionary["highlights"] }) {
  const items = [
    { icon: Camera, text: highlights.camera },
    { icon: Printer, text: highlights.prints },
    { icon: Palette, text: highlights.templates },
    { icon: ConciergeBell, text: highlights.concierge },
  ];

  return (
    <section aria-label={highlights.label} className="border-y border-gold/20 bg-charcoal px-6 py-9">
      <Reveal>
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          {items.map(({ icon: Icon, text }, index) => (
            <li key={text} className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:text-left">
              <Icon
                className="icon-glow size-6 shrink-0 text-gold"
                style={{ ["--glow-delay" as string]: `${index * 0.8}s` }}
                strokeWidth={1.25}
              />
              <span className="label-caps max-w-48 leading-relaxed text-ivory/85">{text}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
