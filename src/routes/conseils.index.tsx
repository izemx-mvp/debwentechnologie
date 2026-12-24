import { createFileRoute } from "@tanstack/react-router";

import { ArticleWall, Faq, MaterialGuide } from "@/components/sections";
import { Closing } from "@/components/site-shell";
import { Stage } from "@/components/stage";
import { familyScenes } from "@/data/stages";

const title = "Conseils d’emballage — DEBWEN TECHNOLOGIE";
const description =
  "Guides pratiques pour choisir vos emballages : cartons d’expédition, vente à emporter, films, boîtes pâtissières et matériaux.";

export const Route = createFileRoute("/conseils/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  }),
  component: AdvicePage,
});

function AdvicePage() {
  return (
    <>
      <Stage
        scene={{ ...familyScenes[6]!, title: "Conseils", em: 2.69, cut: "cut-adh" }}
        className="stage-short"
      >
        <h1>Bien choisir, tester, utiliser.</h1>
        <p>Des repères simples pour vos emballages du quotidien.</p>
      </Stage>
      <ArticleWall />
      <MaterialGuide />
      <Faq />
      <Closing title="Une question sur un emballage précis ?" action="Décrire mon besoin" />
    </>
  );
}
