import { createFileRoute, Link } from "@tanstack/react-router";

import { Faq, MaterialGuide, Process } from "@/components/sections";
import { Closing } from "@/components/site-shell";
import { Stage } from "@/components/stage";
import { familyScenes, forest, kraft, lime } from "@/data/stages";
import { productFamilies } from "@/lib/products";

// `families` are indexes in productFamilies.
const services = [
  {
    scene: { ...lime, title: "Alimentaire", em: 3.73, cut: "cut-aliments" },
    title: "Emballages alimentaires",
    intro:
      "Du comptoir à la vente à emporter, des contenants qui protègent le produit et le mettent en valeur.",
    families: [0, 1, 2, 3],
  },
  {
    scene: { ...kraft, title: "Industriel", em: 3.06, cut: "cut-industrie" },
    title: "Emballages industriels",
    intro: "Conditionner, stocker et préparer vos envois, de la pièce à la palette.",
    families: [4, 5, 6],
  },
  {
    scene: { ...forest, title: "Conseil", em: 2.37, cut: "cut-boites" },
    title: "Conseil et choix",
    intro:
      "Vous hésitez entre plusieurs formats ou matériaux ? Décrivez-nous l’usage : nous vous orientons vers les bonnes familles.",
    families: [],
  },
  {
    scene: { ...familyScenes[7]!, title: "Hygiène", em: 2.65, cut: "cut-hyg" },
    title: "Consommables et hygiène",
    intro: "Charlottes, blouses et gants à usage unique, au laboratoire comme à l’atelier.",
    families: [7],
  },
];

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services d’emballage — DEBWEN TECHNOLOGIE" },
      {
        name: "description",
        content:
          "Emballages alimentaires, solutions industrielles, conseil de choix et consommables d’hygiène à Casablanca.",
      },
      { property: "og:title", content: "Services d’emballage — DEBWEN TECHNOLOGIE" },
      {
        property: "og:description",
        content:
          "Explorez les services et familles d’emballages distribués par DEBWEN TECHNOLOGIE.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <h1 className="sr-only">Nos services d’emballage</h1>
      <div className="stage-stack">
        {services.map((service) => (
          <Stage key={service.title} scene={service.scene}>
            <h2>{service.title}</h2>
            <p>{service.intro}</p>
            {service.families.length > 0 ? (
              <ul className="stage-links">
                {service.families.map((family) => (
                  <li key={family}>
                    <Link to="/produits" search={{ family: productFamilies[family] }}>
                      {productFamilies[family]}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <Link className="button button-on" to="/devis">
                Décrire mon besoin
              </Link>
            )}
          </Stage>
        ))}
      </div>
      <MaterialGuide />
      <Process />
      <Faq />
      <Closing title="Vous savez déjà ce qu’il vous faut ?" action="Demander un devis" />
    </>
  );
}
