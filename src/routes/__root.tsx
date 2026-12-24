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
      <h1>Page introuvable</h1>
      <p>Cette page n’existe pas ou a changé d’adresse.</p>
      <Link className="button button-olive" to="/">
        Retour à l’accueil
      </Link>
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
      <h1>Cette page ne s’ouvre pas.</h1>
      <p>Réessayez, ou revenez à l’accueil.</p>
      <div className="error-actions">
        <button
          className="button button-olive"
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Réessayer
        </button>
        <Link className="button button-outline" to="/">
          Accueil
        </Link>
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
      {
        name: "description",
        content:
          "Distributeur d’emballages alimentaires et industriels à Casablanca. Explorez les produits, services et préparez une demande de devis.",
      },
      { name: "author", content: "DEBWEN TECHNOLOGIE" },
      { property: "og:title", content: "DEBWEN TECHNOLOGIE — Emballages à Casablanca" },
      {
        property: "og:description",
        content: "Distributeur d’emballages alimentaires et industriels à Casablanca.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&display=swap",
      },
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
      <head>
        <HeadContent />
      </head>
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
        <SiteShell>
          <Outlet />
        </SiteShell>
      </ProductRequestProvider>
    </QueryClientProvider>
  );
}
