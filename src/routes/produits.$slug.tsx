import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { ProductArt } from "@/components/product-art";
import { AddProductButton } from "@/components/site-shell";
import { findProduct } from "@/lib/products";

export const Route = createFileRoute("/produits/$slug")({
  beforeLoad: ({ params }) => {
    if (!findProduct(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const product = findProduct(params.slug);
    const title = product ? `${product.name} — DEBWEN TECHNOLOGIE` : "Produit — DEBWEN TECHNOLOGIE";
    const description = product?.summary ?? "Découvrez les emballages distribués par DEBWEN TECHNOLOGIE.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { slug } = Route.useParams();
  const product = findProduct(slug);
  if (!product) return null;

  return (
    <>
      <header className="section-wrap page-intro">
        <span className="eyebrow">FACE 04 · DÉCOUPE PRODUIT</span>
        <h1 className="display-title">{product.name}</h1>
        <p className="page-intro-copy">{product.family} · Univers {product.universe === "Mixte" ? "alimentaire et industriel" : product.universe.toLocaleLowerCase("fr")}</p>
      </header>
      <section className="section-wrap cut-section">
        <div className="product-detail">
          <div className="product-detail-art"><ProductArt product={product} large /></div>
          <div className="product-detail-copy">
            <span className="eyebrow">DÉCOUPE {String(product.art + 1).padStart(2, "0")} · {product.family}</span>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <div className="product-detail-points">{product.points.map((point) => <span key={point}>{point}</span>)}</div>
            <div className="product-detail-actions"><AddProductButton slug={product.slug} /><Link className="button button-paper" to="/produits">Retour au catalogue</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
