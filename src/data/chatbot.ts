import { findProduct, products, sectorChoices, type Product } from "@/lib/products";
import { site } from "@/lib/site";
import { normalizeText } from "@/lib/text";

export type BotAction =
  | { type: "find" }
  | { type: "sector"; sector: string }
  | { type: "need"; sector: string; need: string }
  | { type: "quote" }
  | { type: "address" }
  | { type: "contact" };

export type BotOption = { label: string; action: BotAction };
export type BotLink = "devis" | "phone" | "whatsapp" | "map";
export type BotReply = {
  text: string;
  products?: string[];
  options?: BotOption[];
  links?: BotLink[];
};

export const quickReplies: BotOption[] = [
  { label: "Trouver un emballage", action: { type: "find" } },
  { label: "Demander un devis", action: { type: "quote" } },
  { label: "Où êtes-vous ?", action: { type: "address" } },
  { label: "Vous contacter", action: { type: "contact" } },
];

export const welcome: BotReply = {
  text: "Bonjour, je suis l’Assistant D.W.T. Je réponds à partir des informations du site. Que cherchez-vous ?",
  options: quickReplies,
};

const needChoices = [
  "présenter",
  "protéger",
  "expédier",
  "servir",
  "porter",
  "fermer",
  "stocker",
  "hygiène",
];

type Sector = (typeof sectorChoices)[number];
const findSector = (slug: string) => sectorChoices.find((sector) => sector.slug === slug);
const catalogue: readonly Product[] = products;

function productsFor(sector: Sector, need: string): string[] {
  const own: readonly string[] = sector.products;
  return catalogue
    .filter(
      (product) =>
        own.includes(product.slug) ||
        product.universe === sector.universe ||
        product.universe === "Mixte",
    )
    .filter((product) => product.uses.includes(need))
    .sort((a, b) => Number(own.includes(b.slug)) - Number(own.includes(a.slug)))
    .map((product) => product.slug);
}

/** Only the needs that lead to three real suggestions for this sector. */
export function needsFor(sectorSlug: string): string[] {
  const sector = findSector(sectorSlug);
  return sector ? needChoices.filter((need) => productsFor(sector, need).length >= 3) : [];
}

export function replyTo(action: BotAction): BotReply {
  switch (action.type) {
    case "find":
      return {
        text: "Dans quel secteur travaillez-vous ?",
        options: sectorChoices.map((sector) => ({
          label: sector.label,
          action: { type: "sector", sector: sector.slug },
        })),
      };
    case "sector":
      return {
        text: "Et de quoi avez-vous besoin ?",
        options: needsFor(action.sector).map((need) => ({
          label: need.charAt(0).toLocaleUpperCase("fr") + need.slice(1),
          action: { type: "need", sector: action.sector, need },
        })),
      };
    case "need": {
      const sector = findSector(action.sector);
      return {
        text: "Voici trois produits à regarder. Ajoutez ceux qui vous intéressent, puis complétez votre demande.",
        products: sector ? productsFor(sector, action.need).slice(0, 3) : [],
        links: ["devis"],
        options: quickReplies,
      };
    }
    case "quote":
      return {
        text: "Remplissez le formulaire de devis. Votre message s’ouvre ensuite dans WhatsApp : vous le vérifiez et vous l’envoyez vous-même.",
        links: ["devis"],
        options: quickReplies,
      };
    case "address":
      return { text: `Nous sommes au ${site.address}.`, links: ["map"], options: quickReplies };
    case "contact":
      return {
        text: `Par téléphone au ${site.phoneDisplay}, ou sur WhatsApp au ${site.whatsappDisplay}.`,
        links: ["phone", "whatsapp"],
        options: quickReplies,
      };
  }
}

