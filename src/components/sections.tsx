import { useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";

import { articles, familyInfo, faq, materials, needs, steps, type Article } from "@/data/content";
import {
  articleScenes,
  familyScenes,
  forest,
  introScene,
  kraft,
  lime,
  sectorWords,
  silver,
} from "@/data/stages";
import { findPhoto } from "@/lib/photos";
import { productFamilies, products, sectorChoices, type Product } from "@/lib/products";
import { Photo, toneStyle } from "./photo";
import { ProductTile } from "./site-shell";

const catalogue: readonly Product[] = products;

/** Giant verbs. The open one shows its products. */
export function Needs() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="needs" aria-labelledby="needs-heading">
      <h2 id="needs-heading">Que voulez-vous faire ?</h2>
      {needs.map((need, index) => {
        const isOpen = open === index;
        return (
          <div className={`need${isOpen ? " is-open" : ""}`} key={need.verb}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`need-${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span className="need-verb">{need.verb}</span>
                <span className="need-text">{need.text}</span>
              </button>
            </h3>
            <div className="need-panel" id={`need-${index}`} inert={!isOpen}>
              <div>
                <div className="tiles tiles-4">
                  {catalogue
                    .filter((product) => product.uses.includes(need.use))
                    .slice(0, 4)
                    .map((product) => (
                      <ProductTile key={product.slug} slug={product.slug} />
                    ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

/** Text whose letters are windows onto a photo. */
export function PhotoWord({ word, em, photo }: { word: string; em: number; photo: string }) {
  const url = findPhoto(photo);
  return (
    <span
      className="photo-word"
      style={{ "--em": em, "--photo": url ? `url("${url}")` : "none" } as CSSProperties}
    >
      {word}
    </span>
  );
}

export function SectorWords() {
  return (
    <section className="sector-words" aria-labelledby="sectors-heading">
      <h2 id="sectors-heading">Quel est votre métier ?</h2>
      {sectorChoices.map((sector) => {
        const entry = sectorWords[sector.slug];
        return (
          <Link key={sector.slug} to="/secteurs" search={{ metier: sector.slug }}>
            <PhotoWord
              word={entry?.word ?? sector.label}
              em={entry?.em ?? 4}
              photo={`secteur-${sector.slug}`}
            />
            <span className="sector-words-text">{sector.intro}</span>
          </Link>
        );
      })}
    </section>
  );
}

const stepTones = [lime, kraft, silver, forest];

export function Process() {
  return (
    <section className="process" aria-labelledby="process-heading">
      <h2 id="process-heading">De votre besoin au devis</h2>
      <ol>
        {steps.map((step, index) => (
          <li key={step.title} style={toneStyle(stepTones[index] ?? lime)}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <span aria-hidden="true">{index + 1}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

const materialScenes = [0, 1, 4, 5, 5, 3];
const materialCuts = [
  "cut-kraft",
  "cut-boites",
  "produit-plaque-carton-ondule",
  "cut-film-etirable",
  "cut-film-bulles",
  "cut-alu",
];

export function MaterialGuide() {
  const [active, setActive] = useState(2);
  const material = materials[active] ?? materials[0];
  const scene = familyScenes[materialScenes[active] ?? 0] ?? introScene;

  return (
    <section className="materials" style={toneStyle(scene)} aria-labelledby="materials-heading">
      <div className="materials-side">
        <h2 id="materials-heading">Quel matériau pour quel usage ?</h2>
        <div role="group" aria-label="Matériaux">
          {materials.map((entry, index) => (
            <button
              key={entry.name}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              {entry.name}
            </button>
          ))}
        </div>
      </div>
      <div className="materials-cut" key={material.name}>
        <Photo name={materialCuts[active] ?? ""} alt={material.name} />
      </div>
      <dl aria-live="polite">
        <div>
          <dt>Pour</dt>
          <dd>{material.use}</dd>
        </div>
        <div>
          <dt>Son atout</dt>
          <dd>{material.good}</dd>
        </div>
        <div>
          <dt>À surveiller</dt>
          <dd>{material.watch}</dd>
        </div>
        <Link
          className="text-link"
          to="/produits"
          search={{ family: productFamilies[material.family] }}
        >
          Voir les produits
        </Link>
      </dl>
    </section>
  );
}

export function Faq({ title = "Questions fréquentes", only }: { title?: string; only?: number[] }) {
  const items = only ? faq.filter((_, index) => only.includes(index)) : faq;
  return (
    <section className="faq" aria-labelledby="faq-heading">
      <h2 id="faq-heading">{title}</h2>
      <div>
        {items.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function FamilyWall() {
  return (
    <ul className="family-wall">
      {productFamilies.map((name, index) => {
        const scene = familyScenes[index] ?? introScene;
        return (
          <li key={name} style={toneStyle(scene)}>
            <Link to="/produits" search={{ family: name }}>
              <strong>{scene.title}</strong>
              <span>{familyInfo[index]?.intro}</span>
              <Photo name={scene.cut} alt="" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function ArticleWall({ except }: { except?: string }) {
  return (
    <div className="article-wall">
      {articles
        .filter((article) => article.slug !== except)
        .map((article) => (
          <ArticleBlock key={article.slug} article={article} />
        ))}
    </div>
  );
}

function ArticleBlock({ article }: { article: Article }) {
  const scene = articleScenes[article.slug] ?? introScene;
  return (
    <Link
      className="article-block"
      style={toneStyle(scene)}
      to="/conseils/$slug"
      params={{ slug: article.slug }}
    >
      <h3>{article.title}</h3>
      <p>{article.intro}</p>
      <Photo name={scene.cut} alt="" />
    </Link>
  );
}
