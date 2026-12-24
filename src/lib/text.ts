/** Lower case, no accents, plain apostrophes: used by the catalogue search and the assistant. */
export function normalizeText(value: string): string {
  return value
    .toLocaleLowerCase("fr")
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
