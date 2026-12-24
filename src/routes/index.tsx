import { createFileRoute, Link } from "@tanstack/react-router";

import { ArticleWall, Needs, Process, SectorWords } from "@/components/sections";
import { Closing } from "@/components/site-shell";
import { HomeStage } from "@/components/stage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DEBWEN TECHNOLOGIE — Emballages alimentaires et industriels à Casablanca" },
      {
        name: "description",
        content:
          "Découvrez DEBWEN TECHNOLOGIE, distributeur d’emballages alimentaires et industriels à Casablanca. Choisissez vos produits et préparez votre demande de devis.",
      },
      { property: "og:title", content: "DEBWEN TECHNOLOGIE — Emballages alimentaires et industriels à Casablanca" },
      {
        property: "og:description",
        content:
          "Emballages alimentaires et industriels à Casablanca. Explorez les produits et préparez votre demande.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <HomeStage />
      <section className="statement">
        <h2>
          Un sac qui tient, une boîte à la bonne hauteur, un carton qui arrive entier.
        </h2>
        <div>
          <p>
            Nous partons de ce que vous emballez, de la façon dont vous le présentez et du trajet
            qu’il doit faire. Restaurant, commerce, laboratoire ou atelier, vous trouvez au même
            endroit les emballages et les consommables de votre quotidien.
          </p>
          <Link className="button button-olive" to="/produits">
            Voir les 24 produits
          </Link>
        </div>
      </section>
      <Needs />
      <SectorWords />
      <Process />
      <section className="articles" aria-labelledby="articles-heading">
        <div className="section-head">
          <h2 id="articles-heading">Conseils d’emballage</h2>
          <Link className="text-link" to="/conseils">
            Tous les conseils
          </Link>
        </div>
        <ArticleWall />
      </section>
      <Closing title="Dites-nous ce que vous emballez." action="Demander un devis" />
    </>
  );
}
