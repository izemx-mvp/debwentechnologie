import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductStrip } from "@/components/site-shell";
import { products } from "@/lib/products";

const services = [
  {
    title: "Emballages alimentaires",
    intro: "Des familles d’emballages pour les métiers qui préparent, présentent et vendent des produits alimentaires.",
    points: ["Sachets et papiers kraft", "Boîtes pâtissières et barquettes", "Vaisselle, aluminium et papier cuisson"],
    slugs: ["sachet-kraft-poignees-plates", "boite-patissiere", "papier-aluminium-rouleau"],
  },
  {
    title: "Emballages industriels",
    intro: "Des cartons, films et rubans pour organiser le conditionnement et la préparation des envois.",
    points: ["Cartons et carton ondulé", "Films étirables et à bulles", "Adhésifs et rubans"],
    slugs: ["carton-expedition", "film-etirable-manuel", "ruban-adhesif-emballage"],
  },
  {
    title: "Conseil et choix de l’emballage",
    intro: "Un échange pour clarifier l’usage, l’activité et les contraintes de présentation ou de transport.",
    points: ["Préciser le besoin", "Explorer les familles disponibles", "Préparer une demande de devis"],
    slugs: ["papier-kraft-emballage", "carton-ondule-rouleau", "film-a-bulles"],
  },
  {
    title: "Consommables et hygiène",
    intro: "Des consommables pour les besoins d’emballage et d’hygiène des équipes professionnelles.",
    points: ["Vêtements d’hygiène", "Gants à usage unique", "Rubans et consommables de fermeture"],
    slugs: ["charlotte-jetable", "blouse-jetable", "gants-usage-unique"],
  },
] as const;

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services d’emballage — DEBWEN TECHNOLOGIE" },
      { name: "description", content: "Emballages alimentaires, solutions industrielles, conseil de choix et consommables d’hygiène à Casablanca." },
      { property: "og:title", content: "Services d’emballage — DEBWEN TECHNOLOGIE" },
      { property: "og:description", content: "Explorez les services et familles d’emballages distribués par DEBWEN TECHNOLOGIE." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <header className="section-wrap page-intro">
        <span className="eyebrow">FACE 03 · SERVICES</span>
        <h1 className="display-title">Les solutions<br />prennent forme.</h1>
        <p className="page-intro-copy">Quatre plis pour passer du besoin d’emballage aux familles de produits à explorer.</p>
      </header>
      <section className="section-wrap cut-section" aria-label="Nos services">
        <div className="service-stack">
          {services.map((service, index) => {
            const related = service.slugs.filter((slug) => products.some((product) => product.slug === slug));
            return (
              <details className="service-box" key={service.title}>
                <summary><span className="service-number">0{index + 1} · PLI</span><strong>{service.title}</strong><span className="service-plus" aria-hidden="true">+</span></summary>
                <div className="service-detail">
                  <p>{service.intro}</p>
                  <ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  <div className="service-products"><span className="eyebrow">FAMILLES À DÉCOUVRIR</span><ProductStrip slugs={related} /></div>
                </div>
              </details>
            );
          })}
        </div>
      </section>
      <section className="section-wrap cut-section">
        <div className="section-heading"><h2>Besoin d’un<br />repère précis ?</h2><Link className="button button-olive" to="/devis">Demander un devis <span aria-hidden="true">↗</span></Link></div>
      </section>
    </>
  );
}
