import { describe, expect, it } from "vitest";

import { buildQuoteMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const emptyQuote = {
  name: "Amina",
  company: "Atelier du Pain",
  phone: "+212 600 000 000",
  city: "Casablanca",
  products: "Boîte pâtissière",
  quantity: "À préciser",
  notes: "Merci de me recontacter.",
};

describe("quote preparation", () => {
  it("creates a WhatsApp link with the full request text encoded", () => {
    const message = buildQuoteMessage(emptyQuote);
    const url = new URL(buildWhatsAppUrl(message));

    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/212661104246");
    expect(url.searchParams.get("text")).toBe(message);
    expect(message).toContain("Produits : Boîte pâtissière");
  });

  it("omits optional details the visitor leaves blank", () => {
    const message = buildQuoteMessage({ ...emptyQuote, company: "", phone: "", notes: "" });

    expect(message).toContain("Nom : Amina");
    expect(message).not.toContain("Société :");
    expect(message).not.toContain("Téléphone :");
    expect(message).not.toContain("Remarques :");
  });
});
