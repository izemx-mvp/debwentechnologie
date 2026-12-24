import { createFileRoute, Link } from "@tanstack/react-router";

import { FamilyWall, Process } from "@/components/sections";
import { Closing } from "@/components/site-shell";
import { Stage } from "@/components/stage";
import { lime } from "@/data/stages";
import { sectorChoices } from "@/lib/products";
import { site } from "@/lib/site";

export const Route = createFileRoute("/entreprise")({
  head: () => ({
    meta: [
      { title: "L’entreprise — DEBWEN TECHNOLOGIE" },
      {
        name: "description",
        content:
          "Découvrez DEBWEN TECHNOLOGIE, distributeur d’emballages alimentaires et industriels à Casablanca.",
      },
      { property: "og:title", content: "L’entreprise — DEBWEN TECHNOLOGIE" },
      {
        property: "og:description",
        content: "Un distributeur d’emballages alimentaires et industriels à Casablanca.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CompanyPage,
});

function CompanyPage() {
  return (
    <>
      <Stage scene={{ ...lime, title: "Debwen", em: 2.71, cut: "cut-industrie" }}>
        <h1>Un distributeur d’emballages à votre écoute.</h1>
        <p>
          Nous fournissons les professionnels au Maroc en emballages alimentaires et industriels,
          depuis Aïn Sebaâ à Casablanca.
        </p>
      </Stage>

      <section className="statement">
        <h2>Deux univers, un seul fournisseur.</h2>
        <div>
          <p>
            Une boulangerie a besoin de boîtes, mais aussi de cartons pour ses livraisons. Un atelier
            commande du film étirable, et des gants pour ses équipes. Les besoins se croisent : nous
            réunissons l’alimentaire et l’industriel dans une même demande.
          </p>
          <p>
            Tout part de votre usage : ce que vous emballez, comment vous le présentez et comment il
            voyage. Si un emballage ne convient pas, mieux vaut le savoir avant la commande.
          </p>
        </div>
      </section>

      <section aria-label="Ce que nous distribuons">
        <FamilyWall />
      </section>

      <section className="trades" aria-labelledby="trades-heading">
        <h2 id="trades-heading">Pour qui nous travaillons</h2>
        <ul>
          {sectorChoices.map((sector) => (
            <li key={sector.slug}>
              <Link to="/secteurs" search={{ metier: sector.slug }}>
                <strong>{sector.label}</strong>
                <span>{sector.intro}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Process />

      <section className="find" aria-labelledby="find-heading">
        <h2 id="find-heading">Nous trouver</h2>
        <address>
          <a href={site.mapsUrl} target="_blank" rel="noreferrer">
            {site.address}
          </a>
          <a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a>
          <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noreferrer">
            WhatsApp {site.whatsappDisplay}
          </a>
          <span>
            {site.legalName}, {site.registration}, {site.ice}
          </span>
        </address>
      </section>

      <Closing title="Quelle est votre activité ?" action="Demander un devis" />
    </>
  );
}
