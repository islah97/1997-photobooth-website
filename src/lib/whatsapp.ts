/** Builds a wa.me link with a pre-filled message. */
export function buildWhatsAppUrl(number: string, message: string): string {
  // Keep "X" so the unedited placeholder number stays recognisable.
  const digits = number.replace(/[^0-9X]/gi, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Replaces {key} placeholders in a message. */
export function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
