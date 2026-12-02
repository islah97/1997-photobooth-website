import type { ReactNode } from "react";
import { GrowLine } from "./GrowLine";
import { Reveal } from "./Reveal";

type Props = {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: "obsidian" | "charcoal";
  children: ReactNode;
};

/** A page section with the standard centred heading. */
export function Section({ id, eyebrow, title, subtitle, tone = "obsidian", children }: Props) {
  const background = tone === "charcoal" ? "bg-charcoal" : "bg-obsidian";

  return (
    <section id={id} className={`relative overflow-hidden px-6 py-24 sm:py-32 ${background}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="label-caps text-gold">{eyebrow}</p>
          <h2 className="mt-5 text-4xl leading-tight font-medium text-balance sm:text-5xl">
            {title}
          </h2>
          <GrowLine className="mx-auto mt-7 w-32" />
          {subtitle && <p className="mt-7 leading-relaxed text-pretty">{subtitle}</p>}
        </Reveal>
        <div className="mt-16 sm:mt-20">{children}</div>
      </div>
    </section>
  );
}
