import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";

import { ArticleWall, PhotoWord } from "@/components/sections";
import { Closing, ProductTile, useProductRequest } from "@/components/site-shell";
import { sectorInfo } from "@/data/content";
import { sectorWords } from "@/data/stages";
import { sectorChoices } from "@/lib/products";

export const Route = createFileRoute("/secteurs")({
  validateSearch: z.object({ metier: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Secteurs servis — DEBWEN TECHNOLOGIE" },
      {
        name: "description",
        content:
          "Emballages pour industriels, agroalimentaire, commerces, restauration, boulangerie et pâtisserie à Casablanca.",
      },
      { property: "og:title", content: "Secteurs servis — DEBWEN TECHNOLOGIE" },
      {
        property: "og:description",
        content:
          "Choisissez votre activité pour découvrir des familles de produits adaptées à votre recherche.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SectorsPage,
});

function SectorsPage() {
  const { metier } = Route.useSearch();
  const active = sectorChoices.find((sector) => sector.slug === metier) ?? sectorChoices[0];
  const word = sectorWords[active.slug] ?? { word: active.label, em: 4 };
  const { addProducts } = useProductRequest();
  const navigate = useNavigate();

  const requestQuote = () => {
    addProducts(active.products);
    void navigate({ to: "/devis" });
  };

  return (
    <>
      <section className="trade">
        <nav aria-label="Choisir votre métier">
          {sectorChoices.map((sector) => (
            <Link
              key={sector.slug}
              to="/secteurs"
              search={{ metier: sector.slug }}
              replace
              resetScroll={false}
              aria-current={sector.slug === active.slug ? "true" : undefined}
            >
              {sector.label}
            </Link>
          ))}
        </nav>
        <h1 key={active.slug}>
          <span className="sr-only">{active.label}</span>
          <span aria-hidden="true">
            <PhotoWord word={word.word} em={word.em} photo={`secteur-${active.slug}`} />
          </span>
        </h1>
        <div className="trade-needs">
          <p>{active.intro}</p>
          {(sectorInfo[active.slug] ?? []).map((need) => (
            <div key={need.title}>
              <h2>{need.title}</h2>
              <p>{need.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="siblings" aria-label={`Produits pour ${active.label}`}>
        <div className="section-head">
          <h2>Les produits pour commencer</h2>
          <button className="button button-olive" type="button" onClick={requestQuote}>
            Demander un devis pour ces produits
          </button>
        </div>
        <div className="tiles tiles-4">
          {active.products.map((slug) => (
            <ProductTile key={slug} slug={slug} />
          ))}
        </div>
      </section>

      <section className="articles">
        <h2>Pour aller plus loin</h2>
        <ArticleWall />
      </section>
      <Closing title="Votre métier n’est pas dans la liste ?" action="Décrire mon projet" />
    </>
  );
}
