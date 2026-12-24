// Editorial content of the site. General packaging knowledge only: no figures, prices, delivery
// times or certifications, which the company gives on request.

/** In the order of productFamilies. */
export const familyInfo = [
  {
    intro:
      "Des sacs et des papiers pour emballer, envelopper et remettre les achats, au comptoir comme à emporter.",
    choose: [
      "Des poignées dès que le client transporte son achat.",
      "Un fond plat pour un sac qui tient debout pendant le remplissage.",
      "Des feuilles pour envelopper, intercaler ou caler.",
    ],
    ask: ["Le format ou le contenu à emballer", "Le poids à porter", "Avec ou sans poignées"],
  },
  {
    intro:
      "Des boîtes et des barquettes en carton pour présenter et transporter gâteaux, viennoiseries et portions.",
    choose: [
      "Une boîte assez haute pour ne pas toucher le décor.",
      "Une fenêtre quand le produit se vend à l’œil.",
      "Une barquette pour les portions servies ou vendues à l’unité.",
    ],
    ask: ["Les dimensions du produit, hauteur comprise", "Avec ou sans fenêtre", "Le nombre de pièces par boîte"],
  },
  {
    intro:
      "Assiettes, gobelets et couverts à usage unique pour la vente à emporter, les événements et les collectivités.",
    choose: [
      "Des gobelets adaptés à la boisson, chaude ou froide.",
      "Une assiette rigide pour les plats en sauce.",
      "Des couverts choisis selon le plat servi.",
    ],
    ask: ["Boissons chaudes ou froides", "La contenance des gobelets", "Le nombre de couverts par service"],
  },
  {
    intro:
      "Des rouleaux et des feuilles pour couvrir, emballer et cuire, en cuisine comme au laboratoire.",
    choose: [
      "Le rouleau pour couper à la longueur voulue.",
      "Les feuilles pour aller vite et garder un format constant.",
      "Le papier cuisson pour que rien n’attache à la plaque.",
    ],
    ask: ["La largeur du rouleau ou le format des feuilles", "L’usage : couvrir, emballer ou cuire", "Votre consommation habituelle"],
  },
  {
    intro:
      "Des caisses, des plaques et des rouleaux pour expédier, stocker, intercaler et caler vos produits.",
    choose: [
      "Une caisse à la taille du produit, avec juste la place du calage.",
      "Une cannelure plus épaisse pour les charges lourdes ou empilées.",
      "Le rouleau pour envelopper les formes irrégulières.",
    ],
    ask: ["Les dimensions intérieures", "Le poids du contenu", "Stockage, palette ou transport"],
  },
  {
    intro:
      "Des films pour regrouper, protéger et couvrir les produits, de la pièce fragile à la palette complète.",
    choose: [
      "Le film étirable pour maintenir une charge.",
      "Le film à bulles pour amortir les chocs.",
      "La housse pour protéger de la poussière et des projections.",
    ],
    ask: ["Ce que vous protégez et son format", "Pose à la main ou en machine", "Les dimensions de la palette ou de l’article"],
  },
  {
    intro:
      "Des rubans pour fermer, renforcer et préparer les colis, et le dévidoir pour les poser vite et droit.",
    choose: [
      "L’adhésif d’emballage pour la fermeture courante.",
      "Le ruban papier kraft pour un colis tout papier-carton.",
      "Le dévidoir dès que vous fermez plusieurs colis de suite.",
    ],
    ask: ["Le poids et la surface des cartons", "La largeur du ruban", "Le nombre de colis à fermer"],
  },
  {
    intro:
      "Charlottes, blouses et gants à usage unique pour les équipes qui préparent, conditionnent et nettoient.",
    choose: [
      "La charlotte pour couvrir les cheveux au poste de préparation.",
      "La blouse pour protéger les vêtements et les produits.",
      "Les gants à la bonne taille, pour garder la précision du geste.",
    ],
    ask: ["Les tailles nécessaires", "Le nombre de personnes à équiper", "Le poste concerné"],
  },
] as const;

