import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

import logoAsset from "@/assets/debwen-technologie-logo.jpg.asset.json";
import { pageLinks, site } from "@/lib/site";
import { findProduct, products } from "@/lib/products";
import { ProductArt } from "./product-art";

type ProductRequestValue = {
  selectedSlugs: string[];
  addProduct: (slug: string) => void;
  removeProduct: (slug: string) => void;
  clearProducts: () => void;
};

const ProductRequestContext = createContext<ProductRequestValue | null>(null);

export function ProductRequestProvider({ children }: { children: ReactNode }) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  const addProduct = (slug: string) => {
    setSelectedSlugs((current) => current.includes(slug) ? current : [...current, slug]);
  };
  const removeProduct = (slug: string) => {
    setSelectedSlugs((current) => current.filter((entry) => entry !== slug));
  };
  const clearProducts = () => setSelectedSlugs([]);

  return (
    <ProductRequestContext.Provider value={{ selectedSlugs, addProduct, removeProduct, clearProducts }}>
      {children}
    </ProductRequestContext.Provider>
  );
}

export function useProductRequest() {
  const context = useContext(ProductRequestContext);
  if (!context) throw new Error("ProductRequestProvider is required");
  return context;
}

export function AddProductButton({ slug }: { slug: string }) {
  const { selectedSlugs, addProduct, removeProduct } = useProductRequest();
  const selected = selectedSlugs.includes(slug);
  const product = findProduct(slug);
  if (!product) return null;

  return (
    <button
      className={`button button-olive${selected ? " is-selected" : ""}`}
      type="button"
      aria-pressed={selected}
      onClick={() => selected ? removeProduct(slug) : addProduct(slug)}
    >
      {selected ? "Retirer de ma demande" : "Ajouter à ma demande"}
    </button>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { selectedSlugs } = useProductRequest();

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) toggleRef.current?.focus();
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <header className="site-header">
        <Link className="brand-label" to="/" aria-label="D.W.T — Accueil">
          <img src={logoAsset.url} alt="D.W.T — Emballage alimentaire et industriel" width="64" height="64" />
        </Link>
        <div className="header-right">
          <a className="header-phone" href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a>
          <Link className="button button-olive header-quote" to="/devis">Devis <span aria-hidden="true">↗</span></Link>
          <button
            ref={toggleRef}
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="carton-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-toggle-icon" aria-hidden="true"><i /><i /><i /></span>
            <span>{menuOpen ? "Fermer" : "Menu"}</span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="menu-scrim" onMouseDown={(event) => event.target === event.currentTarget && setMenuOpen(false)}>
          <nav id="carton-menu" className="carton-menu" role="dialog" aria-modal="true" aria-label="Menu principal" ref={menuRef}>
            <div className="menu-kicker"><span>LE PLAN DE DÉCOUPE</span><span>6 FACES · 6 REPÈRES</span></div>
            <div className="menu-net">
              {pageLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`menu-face menu-face-${item.number}${pathname === item.to ? " is-current" : ""}`}
                  aria-current={pathname === item.to ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="menu-face-number">{item.number}</span>
                  <span className="menu-face-label">{item.label}</span>
                  <span className="menu-face-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
            <div className="menu-contact"><span>CASABLANCA · AÏN SEBAÂ</span><a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a></div>
          </nav>
        </div>
      )}

      <main id="contenu" className="page-turn" key={pathname}>{children}</main>
      <SiteFooter />
      {selectedSlugs.length > 0 && <QuoteBox />}
    </>
  );
}

function QuoteBox() {
  const { selectedSlugs, clearProducts } = useProductRequest();
  const label = `${selectedSlugs.length} ${selectedSlugs.length === 1 ? "produit" : "produits"}`;
  return (
    <aside className="quote-box" aria-label="Produits ajoutés à votre demande">
      <span className="quote-box-fold" aria-hidden="true" />
      <span className="quote-box-count">{label}</span>
      <Link to="/devis" className="button button-paper">Compléter ma demande <span aria-hidden="true">↗</span></Link>
      <button className="quote-box-clear" type="button" onClick={clearProducts} aria-label="Vider ma demande">×</button>
    </aside>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-mark"><span>D.W.T</span><small>ÇA COMMENCE À PLAT.</small></div>
        <div className="footer-address"><span className="eyebrow">NOUS TROUVER</span><a href={site.mapsUrl} target="_blank" rel="noreferrer">{site.address} <span aria-hidden="true">↗</span></a></div>
        <div className="footer-phone"><span className="eyebrow">NOUS APPELER</span><a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a><a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noreferrer">WhatsApp {site.whatsappDisplay}</a></div>
        <Link className="footer-quote" to="/devis">Demander un devis <span aria-hidden="true">↗</span></Link>
      </div>
      <nav className="footer-links" aria-label="Navigation de pied de page">
        {pageLinks.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
      </nav>
      <div className="footer-bottom"><span>{site.legalName} · {site.registration} · {site.ice}</span><span>CASABLANCA, MAROC</span></div>
    </footer>
  );
}

export function ProductStrip({ slugs }: { slugs: readonly string[] }) {
  const items = slugs.map((slug) => findProduct(slug)).filter((product) => product !== undefined);
  return (
    <div className="product-strip">
      {items.map((product) => (
        <Link className="product-strip-item" key={product.slug} to="/produits/$slug" params={{ slug: product.slug }}>
          <span className="product-strip-art"><ProductArt product={product} /></span>
          <span>{product.name}</span>
          <span aria-hidden="true">↗</span>
        </Link>
      ))}
    </div>
  );
}

export function allProductSlugs() {
  return products.map((product) => product.slug);
}
