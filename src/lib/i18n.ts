import { notFound } from "next/navigation";
import en from "@/content/en";
import ms from "@/content/ms";
import { locales, type Locale } from "./locales";

export type Dictionary = typeof ms;

const dictionaries: Record<Locale, Dictionary> = { ms, en };

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Resolves the route's language, or shows the 404 page for unsupported ones. */
export function getDictionary(value: string): { locale: Locale; dict: Dictionary } {
  if (!hasLocale(value)) notFound();
  return { locale: value, dict: dictionaries[value] };
}