export const needs = [
  { verb: "Présenter", use: "présenter", text: "Mettre le produit en valeur, en vitrine et au moment de la remise au client." },
  { verb: "Servir", use: "servir", text: "Dresser, portionner et servir, sur place ou à emporter." },
  { verb: "Protéger", use: "protéger", text: "Couvrir, isoler et amortir, de la cuisine à la palette." },
  { verb: "Expédier", use: "expédier", text: "Préparer des colis qui se ferment bien et arrivent entiers." },
] as const;

export const sectorInfo: Record<string, { title: string; text: string }[]> = {
  industriels: [
    { title: "Conditionner", text: "Des cartons à la taille du produit limitent le vide, le calage et les chocs." },
    { title: "Palettiser", text: "Le film étirable maintient la charge, les plaques de carton répartissent le poids entre les couches." },
    { title: "Fermer", text: "Un ruban adapté au poids du colis et un dévidoir gardent un rythme régulier au poste." },
  ],
  agroalimentaire: [
    { title: "Équiper les équipes", text: "Charlottes, blouses et gants à usage unique se changent à chaque poste ou à chaque prise de service." },
    { title: "Préparer", text: "Feuilles d’aluminium et papier cuisson gardent un format constant d’une préparation à l’autre." },
    { title: "Conditionner", text: "Signalez toujours si l’emballage touche directement l’aliment : ce point oriente le choix du matériau." },
  ],
  commerce: [
    { title: "Remettre l’achat", text: "Un sac à poignées confortable accompagne votre client jusque chez lui." },
    { title: "Envelopper", text: "Le papier kraft emballe, intercale et cale, avec un rendu sobre." },
    { title: "Expédier", text: "Le même comptoir prépare aussi des colis : caisse, calage et ruban suffisent pour commencer." },
  ],
  restauration: [
    { title: "Servir vite", text: "Gobelets, assiettes et couverts empilables restent à portée de main pendant le service." },
    { title: "Garder au chaud", text: "Le papier aluminium couvre les plats et emballe les sandwichs chauds." },
    { title: "Emporter", text: "Un sac à fond plat garde les contenants à l’horizontale pendant le trajet." },
  ],
  boulangerie: [
    { title: "Mettre en valeur", text: "Une boîte avec fenêtre montre le gâteau sans l’exposer." },
    { title: "Transporter", text: "Une boîte rigide, à la bonne hauteur, protège le décor jusqu’à la table." },
    { title: "Cuire et emballer", text: "Papier cuisson au laboratoire, sachets kraft au comptoir." },
  ],
};

export const materials = [
  { name: "Papier kraft", use: "Sacs, sachets, emballage de comptoir, calage léger.", good: "Il résiste bien à la déchirure pour son poids, et s’imprime ou s’étiquette facilement.", watch: "Sans traitement particulier, il craint l’humidité et le gras.", family: 0 },
  { name: "Carton plat", use: "Boîtes pâtissières, barquettes, étuis.", good: "Léger et net, il se stocke à plat et se monte au moment de servir.", watch: "Il présente bien, mais ne remplace pas une caisse d’expédition.", family: 1 },
  { name: "Carton ondulé", use: "Expédition, stockage, intercalaires, calage.", good: "Sa cannelure absorbe les chocs et lui permet de s’empiler.", watch: "Il perd de sa résistance lorsqu’il prend l’humidité.", family: 4 },
  { name: "Film étirable", use: "Regroupement de colis, maintien des palettes.", good: "Il se resserre autour de la charge et la garde solidaire.", watch: "Il maintient, mais n’amortit pas les chocs.", family: 5 },
  { name: "Film à bulles", use: "Protection des pièces fragiles, calage.", good: "Il épouse les formes et amortit les chocs.", watch: "Il prend de la place : prévoyez son stockage.", family: 5 },
  { name: "Aluminium", use: "Couvrir les plats, emballer les produits chauds.", good: "Il fait barrière à la lumière et à l’humidité, et ralentit le refroidissement.", watch: "À éviter au contact prolongé d’aliments très acides ou très salés.", family: 3 },
] as const;

export const steps = [
  { title: "Choisissez", text: "Parcourez le catalogue par famille, par usage ou par métier, et ajoutez les produits à votre demande." },
  { title: "Précisez", text: "Indiquez les formats, les quantités souhaitées et votre ville. Une description suffit si vous hésitez." },
  { title: "Envoyez", text: "Votre message s’ouvre dans WhatsApp, déjà rédigé. Vous le relisez, puis vous l’envoyez." },
  { title: "Échangeons", text: "Nous revenons vers vous pour affiner le besoin et établir le devis." },
] as const;

