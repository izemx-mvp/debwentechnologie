import { createFileRoute, notFound } from "@tanstack/react-router";

import { ArticleWall } from "@/components/sections";
import { Closing, ProductTile } from "@/components/site-shell";
import { Stage } from "@/components/stage";
import { articleScenes, introScene } from "@/data/stages";
import { findArticle } from "@/data/content";

const anchor = (index: number) => `partie-${index + 1}`;

export const Route = createFileRoute("/conseils/$slug")({
  beforeLoad: ({ params }) => {
    if (!findArticle(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const article = findArticle(params.slug);
    const title = `${article?.title ?? "Conseils"} — DEBWEN TECHNOLOGIE`;
    return {
      meta: [
        { title },
        { name: "description", content: article?.intro ?? "" },
        { property: "og:title", content: title },
        { property: "og:description", content: article?.intro ?? "" },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const article = findArticle(slug);
  if (!article) return null;

  return (
    <>
      <article className="article">
        <Stage scene={articleScenes[article.slug] ?? introScene} className="stage-short">
          <h1>{article.title}</h1>
          <p>{article.intro}</p>
        </Stage>
        <div className="article-body">
          <nav aria-label="Dans cet article">
            <strong>Dans cet article</strong>
            {article.sections.map((section, index) => (
              <a key={section.heading} href={`#${anchor(index)}`}>
                {section.heading}
              </a>
            ))}
          </nav>
          <div>
            {article.sections.map((section, index) => (
              <section key={section.heading} id={anchor(index)}>
                <h2>{section.heading}</h2>
                {section.text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>
      <section className="siblings">
        <h2>Les produits de cet article</h2>
        <div className="tiles tiles-4">
          {article.products.map((entry) => (
            <ProductTile key={entry} slug={entry} />
          ))}
        </div>
      </section>
      <section className="articles">
        <h2>À lire aussi</h2>
        <ArticleWall except={article.slug} />
      </section>
      <Closing title="Besoin d’un avis sur votre emballage ?" action="Décrire mon besoin" />
    </>
  );
}
