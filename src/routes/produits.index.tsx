import { useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";

import { ProductArt } from "@/components/product-art";
import { AddProductButton } from "@/components/site-shell";
import { productFamilies, products } from "@/lib/products";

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
      { name: "description", content: "Explorez 24 emballages alimentaires et industriels : sachets kraft, boîtes, cartons, films, rubans et consommables." },
      { property: "og:title", content: "Catalogue des produits — DEBWEN TECHNOLOGIE" },
      { property: "og:description", content: "Une feuille de découpe pour découvrir les familles d’emballages distribuées à Casablanca." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CatalogPage,
});

function CatalogPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const universeOptions = ["Tous", "Alimentaire", "Industriel"] as const;
  const activeUniverse = universeOptions.find((entry) => entry === search.universe) ?? "Tous";
  const activeFamily = productFamilies.find((entry) => entry === search.family) ?? "Toutes les familles";
  const query = search.q ?? "";
  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesUniverse = activeUniverse === "Tous" || product.universe === activeUniverse || product.universe === "Mixte";
    const matchesFamily = activeFamily === "Toutes les familles" || product.family === activeFamily;
    const matchesSearch = `${product.name} ${product.family} ${product.summary}`.toLocaleLowerCase("fr").includes(query.trim().toLocaleLowerCase("fr"));
    return matchesUniverse && matchesFamily && matchesSearch;
  }), [activeFamily, activeUniverse, query]);

  const updateSearch = (key: "universe" | "family" | "q", value: string) => {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, [key]: value || undefined }),
      replace: true,
    });
  };

  return (
    <>
      <header className="section-wrap page-intro">
        <span className="eyebrow">FACE 04 · PRODUITS</span>
        <h1 className="display-title">Une feuille.<br />24 découpes.</h1>
        <p className="page-intro-copy">Parcourez les patrons par univers et par famille. Sélectionnez un produit pour le détailler ou l’ajouter à votre demande.</p>
      </header>
      <section className="section-wrap cut-section" aria-label="Catalogue des produits">
        <div className="filter-board">
          <aside className="filter-rail" aria-label="Filtres du catalogue">
            <div className="filter-group">
              <h2>01 · UNIVERS</h2>
              <div className="filter-options">
                {universeOptions.map((option) => <button key={option} className="filter-button" type="button" aria-pressed={activeUniverse === option} onClick={() => updateSearch("universe", option === "Tous" ? "" : option)}>{option}</button>)}
              </div>
            </div>
            <div className="filter-group">
              <h2>02 · FAMILLE</h2>
              <div className="filter-options">
                <button className="filter-button" type="button" aria-pressed={activeFamily === "Toutes les familles"} onClick={() => updateSearch("family", "")}>Toutes les familles</button>
                {productFamilies.map((family) => <button key={family} className="filter-button" type="button" aria-pressed={activeFamily === family} onClick={() => updateSearch("family", family)}>{family}</button>)}
              </div>
            </div>
          </aside>
          <div className="catalog-content">
            <div className="catalog-count"><span>{String(visibleProducts.length).padStart(2, "0")} PRODUITS TROUVÉS</span><span>LES PLIS RESTENT À CHOISIR</span></div>
            <div className="filter-group" style={{ padding: "14px 16px", borderBottom: "2px dashed var(--ink)" }}>
              <label className="search-label" htmlFor="catalog-search">03 · RECHERCHER DANS LA FEUILLE</label>
              <input id="catalog-search" className="search-input" type="search" value={query} placeholder="Un produit, une famille…" onChange={(event) => updateSearch("q", event.currentTarget.value)} />
            </div>
            <div className="catalog-sheet">
              {visibleProducts.length === 0 ? <p className="catalog-empty">Aucune découpe ne correspond à cette recherche. Essayez un autre mot ou une autre famille.</p> : visibleProducts.map((product) => (
                <article className="product-cut" key={product.slug}>
                  <span className="product-cut-index">DÉCOUPE {String(products.indexOf(product) + 1).padStart(2, "0")}</span>
                  <Link className="product-cut-art" to="/produits/$slug" params={{ slug: product.slug }} aria-label={`Ouvrir ${product.name}`}><ProductArt product={product} /></Link>
                  <Link className="product-cut-name" to="/produits/$slug" params={{ slug: product.slug }}>{product.name}</Link>
                  <span className="product-cut-family">{product.family}</span>
                  <AddProductButton slug={product.slug} />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section-wrap cut-section"><div className="section-heading"><h2>Une découpe<br />à préciser ?</h2><Link className="button button-olive" to="/devis">Parler de mon besoin <span aria-hidden="true">↗</span></Link></div></section>
    </>
  );
}
