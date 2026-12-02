/** Supported languages. Kept apart from the dictionaries so client code stays small. */
export const locales = ["ms", "en"] as const;
export const defaultLocale = "ms";

export type Locale = (typeof locales)[number];
