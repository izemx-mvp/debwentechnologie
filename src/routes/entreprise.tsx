import { createFileRoute } from "@tanstack/react-router";

import { site } from "@/lib/site";

export const Route = createFileRoute("/entreprise")({
  head: () => ({
    meta: [
      { title: "L’entreprise — DEBWEN TECHNOLOGIE" },
      { name: "description", content: "Découvrez DEBWEN TECHNOLOGIE, distributeur d’emballages alimentaires et industriels à Casablanca." },
      { property: "og:title", content: "L’entreprise — DEBWEN TECHNOLOGIE" },
      { property: "og:description", content: "Un distributeur d’emballages alimentaires et industriels à Casablanca." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CompanyPage,
});

function CompanyPage() {
  return (
    <>
      <header className="section-wrap page-intro">
        <span className="eyebrow">FACE 02 · L’ENTREPRISE</span>
        <h1 className="display-title">Un bon pli<br />change tout.</h1>
        <p className="page-intro-copy">DEBWEN TECHNOLOGIE distribue des emballages alimentaires et industriels aux professionnels de Casablanca et de ses environs.</p>
      </header>
      <section className="section-wrap cut-section" aria-label="Les trois couches de l’entreprise">
        <span className="eyebrow-line">LE CARTON, COUCHE APRÈS COUCHE</span>
        <div className="layer-stack" style={{ marginTop: 28 }}>
          <article className="layer"><span className="layer-number">COUCHE 01 · QUI NOUS SOMMES</span><h2>Un distributeur,<br />à votre écoute.</h2><p>Debwen Technologie SARL accompagne les professionnels dans le choix d’emballages alimentaires et industriels.</p><span className="corrugation" aria-hidden="true" /></article>
          <article className="layer"><span className="layer-number">COUCHE 02 · NOTRE FAÇON DE FAIRE</span><h2>Du besoin<br />au bon pli.</h2><p>Nous échangeons sur votre usage, puis orientons votre recherche vers les familles de produits adaptées à votre activité.</p><span className="corrugation" aria-hidden="true" /></article>
          <article className="layer"><span className="layer-number">COUCHE 03 · QUI NOUS SERVONS</span><h2>Des métiers<br />qui emballent.</h2><p>Fabricants, métiers alimentaires, commerces, restaurants et boulangeries trouvent ici un point de départ pour leur demande.</p><span className="corrugation" aria-hidden="true" /></article>
        </div>
      </section>
      <section className="section-wrap cut-section" aria-labelledby="address-heading">
        <span className="eyebrow-line">L’ÉTIQUETTE D’EXPÉDITION</span>
        <address className="address-label">
          <span className="eyebrow">DEBWEN TECHNOLOGIE SARL</span>
          <h2 id="address-heading">Casablanca<br />Aïn Sebaâ.</h2>
          <p>{site.address}</p>
          <p>{site.registration}<br />{site.ice}</p>
          <a className="button button-olive" href={site.mapsUrl} target="_blank" rel="noreferrer">Ouvrir dans Google Maps <span aria-hidden="true">↗</span></a>
        </address>
      </section>
    </>
  );
}
