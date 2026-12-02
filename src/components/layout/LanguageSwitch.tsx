"use client";

import type { MouseEvent } from "react";
import { locales, type Locale } from "@/lib/locales";

const names: Record<Locale, { short: string; full: string }> = {
  ms: { short: "BM", full: "Bahasa Melayu" },
  en: { short: "EN", full: "English" },
};

/** Switches between /ms and /en, staying on the section being read. */
export function LanguageSwitch({ current, label }: { current: Locale; label: string }) {
  const keepSection = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.hash = window.location.hash;
  };

  return (
    <div role="group" aria-label={label} className="flex items-center rounded-full border border-gold/25 p-0.5">
      {locales.map((locale) => (
        <a
          key={locale}
          href={`/${locale}`}
          hrefLang={locale}
          lang={locale}
          title={names[locale].full}
          aria-current={locale === current ? "true" : undefined}
          onClick={keepSection}
          className={`rounded-full px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.15em] transition-colors ${
            locale === current ? "bg-gold-gradient text-obsidian" : "text-muted hover:text-ivory"
          }`}
        >
          {names[locale].short}
        </a>
      ))}
    </div>
  );
}
