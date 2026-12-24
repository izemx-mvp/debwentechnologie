import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import logoAsset from "@/assets/debwen-technologie-logo.jpg.asset.json";
import { ProductArt } from "@/components/product-art";
import { ProductStrip } from "@/components/site-shell";
import { getSuggestions } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tout commence à plat — DEBWEN TECHNOLOGIE" },
      { name: "description", content: "Découvrez DEBWEN TECHNOLOGIE, distributeur d’emballages alimentaires et industriels à Casablanca. Choisissez vos produits et préparez votre demande de devis." },
      { property: "og:title", content: "Tout commence à plat — DEBWEN TECHNOLOGIE" },
      { property: "og:description", content: "Emballages alimentaires et industriels à Casablanca. Explorez les produits et préparez votre demande." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const zoneRef = useRef<HTMLElement>(null);
  const [foldProgress, setFoldProgress] = useState(0);
  const [torn, setTorn] = useState(false);
  const [universe, setUniverse] = useState<"Alimentaire" | "Industriel">("Alimentaire");
  const [need, setNeed] = useState("présenter");

  useEffect(() => {
    const updateFold = () => {
      const zone = zoneRef.current;
      if (!zone) return;
      const available = Math.max(zone.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(1, Math.max(0, -zone.getBoundingClientRect().top / available));
      setFoldProgress(progress);
    };
    updateFold();
    window.addEventListener("scroll", updateFold, { passive: true });
    window.addEventListener("resize", updateFold);
    return () => {
      window.removeEventListener("scroll", updateFold);
      window.removeEventListener("resize", updateFold);
    };
  }, []);

  const matches = getSuggestions(universe, need);
  const foldStyle = { "--fold-progress": foldProgress } as CSSProperties;

  return (
    <>
      <section className="home-fold-zone" ref={zoneRef} aria-label="Une boîte se plie au fil du défilement">
        <div className="home-fold-stage" style={foldStyle}>
          <span className="home-label">DEBWEN TECHNOLOGIE · CASABLANCA</span>
          <span className="home-index">01 / 06 · FACE EXTÉRIEURE</span>
          <div className="carton-illustration" aria-label="Patron de carton qui se replie en boîte">
            <div className="carton-net" aria-hidden="true">
              <div className="net-face net-lid"><span className="net-face-number">FACE 01</span><span className="net-face-text">Conseil &amp; choix</span></div>
              <div className="net-face net-left"><span className="net-face-number">FACE 02</span><span className="net-face-text">Alimentaire</span></div>
              <div className="net-face net-center">
                <span className="net-face-number">D.W.T · PATRON Nº 01</span>
                <div className="net-center-copy"><h1 className="home-title"><span>Tout</span><span>commence</span><span>à plat.</span></h1></div>
                <span className="net-cut-mark">COUPE — PLIURE</span>
              </div>
              <div className="net-face net-right"><span className="net-face-number">FACE 03</span><span className="net-face-text">Industriel</span></div>
              <div className="net-face net-base"><span className="net-face-number">FACE 04</span><span className="net-face-text">On emballe la suite.</span></div>
              <div className="net-face net-flap"><span className="net-face-number">FACE 05</span><span className="net-face-text">Fabriqué à plat</span></div>
            </div>
            <div className="closed-box" aria-hidden="true">
              <div className="cube-face cube-front"><img src={logoAsset.url} alt="" /></div>
              <div className="cube-face cube-back" />
              <div className="cube-face cube-right" />
              <div className="cube-face cube-left" />
              <div className="cube-face cube-top" />
              <div className="cube-face cube-bottom" />
            </div>
          </div>
          <p className="home-lead">Des emballages alimentaires et industriels, distribués à Casablanca pour celles et ceux qui fabriquent, vendent et servent.</p>
          <div className="home-actions">
            <Link className="button button-olive" to="/devis">Demander un devis <span aria-hidden="true">↗</span></Link>
            <Link className="button button-paper" to="/produits">Ouvrir le catalogue <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="home-fold-hint"><span aria-hidden="true">↓</span> FAITES DÉFILER POUR PLIER</div>
        </div>
      </section>

      <section className="section-wrap cut-section" aria-labelledby="tear-heading">
        <span className="glue-tab" aria-hidden="true" />
        <div className="tear-section">
          <p className="tear-label" id="tear-heading">Votre quotidien a sa face.</p>
          <button className="tear-button" type="button" aria-pressed={torn} onClick={() => setTorn((value) => !value)}>
            <span aria-hidden="true">✂</span> {torn ? "Replier la bande" : "Déchirer la bande"}
          </button>
          <span className="tear-label">À vous de choisir le pli.</span>
          {torn && (
            <div className="tear-results">
              <div><h3>Alimentaire</h3><p>Du sac kraft à la boîte pâtissière, des emballages pensés pour le comptoir, la cuisine et la vente à emporter.</p></div>
              <div><h3>Industriel</h3><p>Cartons, films et rubans pour préparer, protéger et regrouper les produits.</p></div>
            </div>
          )}
        </div>
      </section>

      <section className="section-wrap cut-section" aria-labelledby="match-heading">
        <span className="eyebrow-line">02 · LE BON FORMAT</span>
        <div className="section-heading" style={{ marginTop: 16 }}>
          <h2 id="match-heading">On part de<br />votre besoin.</h2>
          <p>Un premier repère pour parcourir les familles de produits. Ouvrez le catalogue pour explorer les 24 références.</p>
        </div>
        <div className="match-builder">
          <div className="match-field">
            <p className="match-prompt">Je travaille dans…</p>
            <div className="option-row" aria-label="Choisir un univers">
              {(["Alimentaire", "Industriel"] as const).map((value) => (
                <button key={value} className="option-button" type="button" aria-pressed={universe === value} onClick={() => setUniverse(value)}>{value}</button>
              ))}
            </div>
          </div>
          <div className="match-field">
            <p className="match-prompt">…et je dois…</p>
            <div className="option-row" aria-label="Choisir un besoin">
              {["présenter", "protéger", "expédier", "servir"].map((value) => (
                <button key={value} className="option-button" type="button" aria-pressed={need === value} onClick={() => setNeed(value)}>{value}</button>
              ))}
            </div>
          </div>
          <div className="match-results">
            <p>Je travaille dans <strong>{universe === "Alimentaire" ? "l’alimentaire" : "l’industrie"}</strong> et je dois <strong>{need}</strong>.</p>
            <ProductStrip slugs={matches.map((product) => product.slug)} />
            <Link className="text-link" to="/produits">Voir toute la découpe des produits <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section-wrap cut-section" aria-labelledby="home-contact-heading">
        <span className="eyebrow-line">03 · LE PROCHAIN PLI</span>
        <div className="section-heading" style={{ marginTop: 16 }}>
          <h2 id="home-contact-heading">Votre projet<br />a besoin d’un devis.</h2>
          <Link className="button button-lime" to="/devis">Préparer ma demande <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
