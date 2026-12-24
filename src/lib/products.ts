export type ProductUniverse = "Alimentaire" | "Industriel" | "Mixte";

export type Product = {
  slug: string;
  name: string;
  family: string;
  universe: ProductUniverse;
  summary: string;
  description: string;
  uses: readonly string[];
  points: readonly [string, string, string];
};

export const productFamilies = [
  "Sachets et papiers kraft",
  "Boîtes pâtissières et barquettes",
  "Vaisselle et couverts jetables",
  "Aluminium et papier cuisson",
  "Cartons et carton ondulé",
  "Films étirables et à bulles",
  "Adhésifs et rubans",
  "Vêtements d’hygiène",
] as const;

export const products = [
  {
    slug: "sachet-kraft-poignees-plates",
    name: "Sac kraft à poignées plates",
    family: productFamilies[0],
    universe: "Alimentaire",
    summary: "Un sac papier pour emballer et emporter.",
    description:
      "Un sac en papier kraft destiné aux commerces et aux activités de vente à emporter.",
    uses: ["porter", "présenter"],
    points: ["Emballage papier", "Format sac", "Pour la vente à emporter"],
  },
  {
    slug: "sachet-kraft-fond-plat",
    name: "Sac kraft à fond plat",
    family: productFamilies[0],
    universe: "Alimentaire",
    summary: "Un emballage papier à poser sur le comptoir.",
    description: "Un sac kraft à fond plat pour présenter des articles et préparer les commandes.",
    uses: ["présenter", "porter"],
    points: ["Papier kraft", "Fond plat", "Pour les commerces"],
  },
  {
    slug: "papier-kraft-emballage",
    name: "Papier kraft d’emballage",
    family: productFamilies[0],
    universe: "Mixte",
    summary: "Une feuille kraft pour envelopper les produits.",
    description: "Du papier kraft en feuilles pour l’emballage et la préparation des produits.",
    uses: ["protéger", "présenter"],
    points: ["Papier en feuilles", "Emballage simple", "Usage commercial"],
  },
  {
    slug: "boite-patissiere",
    name: "Boîte pâtissière",
    family: productFamilies[1],
    universe: "Alimentaire",
    summary: "Une boîte carton pour pâtisseries et gâteaux.",
    description:
      "Une boîte pâtissière en carton pour préparer et transporter des créations de boulangerie-pâtisserie.",
    uses: ["présenter", "porter", "conserver"],
    points: ["Carton pliant", "Pour les pâtisseries", "Format boîte"],
  },
  {
    slug: "boite-gateau-fenetre",
    name: "Boîte à gâteau avec fenêtre",
    family: productFamilies[1],
    universe: "Alimentaire",
    summary: "Une boîte pâtissière qui laisse voir son contenu.",
    description:
      "Une boîte carton avec fenêtre pour mettre en valeur les préparations en vitrine ou à emporter.",
    uses: ["présenter", "porter"],
    points: ["Fenêtre de présentation", "Boîte à gâteau", "Pour les pâtisseries"],
  },
  {
    slug: "barquette-carton-patissiere",
    name: "Barquette pâtissière en carton",
    family: productFamilies[1],
    universe: "Alimentaire",
    summary: "Un contenant carton pour portions et préparations.",
    description:
      "Une barquette en carton pour le conditionnement et la présentation de préparations pâtissières.",
    uses: ["présenter", "servir", "porter"],
    points: ["Barquette carton", "Pour les portions", "Présentation simple"],
  },
  {
    slug: "assiettes-jetables",
    name: "Assiettes jetables",
    family: productFamilies[2],
    universe: "Alimentaire",
    summary: "Des assiettes pour le service et les réceptions.",
    description: "Des assiettes à usage unique pour le service, la restauration et les événements.",
    uses: ["servir", "présenter"],
    points: ["Vaisselle jetable", "Pour le service", "Usage événementiel"],
  },
  {
    slug: "gobelets-jetables",
    name: "Gobelets jetables",
    family: productFamilies[2],
    universe: "Alimentaire",
    summary: "Des gobelets pour boissons à emporter.",
    description:
      "Des gobelets jetables pour le service des boissons en restauration et en vente à emporter.",
    uses: ["servir", "porter"],
    points: ["Format gobelet", "Service de boissons", "Usage à emporter"],
  },
  {
    slug: "couverts-jetables",
    name: "Couverts jetables",
    family: productFamilies[2],
    universe: "Alimentaire",
    summary: "Des couverts pour compléter le service.",
    description:
      "Des couverts à usage unique pour les repas à emporter et les prestations de restauration.",
    uses: ["servir", "porter"],
    points: ["Couverts jetables", "Pour les repas", "À associer à la vaisselle"],
  },
  {
    slug: "papier-aluminium-rouleau",
    name: "Papier aluminium en rouleau",
    family: productFamilies[3],
    universe: "Alimentaire",
    summary: "Un rouleau aluminium pour la préparation en cuisine.",
    description:
      "Un rouleau de papier aluminium pour les usages de préparation et d’emballage en cuisine.",
    uses: ["protéger", "conserver", "cuire"],
    points: ["Papier aluminium", "Format rouleau", "Pour la cuisine"],
  },
  {
    slug: "feuilles-aluminium",
    name: "Feuilles d’aluminium",
    family: productFamilies[3],
    universe: "Alimentaire",
    summary: "Des feuilles aluminium prêtes à utiliser.",
    description:
      "Des feuilles d’aluminium pour les besoins de préparation et de conditionnement alimentaire.",
    uses: ["protéger", "conserver"],
    points: ["Format feuille", "Aluminium", "Préparation et emballage"],
  },
  {
    slug: "papier-cuisson-rouleau",
    name: "Papier cuisson en rouleau",
    family: productFamilies[3],
    universe: "Alimentaire",
    summary: "Un rouleau papier pour la préparation au four.",
    description:
      "Du papier cuisson en rouleau destiné aux besoins de préparation en boulangerie et en cuisine.",
    uses: ["cuire", "protéger"],
    points: ["Papier cuisson", "Format rouleau", "Pour la préparation"],
  },
  {
    slug: "carton-ondule-rouleau",
    name: "Carton ondulé en rouleau",
    family: productFamilies[4],
    universe: "Industriel",
    summary: "Un carton à dérouler pour envelopper les produits.",
    description:
      "Du carton ondulé en rouleau pour envelopper et séparer des articles pendant la préparation des envois.",
    uses: ["protéger", "expédier"],
    points: ["Carton ondulé", "Format déroulable", "Pour la préparation des envois"],
  },
  {
    slug: "carton-expedition",
    name: "Carton d’expédition",
    family: productFamilies[4],
    universe: "Mixte",
    summary: "Une boîte carton pour préparer les expéditions.",
    description:
      "Un carton à monter pour emballer des produits et préparer leur expédition ou leur stockage.",
    uses: ["expédier", "stocker", "porter"],
    points: ["Carton pliant", "Pour les expéditions", "Pour le stockage"],
  },
  {
    slug: "plaque-carton-ondule",
    name: "Plaque de carton ondulé",
    family: productFamilies[4],
    universe: "Industriel",
    summary: "Une plaque carton pour séparer et protéger.",
    description:
      "Une plaque de carton ondulé pour intercaler ou protéger les produits lors de leur conditionnement.",
    uses: ["protéger", "stocker"],
    points: ["Plaque carton", "Carton ondulé", "Pour l’intercalage"],
  },
  {
    slug: "film-etirable-manuel",
    name: "Film étirable manuel",
    family: productFamilies[5],
    universe: "Industriel",
    summary: "Un film à dérouler pour regrouper les colis.",
    description:
      "Un film étirable manuel pour regrouper des articles et préparer des palettes ou des colis.",
    uses: ["regrouper", "protéger", "expédier"],
    points: ["Film en rouleau", "Application manuelle", "Pour regrouper les colis"],
  },
  {
    slug: "film-a-bulles",
    name: "Film à bulles",
    family: productFamilies[5],
    universe: "Industriel",
    summary: "Un film de calage pour les articles à emballer.",
    description:
      "Un film à bulles pour envelopper et caler des articles pendant la préparation des colis.",
    uses: ["protéger", "expédier"],
    points: ["Film à bulles", "Pour le calage", "Pour la préparation des colis"],
  },
  {
    slug: "housse-protection",
    name: "Housse de protection",
    family: productFamilies[5],
    universe: "Industriel",
    summary: "Une housse pour couvrir des articles regroupés.",
    description:
      "Une housse d’emballage pour couvrir et regrouper des articles lors de leur préparation.",
    uses: ["protéger", "regrouper", "stocker"],
    points: ["Format housse", "Pour couvrir les articles", "Emballage industriel"],
  },
  {
    slug: "ruban-adhesif-emballage",
    name: "Ruban adhésif d’emballage",
    family: productFamilies[6],
    universe: "Mixte",
    summary: "Un ruban pour fermer les cartons.",
    description:
      "Un ruban adhésif pour fermer les emballages carton lors de la préparation des commandes.",
    uses: ["fermer", "expédier", "stocker"],
    points: ["Ruban adhésif", "Pour fermer les cartons", "Préparation des commandes"],
  },
  {
    slug: "ruban-papier-kraft",
    name: "Ruban papier kraft",
    family: productFamilies[6],
    universe: "Mixte",
    summary: "Un ruban papier pour la fermeture des colis.",
    description:
      "Un ruban papier kraft pour fermer et identifier visuellement des emballages carton.",
    uses: ["fermer", "présenter", "expédier"],
    points: ["Support papier kraft", "Pour la fermeture", "Pour les colis carton"],
  },
  {
    slug: "devidoir-ruban",
    name: "Dévidoir pour ruban",
    family: productFamilies[6],
    universe: "Mixte",
    summary: "Un outil pour dérouler et couper le ruban.",
    description:
      "Un dévidoir manuel pour faciliter la préparation des rubans et la fermeture des colis.",
    uses: ["fermer", "expédier", "stocker"],
    points: ["Dévidage manuel", "Pour les rubans", "Aide à la préparation des colis"],
  },
  {
    slug: "charlotte-jetable",
    name: "Charlotte jetable",
    family: productFamilies[7],
    universe: "Alimentaire",
    summary: "Une charlotte pour les espaces de préparation.",
    description:
      "Une charlotte à usage unique parmi les consommables d’hygiène proposés aux professionnels.",
    uses: ["hygiène", "protéger"],
    points: ["Vêtement d’hygiène", "Usage unique", "Pour les professionnels"],
  },
  {
    slug: "blouse-jetable",
    name: "Blouse jetable",
    family: productFamilies[7],
    universe: "Mixte",
    summary: "Une blouse à usage unique pour les équipes.",
    description:
      "Une blouse jetable proposée parmi les consommables destinés à l’hygiène des équipes.",
    uses: ["hygiène", "protéger"],
    points: ["Vêtement à usage unique", "Pour les équipes", "Consommable d’hygiène"],
  },
  {
    slug: "gants-usage-unique",
    name: "Gants à usage unique",
    family: productFamilies[7],
    universe: "Mixte",
    summary: "Des gants parmi les consommables d’hygiène.",
    description:
      "Des gants à usage unique proposés aux professionnels dans la famille des consommables d’hygiène.",
    uses: ["hygiène", "protéger", "préparer"],
    points: ["Gants jetables", "Consommable d’hygiène", "Pour les professionnels"],
  },
] as const satisfies readonly Product[];

