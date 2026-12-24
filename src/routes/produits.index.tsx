import { useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { Photo, toneStyle } from "@/components/photo";
import { Faq } from "@/components/sections";
import { Closing, ProductTile } from "@/components/site-shell";
import { Stage } from "@/components/stage";
import { familyInfo } from "@/data/content";
import { familyScenes, lime, type Scene } from "@/data/stages";
import { productFamilies, products } from "@/lib/products";
import { normalizeText } from "@/lib/text";

const productSearchSchema = z.object({
  universe: z.string().optional(),
  family: z.string().optional(),
  q: z.string().optional(),
});

export const Route = createFileRoute("/produits/")({
  validateSearch: productSearchSchema,
  head: () => ({
    meta: [
      { title: "Catalogue des produits — DEBWEN TECHNOLOGIE" },
      {
        name: "description",
        content:
          "Explorez 24 emballages alimentaires et industriels : sachets kraft, boîtes, cartons, films, rubans et consommables.",
      },
      { property: "og:title", content: "Catalogue des produits — DEBWEN TECHNOLOGIE" },
      {
        property: "og:description",
        content:
          "Les familles d’emballages distribuées par DEBWEN TECHNOLOGIE à Casablanca.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CatalogPage,
});

const allScene: Scene = { ...lime, title: "Produits", em: 2.71, cut: "cut-aliments" };
const universeOptions = ["Tous", "Alimentaire", "Industriel"] as const;

function CatalogPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeUniverse = universeOptions.find((entry) => entry === search.universe) ?? "Tous";
  const activeFamily = productFamilies.find((entry) => entry === search.family) ?? "";
  const query = search.q ?? "";
  const visibleProducts = useMemo(() => {
    const wanted = normalizeText(query);
    return products.filter(
      (product) =>
        (activeUniverse === "Tous" ||
          product.universe === activeUniverse ||
          product.universe === "Mixte") &&
        (!activeFamily || product.family === activeFamily) &&
        normalizeText(`${product.name} ${product.family} ${product.summary}`).includes(wanted),
    );
  }, [activeFamily, activeUniverse, query]);

  const familyDetail = activeFamily ? familyInfo[productFamilies.indexOf(activeFamily)] : undefined;
  const scene = (activeFamily && familyScenes[productFamilies.indexOf(activeFamily)]) || allScene;

  const updateSearch = (key: "universe" | "family" | "q", value: string) => {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, [key]: value || undefined }),
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <>
      <Stage scene={scene} className="stage-short">
        <h1>{activeFamily || "Tous nos emballages"}</h1>
        {familyDetail ? (
          <ul className="stage-list">
            {familyDetail.choose.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>
            Pour présenter, servir, protéger et expédier. Ajoutez ce qui vous intéresse, puis
            demandez un seul devis.
          </p>
        )}
      </Stage>
      <ul className="family-rail">
        {productFamilies.map((name, index) => {
          const entry = familyScenes[index] ?? allScene;
          return (
            <li key={name} style={toneStyle(entry)}>
              <button
                type="button"
                aria-pressed={activeFamily === name}
                onClick={() => updateSearch("family", activeFamily === name ? "" : name)}
              >
                <Photo name={entry.cut} alt="" eager />
                <span>{entry.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <section className="catalog" aria-label="Catalogue des produits">
        <div className="filter-row">
          <div className="filter-universe" role="group" aria-label="Univers">
            {universeOptions.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={activeUniverse === option}
                onClick={() => updateSearch("universe", option === "Tous" ? "" : option)}
              >
                {option}
              </button>
            ))}
          </div>
          <select
            aria-label="Famille de produits"
            value={activeFamily}
            onChange={(event) => updateSearch("family", event.currentTarget.value)}
          >
            <option value="">Toutes les familles</option>
            {productFamilies.map((family) => (
              <option key={family}>{family}</option>
            ))}
          </select>
          <input
            type="search"
            aria-label="Rechercher un produit"
            value={query}
            placeholder="Rechercher"
            onChange={(event) => updateSearch("q", event.currentTarget.value)}
          />
        </div>
        <p className="catalog-count" role="status">
          {visibleProducts.length === 0
            ? "Aucun produit ne correspond. Essayez un autre mot ou une autre famille."
            : `${visibleProducts.length} ${visibleProducts.length === 1 ? "produit" : "produits"}`}
        </p>
        {activeFamily || query ? (
          <div className="tiles">
            {visibleProducts.map((product) => (
              <ProductTile key={product.slug} slug={product.slug} eager />
            ))}
          </div>
        ) : (
          productFamilies.map((name, index) => {
            const familyProducts = visibleProducts.filter((product) => product.family === name);
            const entry = familyScenes[index] ?? allScene;
            if (familyProducts.length === 0) return null;
            return (
              <section className="family-row" key={name} aria-labelledby={`family-${index}`}>
                <div className="family-cell" style={toneStyle(entry)}>
                  <h2 id={`family-${index}`}>{entry.title}</h2>
                  <p>{familyInfo[index]?.intro}</p>
                  <button
                    className="text-link"
                    type="button"
                    onClick={() => updateSearch("family", name)}
                  >
                    {name}
                  </button>
                </div>
                {familyProducts.map((product) => (
                  <ProductTile key={product.slug} slug={product.slug} eager={index < 2} />
                ))}
              </section>
            );
          })
        )}
      </section>
      <Faq title="Avant de demander un devis" only={[0, 2, 3, 4]} />
      <Closing title="Vous ne trouvez pas le bon format ?" action="Décrire mon besoin" />
    </>
  );
}
