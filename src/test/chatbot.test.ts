import { describe, expect, it } from "vitest";

import { answerQuestion, needsFor, replyTo } from "@/data/chatbot";
import { findProduct, sectorChoices } from "@/lib/products";

describe("assistant", () => {
  it("ignores case and accents and understands synonyms", () => {
    expect(answerQuestion("BOÎTES à gâteau").products?.[0]).toBe("boite-gateau-fenetre");
    expect(answerQuestion("du scotch").products).toContain("ruban-adhesif-emballage");
    expect(answerQuestion("film à bulles").products?.[0]).toBe("film-a-bulles");
    expect(answerQuestion("gants").products).toEqual(["gants-usage-unique"]);
  });

  it("never gives a price, hours, delivery or stock answer", () => {
    expect(answerQuestion("Quel est le prix des cartons ?").text).toBe(
      "Les prix sont communiqués sur devis.",
    );
    for (const question of ["Vos horaires ?", "Vous livrez à Rabat ?", "C’est en stock ?"]) {
      expect(answerQuestion(question).text).toContain("à confirmer avec l’équipe");
    }
  });

  it("admits when it does not know and offers the quick replies", () => {
    const reply = answerQuestion("Qui a gagné le match ?");
    expect(reply.text).toContain("Je n’ai pas la réponse");
    expect(reply.options).toHaveLength(4);
  });

  it("leads every sector and need to three real products", () => {
    for (const sector of sectorChoices) {
      expect(needsFor(sector.slug).length).toBeGreaterThan(1);
      for (const need of needsFor(sector.slug)) {
        const reply = replyTo({ type: "need", sector: sector.slug, need });
        expect(reply.products).toHaveLength(3);
        expect(reply.products?.every((slug) => findProduct(slug))).toBe(true);
      }
    }
  });
});