export const sectorChoices = [
  {
    slug: "industriels",
    label: "Industriels",
    universe: "Industriel",
    intro: "Cartons, films et adhésifs pour préparer vos produits.",
    products: [
      "carton-expedition",
      "film-etirable-manuel",
      "plaque-carton-ondule",
      "ruban-adhesif-emballage",
    ],
  },
  {
    slug: "agroalimentaire",
    label: "Agroalimentaire",
    universe: "Alimentaire",
    intro: "Des consommables pour les étapes d’emballage et de préparation.",
    products: ["charlotte-jetable", "gants-usage-unique", "feuilles-aluminium", "blouse-jetable"],
  },
  {
    slug: "commerce",
    label: "Commerce et distribution",
    universe: "Alimentaire",
    intro: "Des formats pour présenter, emballer et remettre vos produits.",
    products: [
      "sachet-kraft-poignees-plates",
      "papier-kraft-emballage",
      "carton-expedition",
      "ruban-papier-kraft",
    ],
  },
  {
    slug: "restauration",
    label: "Restauration",
    universe: "Alimentaire",
    intro: "Des emballages pour organiser le service et la vente à emporter.",
    products: [
      "gobelets-jetables",
      "assiettes-jetables",
      "couverts-jetables",
      "papier-aluminium-rouleau",
    ],
  },
  {
    slug: "boulangerie",
    label: "Boulangerie et pâtisserie",
    universe: "Alimentaire",
    intro: "Des boîtes et papiers pour préparer et présenter vos créations.",
    products: [
      "boite-patissiere",
      "boite-gateau-fenetre",
      "sachet-kraft-fond-plat",
      "papier-cuisson-rouleau",
    ],
  },
] as const;

export function findProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
