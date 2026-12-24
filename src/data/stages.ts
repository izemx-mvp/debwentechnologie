/** Colour, giant word and cut-out of each screen. `em` is the width of the word in ems: it sizes it. */
export type Tone = {
  bg: string;
  word: string;
  ink: string;
  /** Word colour at small sizes, when `word` is too pale to read. */
  label?: string;
  /** Pale background behind a single product. */
  tint?: string;
};
export type Scene = Tone & { title: string; em: number; cut: string };

export const lime: Tone = { bg: "#b1c95d", word: "#2a341a", ink: "#1b1d17" };
export const forest: Tone = { bg: "#2a341a", word: "#b1c95d", ink: "#ffffff", tint: "#dbe4bf" };
export const silver: Tone = { bg: "#c5cdd1", word: "#ffffff", ink: "#1b1d17", label: "#2f3b42" };
export const kraft: Tone = { bg: "#dcb98d", word: "#5b3d1e", ink: "#1b1d17" };

const blue: Tone = { bg: "#a9c1cf", word: "#ffffff", ink: "#1b1d17", label: "#1d4157" };

/** In the order of productFamilies. */
export const familyScenes: Scene[] = [
  { ...forest, title: "Kraft", em: 1.61, cut: "cut-kraft" },
  { bg: "#f1b9a3", word: "#8c2f1c", ink: "#1b1d17", title: "Boîtes", em: 2.0, cut: "cut-boites" },
  { bg: "#7f9e2b", word: "#e9f3bf", ink: "#141708", label: "#141708", title: "Vaisselle", em: 2.76, cut: "cut-vaisselle" },
  { ...silver, title: "Aluminium", em: 3.5, cut: "cut-alu" },
  { bg: "#f0dcbf", word: "#8a5a28", ink: "#1b1d17", title: "Cartons", em: 2.5, cut: "cut-cartons" },
  { ...blue, title: "Films", em: 1.66, cut: "cut-films" },
  { bg: "#f0c24f", word: "#6b4310", ink: "#1b1d17", title: "Rubans", em: 2.37, cut: "cut-adh" },
  { bg: "#cfe3f4", word: "#2c67a8", ink: "#1b1d17", title: "Hygiène", em: 2.65, cut: "cut-hyg" },
];

export const introScene: Scene = { ...lime, title: "Emballer", em: 2.84, cut: "cut-aliments" };

export const sectorWords: Record<string, { word: string; em: number }> = {
  industriels: { word: "Industrie", em: 2.88 },
  agroalimentaire: { word: "Agroalimentaire", em: 5.19 },
  commerce: { word: "Commerce", em: 3.56 },
  restauration: { word: "Restauration", em: 4.08 },
  boulangerie: { word: "Boulangerie", em: 3.89 },
};

export const articleScenes: Record<string, Scene> = {
  "choisir-un-carton-d-expedition": { ...kraft, title: "Carton", em: 2.18, cut: "cut-cartons" },
  "emballages-vente-a-emporter": { ...lime, title: "À emporter", em: 3.61, cut: "cut-aliments" },
  "film-etirable-ou-film-a-bulles": {
    ...blue, title: "Films", em: 1.66, cut: "cut-films",
  },
  "boites-patissieres": {
    bg: "#f1b9a3", word: "#8c2f1c", ink: "#1b1d17", title: "Gâteaux", em: 2.64, cut: "cut-boites",
  },
};
