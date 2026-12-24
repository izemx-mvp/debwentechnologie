import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductStrip } from "@/components/site-shell";
import { getSuggestions, sectorChoices } from "@/lib/products";

export const Route = createFileRoute("/secteurs")({
  head: () => ({
    meta: [
      { title: "Secteurs servis — DEBWEN TECHNOLOGIE" },
      { name: "description", content: "Emballages pour industriels, agroalimentaire, commerces, restauration, boulangerie et pâtisserie à Casablanca." },
      { property: "og:title", content: "Secteurs servis — DEBWEN TECHNOLOGIE" },
      { property: "og:description", content: "Choisissez votre activité pour découvrir des familles de produits adaptées à votre recherche." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SectorsPage,
});

function SectorsPage() {
  const [active, setActive] = useState<(typeof sectorChoices)[number]>(sectorChoices[0]!);
  const suggestions = getSuggestions(active.universe, active.need);

  return (
    <>
      <header className="section-wrap page-intro">
        <span className="eyebrow">FACE 05 · SECTEURS</span>
        <h1 className="display-title">Chaque métier<br />a son pli.</h1>
        <p className="page-intro-copy">Choisissez votre activité pour remplir la boîte avec des familles de produits à découvrir.</p>
      </header>
      <section className="section-wrap cut-section" aria-label="Emballages par secteur">
        <div className="sector-tabs" role="group" aria-label="Choisir votre secteur">
          {sectorChoices.map((sector) => <button className="sector-tab" key={sector.slug} type="button" aria-pressed={active.slug === sector.slug} onClick={() => setActive(sector)}>{sector.label}</button>)}
        </div>
        <div className="sector-box">
          <span className="sector-box-flap" aria-hidden="true" />
          <div className="sector-box-copy">
            <span className="eyebrow">LE CARTON SE REMPLIT · {active.slug.toUpperCase()}</span>
            <h2>{active.label}.</h2>
            <p>{active.intro}</p>
          </div>
          <div className="sector-box-products"><span className="eyebrow" style={{ padding: "14px 14px 0" }}>TROIS PISTES POUR COMMENCER</span><ProductStrip slugs={suggestions.map((product) => product.slug)} /></div>
        </div>
      </section>
      <section className="section-wrap cut-section"><div className="section-heading"><h2>Votre besoin<br />ne rentre pas dans une case ?</h2><Link className="button button-olive" to="/devis">Décrire mon projet <span aria-hidden="true">↗</span></Link></div></section>
    </>
  );
}
