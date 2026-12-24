import { site } from "./site";

export type QuoteDetails = {
  name: string;
  company: string;
  phone: string;
  city: string;
  products: string;
  quantity: string;
  notes: string;
};

export function buildQuoteMessage(details: QuoteDetails): string {
  const lines = [
    "Demande de devis — DEBWEN TECHNOLOGIE",
    `Nom : ${details.name}`,
    details.company && `Société : ${details.company}`,
    details.phone && `Téléphone : ${details.phone}`,
    details.city && `Ville : ${details.city}`,
    details.products && `Produits : ${details.products}`,
    details.quantity && `Quantité : ${details.quantity}`,
    details.notes && `Remarques : ${details.notes}`,
  ];
  return lines.filter((line): line is string => Boolean(line)).join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
