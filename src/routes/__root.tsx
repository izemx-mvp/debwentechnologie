import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { ProductRequestProvider, SiteShell } from "@/components/site-shell";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <section className="not-found section-wrap">
      <span className="eyebrow">FACE 404 · PATRON INCOMPLET</span>
      <div className="not-found-box" aria-hidden="true"><span /><span /><span /></div>
      <h1>Cette boîte est vide.</h1>
      <p>Cette face n’existe pas encore. Reprenons le fil du carton.</p>
      <Link className="button button-olive" to="/">Retour à l’accueil <span aria-hidden="true">↗</span></Link>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <section className="not-found section-wrap">
      <span className="eyebrow">LE CARTON A BESOIN D’UN NOUVEAU PLI</span>
      <h1>Cette face ne s’ouvre pas.</h1>
      <p>Essayez de la replier ou revenez à l’accueil.</p>
      <div className="error-actions">
        <button className="button button-olive" type="button" onClick={() => { router.invalidate(); reset(); }}>Réessayer</button>
        <Link className="button button-paper" to="/">Accueil</Link>
      </div>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "DEBWEN TECHNOLOGIE — Emballages à Casablanca" },
      { name: "description", content: "Distributeur d’emballages alimentaires et industriels à Casablanca. Explorez les produits, services et préparez une demande de devis." },
      { name: "author", content: "DEBWEN TECHNOLOGIE" },
      { property: "og:title", content: "DEBWEN TECHNOLOGIE — Emballages à Casablanca" },
      { property: "og:description", content: "Distributeur d’emballages alimentaires et industriels à Casablanca." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,800&family=Instrument+Sans:wght@400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <ProductRequestProvider>
        <SiteShell><Outlet /></SiteShell>
      </ProductRequestProvider>
    </QueryClientProvider>
  );
}