const productWords: { words: string[]; slugs: string[] }[] = [
  {
    words: ["sac", "sachet", "poche", "pochette"],
    slugs: ["sachet-kraft-poignees-plates", "sachet-kraft-fond-plat"],
  },
  { words: ["poignee"], slugs: ["sachet-kraft-poignees-plates"] },
  {
    words: ["kraft"],
    slugs: [
      "sachet-kraft-poignees-plates",
      "sachet-kraft-fond-plat",
      "papier-kraft-emballage",
      "ruban-papier-kraft",
    ],
  },
  {
    words: ["papier", "feuille"],
    slugs: ["papier-kraft-emballage", "papier-cuisson-rouleau", "feuilles-aluminium"],
  },
  {
    words: ["carton", "caisse", "colis"],
    slugs: ["carton-expedition", "plaque-carton-ondule", "carton-ondule-rouleau"],
  },
  { words: ["ondule"], slugs: ["carton-ondule-rouleau", "plaque-carton-ondule"] },
  { words: ["plaque", "intercalaire"], slugs: ["plaque-carton-ondule"] },
  { words: ["boite"], slugs: ["boite-patissiere", "boite-gateau-fenetre", "carton-expedition"] },
  {
    words: ["gateau", "patisserie", "patissier", "patissiere"],
    slugs: ["boite-gateau-fenetre", "boite-patissiere", "barquette-carton-patissiere"],
  },
  { words: ["fenetre"], slugs: ["boite-gateau-fenetre"] },
  { words: ["barquette"], slugs: ["barquette-carton-patissiere"] },
  {
    words: ["scotch", "adhesif", "ruban", "fermer"],
    slugs: ["ruban-adhesif-emballage", "ruban-papier-kraft", "devidoir-ruban"],
  },
  { words: ["devidoir", "derouleur"], slugs: ["devidoir-ruban"] },
  {
    words: ["film", "plastique"],
    slugs: ["film-etirable-manuel", "film-a-bulles", "housse-protection"],
  },
  { words: ["etirable", "palette"], slugs: ["film-etirable-manuel"] },
  { words: ["bulle"], slugs: ["film-a-bulles"] },
  { words: ["housse"], slugs: ["housse-protection"] },
  { words: ["gobelet", "verre", "tasse"], slugs: ["gobelets-jetables"] },
  { words: ["assiette"], slugs: ["assiettes-jetables"] },
  { words: ["couvert", "fourchette", "couteau", "cuillere"], slugs: ["couverts-jetables"] },
  { words: ["vaisselle"], slugs: ["assiettes-jetables", "gobelets-jetables", "couverts-jetables"] },
  { words: ["alu", "aluminium"], slugs: ["papier-aluminium-rouleau", "feuilles-aluminium"] },
  { words: ["cuisson", "sulfurise"], slugs: ["papier-cuisson-rouleau"] },
  { words: ["gant"], slugs: ["gants-usage-unique"] },
  { words: ["charlotte"], slugs: ["charlotte-jetable"] },
  { words: ["blouse"], slugs: ["blouse-jetable"] },
  { words: ["hygiene"], slugs: ["gants-usage-unique", "charlotte-jetable", "blouse-jetable"] },
];

const singular = (word: string) => word.replace(/[sx]$/, "");

/** Products whose words appear in the question, best match first. */
export function matchProducts(question: string): string[] {
  const words = new Set(normalizeText(question).split(" ").map(singular));
  const scores = new Map<string, number>();
  for (const entry of productWords) {
    if (!entry.words.some((word) => words.has(word))) continue;
    for (const slug of entry.slugs) scores.set(slug, (scores.get(slug) ?? 0) + 1);
  }
  // A word of the product's own name decides between equal matches.
  for (const [slug, score] of scores) {
    const name = normalizeText(findProduct(slug)?.name ?? "")
      .split(" ")
      .map(singular);
    scores.set(slug, score + name.filter((word) => word.length > 2 && words.has(word)).length / 2);
  }
  return [...scores]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([slug]) => slug);
}

export function answerQuestion(question: string): BotReply {
  const text = normalizeText(question);
  const has = (pattern: RegExp) => pattern.test(text);
  const found = matchProducts(question);

  if (has(/\b(prix|tarifs?|cout|coute|coutent|combien|cher)\b/)) {
    return {
      text: "Les prix sont communiqués sur devis.",
      ...(found.length > 0 && { products: found }),
      links: ["devis"],
      options: quickReplies,
    };
  }
  const toConfirm = has(/\b(horaires?|heures?|ouverts?|ouverture)\b/)
    ? "Les horaires"
    : has(/\b(livr\w*|delais?)\b/)
      ? "La livraison et les délais"
      : has(/\b(stocks?|disponibles?|disponibilites?)\b/)
        ? "La disponibilité des produits"
        : null;
  if (toConfirm) {
    const verb = toConfirm.startsWith("La disponibilité") ? "est" : "sont";
    return {
      text: `${toConfirm} ${verb} à confirmer avec l’équipe, au ${site.phoneDisplay} ou sur WhatsApp au ${site.whatsappDisplay}.`,
      links: ["phone", "whatsapp"],
      options: quickReplies,
    };
  }
  if (
    has(
      /\b(adresse|situes?|localisation|maps|plan|quartier)\b|\bou (etes|est|se trouve|vous trouv)/,
    )
  ) {
    return replyTo({ type: "address" });
  }
  if (has(/\b(contact\w*|telephone|tel|appeler|joindre|whatsapp|numero|e ?mail)\b/)) {
    return replyTo({ type: "contact" });
  }
  if (found.length > 0) {
    return {
      text:
        found.length === 1
          ? "Ce produit peut correspondre :"
          : "Ces produits peuvent correspondre :",
      products: found,
      links: ["devis"],
      options: quickReplies,
    };
  }
  if (has(/\bdevis\b/)) return replyTo({ type: "quote" });
  if (has(/\b(emballages?|produits?|catalogue)\b/)) return replyTo({ type: "find" });
  if (has(/^(bonjour|salut|bonsoir|salam|hello)\b/)) {
    return { text: "Bonjour ! Que cherchez-vous ?", options: quickReplies };
  }
  return {
    text: "Je n’ai pas la réponse à cette question. Vous pouvez choisir un sujet ci-dessous ou contacter l’équipe.",
    links: ["phone", "whatsapp"],
    options: quickReplies,
  };
}