export const faq = [
  { q: "Pourquoi n’y a-t-il pas de prix sur le site ?", a: "Le prix dépend du format, de la matière et de la quantité. Il est donc communiqué sur devis, à partir de votre demande." },
  { q: "Puis-je demander plusieurs familles de produits à la fois ?", a: "Oui. Ajoutez tous les produits qui vous intéressent, alimentaires et industriels : ils sont réunis dans une seule demande." },
  { q: "Je ne connais pas le format exact. Que faire ?", a: "Décrivez ce que vous emballez, ses dimensions approximatives et son poids. Une photo envoyée sur WhatsApp aide souvent plus qu’une référence." },
  { q: "Le produit que je cherche n’est pas dans le catalogue.", a: "Le site présente nos principales familles. Décrivez votre besoin dans la demande de devis et nous vous dirons ce que nous pouvons proposer." },
  { q: "L’emballage sera en contact direct avec un aliment. Dois-je le préciser ?", a: "Oui, toujours. Indiquez l’aliment, s’il est chaud, gras ou humide, et la durée du contact : ces points orientent le choix du matériau." },
  { q: "Quels sont vos délais et vos modalités de livraison ?", a: "Ils dépendent des produits, des quantités et de votre ville. L’équipe vous les confirme au moment du devis." },
] as const;

export const quoteTips = [
  { title: "Le produit à emballer", text: "Ce que c’est, ses dimensions et son poids." },
  { title: "L’usage", text: "Vitrine, vente à emporter, stockage ou expédition." },
  { title: "La quantité", text: "Même approximative, ou votre consommation habituelle." },
  { title: "Le contact alimentaire", text: "Si l’emballage touche l’aliment, et s’il est chaud, gras ou humide." },
] as const;

export type Article = {
  slug: string;
  title: string;
  intro: string;
  topic: string;
  sections: { heading: string; text: string[]; list?: string[] }[];
  products: string[];
};

