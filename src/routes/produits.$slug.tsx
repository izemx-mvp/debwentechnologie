import { type CSSProperties } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { Photo, sceneOf, toneStyle } from "@/components/photo";
import { AddProductButton, Closing, ProductTile } from "@/components/site-shell";
import { familyInfo } from "@/data/content";
import { findProduct, productFamilies, products, sectorChoices } from "@/lib/products";

export const Route = createFileRoute("/produits/$slug")({
  beforeLoad: ({ params }) => {
    if (!findProduct(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const product = findProduct(params.slug);
    const title = product ? `${product.name} — DEBWEN TECHNOLOGIE` : "Produit — DEBWEN TECHNOLOGIE";
    const description =
      product?.summary ?? "Découvrez les emballages distribués par DEBWEN TECHNOLOGIE.";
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
  const siblings = products.filter(
    (entry) => entry.family === product.family && entry.slug !== product.slug,
  );

  const family = productFamilies.findIndex((name) => name === product.family);
  const info = familyInfo[family];
  const scene = sceneOf(product);
  const sectors = sectorChoices.filter((sector) =>
    (sector.products as readonly string[]).includes(product.slug),
  );
  // Other families that answer the same need, in the same universe.
  const partners = products
    .filter(
      (entry) =>
        entry.family !== product.family &&
        // Hygiene clothing protects people, not goods: keep it apart.
        (entry.family === productFamilies[7]) === (product.family === productFamilies[7]) &&
        (entry.universe === product.universe ||
          entry.universe === "Mixte" ||
          product.universe === "Mixte") &&
        (entry.uses as readonly string[]).some((use) => product.uses.includes(use)),
    )
    .filter(
      (entry, index, list) => list.findIndex((other) => other.family === entry.family) === index,
    )
    .slice(0, 4);

  return (
    <>
      <section
        className="product-detail"
        style={{ ...toneStyle(scene), "--em": scene.em } as CSSProperties}
        data-head={scene.bg}
        data-ink={scene.ink}
      >
        <div className="product-detail-photo">
          <span className="stage-word" aria-hidden="true">
            {scene.title}
          </span>
          <Photo name={`produit-${product.slug}`} alt={product.name} eager />
        </div>
        <div className="product-detail-copy">
          <nav className="crumbs" aria-label="Fil d’Ariane">
            <Link to="/produits">Produits</Link>
            <Link to="/produits" search={{ family: product.family }}>
              {product.family}
            </Link>
          </nav>
          <h1>{product.name}</h1>
          <p className="lead">{product.description}</p>
          <ul>
            {product.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className="actions">
            <AddProductButton slug={product.slug} />
            <Link className="button button-outline" to="/devis">
              Demander un devis
            </Link>
          </div>
        </div>
      </section>
      <section className="product-info">
        {info && (
          <div>
            <h2>Bien choisir</h2>
            <ul>
              {info.choose.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        {info && (
          <div>
            <h2>À préciser dans votre demande</h2>
            <ul>
              {info.ask.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <h2>{sectors.length > 0 ? "Pour ces métiers" : "Usages"}</h2>
          <ul>
            {sectors.length > 0
              ? sectors.map((sector) => (
                  <li key={sector.slug}>
                    <Link className="text-link" to="/secteurs" search={{ metier: sector.slug }}>
                      {sector.label}
                    </Link>
                  </li>
                ))
              : product.uses.map((use) => (
                  <li key={use}>{use.charAt(0).toLocaleUpperCase("fr") + use.slice(1)}</li>
                ))}
          </ul>
        </div>
      </section>
      <section className="siblings">
        <h2>À voir aussi</h2>
        <div className="tiles">
          {[...siblings, ...partners].slice(0, 4).map((entry) => (
            <ProductTile key={entry.slug} slug={entry.slug} />
          ))}
        </div>
      </section>
      <Closing
        title="Besoin d’un autre format ?"
        action="Décrire mon besoin"
        scene={{ cut: scene.cut }}
      />
    </>
  );
}