export const articles: Article[] = [
  {
    slug: "choisir-un-carton-d-expedition",
    title: "Bien choisir un carton d’expédition",
    intro: "Trop grand, il se déforme. Trop juste, il transmet les chocs. Comment trouver la bonne caisse.",
    topic: "Expédition",
    sections: [
      { heading: "Partir du produit, pas du carton", text: ["Mesurez la longueur, la largeur et la hauteur de ce que vous expédiez, puis ajoutez la place du calage sur chaque côté. Ce sont les dimensions intérieures de la caisse qui comptent : l’épaisseur du carton réduit l’espace utile.", "Une caisse trop grande demande plus de calage et s’écrase plus facilement quand on empile d’autres colis dessus."] },
      { heading: "Adapter la résistance au poids", text: ["Le carton ondulé est fait d’une vague de papier prise entre deux feuilles. Une seule vague, on parle de simple cannelure, convient à la plupart des produits légers. Pour des charges lourdes, fragiles ou empilées, une double cannelure tient mieux dans le temps."] },
      { heading: "Caler, puis fermer", text: ["Le produit ne doit pas bouger quand vous secouez doucement le colis. Remplissez les vides avec du papier kraft ou du film à bulles, sans forcer sur les parois."], list: ["Fermez le dessus et le dessous avec un ruban adapté au poids.", "Faites déborder le ruban de quelques centimètres sur les côtés.", "Placez les objets les plus lourds au fond."] },
      { heading: "Penser au stockage", text: ["Les cartons vides se gardent à plat, au sec et à l’abri du sol. Un carton qui a pris l’humidité perd une partie de sa résistance, même une fois sec."] },
    ],
    products: ["carton-expedition", "film-a-bulles", "papier-kraft-emballage", "ruban-adhesif-emballage"],
  },
  {
    slug: "emballages-vente-a-emporter",
    title: "Vente à emporter : composer ses emballages",
    intro: "Contenants, couverts, sac : les bons réflexes pour que la commande arrive comme elle est partie.",
    topic: "Restauration",
    sections: [
      { heading: "Commencer par le plat", text: ["Un plat en sauce, une friture et une salade n’ont pas les mêmes besoins. Listez vos plats les plus vendus et cherchez d’abord un contenant pour chacun, plutôt qu’un format unique pour toute la carte."], list: ["Plat en sauce : un contenant rigide, bien fermé.", "Friture : un emballage qui laisse sortir la vapeur, pour garder le croustillant.", "Boisson chaude : un gobelet prévu pour la chaleur."] },
      { heading: "Limiter le nombre de formats", text: ["Trois ou quatre contenants bien choisis couvrent souvent l’essentiel d’une carte. Le stock est plus simple à suivre, et l’équipe trouve plus vite le bon emballage pendant le service."] },
      { heading: "Soigner le sac", text: ["Un sac à fond plat garde les contenants à l’horizontale. Posez les plus lourds au fond, séparez le chaud du froid et ajoutez les couverts en dernier."] },
      { heading: "Tester avant de commander", text: ["Remplissez l’emballage, fermez-le, attendez le temps d’un trajet, puis ouvrez-le. C’est la meilleure façon de repérer une fuite, une buée ou un couvercle qui ne tient pas."] },
    ],
    products: ["sachet-kraft-fond-plat", "gobelets-jetables", "couverts-jetables", "papier-aluminium-rouleau"],
  },
  {
    slug: "film-etirable-ou-film-a-bulles",
    title: "Film étirable ou film à bulles ?",
    intro: "Les deux protègent, mais pas de la même chose. Ce que fait chacun, et quand les combiner.",
    topic: "Protection",
    sections: [
      { heading: "Le film étirable maintient", text: ["Il s’étire à la pose, puis se resserre autour de la charge. Il garde des colis ensemble, stabilise une palette et protège de la poussière. En revanche, il est trop fin pour amortir un choc."] },
      { heading: "Le film à bulles amortit", text: ["L’air enfermé dans les bulles absorbe une partie des chocs. Il convient au verre, à la céramique, aux pièces peintes et à tout ce qui se raye. Placez les bulles côté produit et prévoyez plusieurs tours sur les angles."] },
      { heading: "Les utiliser ensemble", text: ["Pour un lot fragile, enveloppez chaque pièce dans du film à bulles, rangez-les dans un carton, puis filmez les cartons sur la palette."] },
      { heading: "Réussir une palette filmée", text: ["Commencez par la base, en prenant aussi la palette, puis montez en croisant les tours."], list: ["Alignez les cartons avec le bord, sans dépasser.", "Faites plusieurs tours en bas, là où la charge glisse.", "Terminez par le haut et rabattez le film."] },
    ],
    products: ["film-etirable-manuel", "film-a-bulles", "plaque-carton-ondule", "housse-protection"],
  },
  {
    slug: "boites-patissieres",
    title: "Boîtes pâtissières : protéger le décor",
    intro: "Hauteur, fenêtre, fond : trois détails qui changent l’arrivée du gâteau à table.",
    topic: "Boulangerie et pâtisserie",
    sections: [
      { heading: "La hauteur avant tout", text: ["Mesurez le gâteau avec son décor le plus haut et gardez une marge au-dessus. Une boîte trop basse abîme la finition, une boîte beaucoup trop grande laisse le gâteau glisser."] },
      { heading: "Avec ou sans fenêtre", text: ["La fenêtre montre le produit sans ouvrir la boîte. Elle convient bien à la vitrine et aux assortiments. Une boîte pleine reste plus discrète, et se prête mieux à une étiquette ou à un tampon."] },
      { heading: "Stabiliser le fond", text: ["Un support rigide sous le gâteau facilite la mise en boîte et la découpe. Pour les petites pièces, alignez-les sans les serrer, ou glissez une feuille de papier cuisson entre deux couches."] },
      { heading: "S’organiser au comptoir", text: ["Les boîtes se stockent à plat. Montez-en quelques-unes avant les heures de pointe, et gardez à portée de main les deux ou trois formats les plus demandés."] },
    ],
    products: ["boite-patissiere", "boite-gateau-fenetre", "barquette-carton-patissiere", "papier-cuisson-rouleau"],
  },
];

export const findArticle = (slug: string) => articles.find((article) => article.slug === slug);
