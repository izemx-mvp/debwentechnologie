import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Link, useRouterState } from "@tanstack/react-router";

import logo from "@/assets/debwen-logo.webp";
import { familyScenes, forest, type Scene } from "@/data/stages";
import { focusableIn, lockScroll, trapTab } from "@/lib/overlay";
import { pageLinks, site } from "@/lib/site";
import { findProduct, productFamilies, sectorChoices } from "@/lib/products";
import { Chatbot } from "./chatbot";
import { Photo, ProductPhoto, sceneOf, toneStyle } from "./photo";
import { Stage } from "./stage";

type ProductRequestValue = {
  selectedSlugs: string[];
  addProduct: (slug: string) => void;
  addProducts: (slugs: readonly string[]) => void;
  removeProduct: (slug: string) => void;
  clearProducts: () => void;
};

const ProductRequestContext = createContext<ProductRequestValue | null>(null);
const storageKey = "dwt-demande";

function readStoredSlugs(): string[] {
  try {
    const stored: unknown = JSON.parse(window.sessionStorage.getItem(storageKey) ?? "[]");
    return Array.isArray(stored)
      ? stored.filter(
          (slug): slug is string => typeof slug === "string" && Boolean(findProduct(slug)),
        )
      : [];
  } catch {
    return [];
  }
}

export function ProductRequestProvider({ children }: { children: ReactNode }) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [restored, setRestored] = useState(false);

  // Read after mount, so the server and the first client render agree.
  useEffect(() => {
    const stored = readStoredSlugs();
    setSelectedSlugs((current) => [...new Set([...stored, ...current])]);
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(selectedSlugs));
    } catch {
      // Storage can be blocked: the selection then lasts until the page is reloaded.
    }
  }, [restored, selectedSlugs]);

  const addProducts = useCallback((slugs: readonly string[]) => {
    setSelectedSlugs((current) => [...new Set([...current, ...slugs])]);
  }, []);
  const addProduct = useCallback((slug: string) => addProducts([slug]), [addProducts]);
  const removeProduct = useCallback((slug: string) => {
    setSelectedSlugs((current) => current.filter((entry) => entry !== slug));
  }, []);
  const clearProducts = useCallback(() => setSelectedSlugs([]), []);

  return (
    <ProductRequestContext.Provider
      value={{ selectedSlugs, addProduct, addProducts, removeProduct, clearProducts }}
    >
      {children}
    </ProductRequestContext.Provider>
  );
}

export function useProductRequest() {
  const context = useContext(ProductRequestContext);
  if (!context) throw new Error("ProductRequestProvider is required");
  return context;
}

/** `compact` is the small "+" of the catalogue sheet. */
export function AddProductButton({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const { selectedSlugs, addProduct, removeProduct } = useProductRequest();
  const selected = selectedSlugs.includes(slug);
  const product = findProduct(slug);
  if (!product) return null;
  const toggle = () => (selected ? removeProduct(slug) : addProduct(slug));

  if (compact) {
    return (
      <button
        className={`add-button${selected ? " is-selected" : ""}`}
        type="button"
        aria-pressed={selected}
        aria-label={`Ajouter ${product.name} à ma demande`}
        onClick={toggle}
      >
        <span aria-hidden="true">{selected ? "✓" : "+"}</span>
      </button>
    );
  }
  return (
    <button
      className={`button button-olive${selected ? " is-selected" : ""}`}
      type="button"
      onClick={toggle}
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
  const onQuotePage = pathname.startsWith("/devis");

  const headerRef = useRef<HTMLElement>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const panelButtonRef = useRef<HTMLButtonElement>(null);
  const count = selectedSlugs.length;

  useEffect(() => {
    setMenuOpen(false);
    setPanelOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!panelOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPanelOpen(false);
      panelButtonRef.current?.focus();
    };
    const onPointerDown = (event: Event) => {
      if (!headerRef.current?.contains(event.target as Node)) setPanelOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [panelOpen]);

  // The header takes the colour of the screen passing under it, or stays white.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = headerRef.current;
      if (!header) return;
      const under = [...document.querySelectorAll<HTMLElement>("[data-head]")]
        .filter((element) => {
          const box = element.getBoundingClientRect();
          return box.top <= 42 && box.bottom > 42;
        })
        .pop();
      header.style.setProperty("--head-bg", under?.dataset.head ?? "#ffffff");
      header.style.setProperty("--head-ink", under?.dataset.ink ?? "#1b1d17");
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributeFilter: ["data-head"],
    });
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const toggle = toggleRef.current;
    const unlock = lockScroll();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
      // The toggle reads "Fermer" while the menu is open, so it belongs to the loop.
      trapTab(event, [...(toggle ? [toggle] : []), ...focusableIn(menuRef.current)]);
    };
    document.addEventListener("keydown", onKeyDown);
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    // This cleanup only runs after a menu that was really open: that is when focus goes back.
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      unlock();
      toggle?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <header
        className={`site-header${panelOpen ? " has-panel" : ""}${menuOpen ? " has-menu" : ""}`}
        ref={headerRef}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setPanelOpen(false);
        }}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
            setPanelOpen(false);
          }
        }}
      >
        <Link className="brand" to="/" aria-label="Debwen Technologie, accueil">
          <img src={logo} alt="" width="52" height="52" />
          <span>
            Debwen
            <br />
            Technologie
          </span>
        </Link>
        <nav className="header-nav" aria-label="Navigation principale">
          {pageLinks.slice(1, 6).map((item) => {
            const isProducts = item.to === "/produits";
            return (
              <span
                className="header-item"
                key={item.to}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setPanelOpen(isProducts);
                }}
              >
                <Link
                  to={item.to}
                  className={pathname.startsWith(item.to) ? "is-current" : ""}
                  aria-current={pathname === item.to ? "page" : undefined}
                  onClick={() => setPanelOpen(false)}
                >
                  {item.label}
                </Link>
                {isProducts && (
                  <button
                    ref={panelButtonRef}
                    type="button"
                    aria-label="Afficher les familles de produits"
                    aria-expanded={panelOpen}
                    aria-controls="families-panel"
                    onClick={(event) => {
                      // A mouse already opened it on hover: only the keyboard and touch toggle.
                      const fromKeyboard = event.detail === 0;
                      setPanelOpen((open) => (fromKeyboard ? !open : true));
                    }}
                  >
                    <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
                      <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </button>
                )}
              </span>
            );
          })}
        </nav>
        <div className="header-right">
          <a className="header-phone" href={`tel:${site.phoneHref}`}>
            <PhoneIcon />
            {site.phoneDisplay}
          </a>
          <Link className="button button-olive header-quote" to="/devis">
            <span>
              <span className="header-quote-long">Demander un </span>devis
            </span>
            {count > 0 && (
              <span className="header-count">
                {count}
                <span className="sr-only">
                  {count === 1 ? " produit sélectionné" : " produits sélectionnés"}
                </span>
              </span>
            )}
          </Link>
          <button
            ref={toggleRef}
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-toggle-icon" aria-hidden="true">
              <i />
              <i />
            </span>
            <span>{menuOpen ? "Fermer" : "Menu"}</span>
          </button>
        </div>
        <div className="header-panel" id="families-panel" inert={!panelOpen}>
          <ul>
            {familyScenes.map((entry, index) => (
              <li key={entry.title} style={toneStyle(entry)}>
                <Link
                  to="/produits"
                  search={{ family: productFamilies[index] }}
                  onClick={() => setPanelOpen(false)}
                >
                  <Photo name={entry.cut} alt="" />
                  <strong>{entry.title}</strong>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="text-link" to="/produits" search={{}} onClick={() => setPanelOpen(false)}>
            Voir les 24 produits
          </Link>
        </div>
      </header>

      {menuOpen && (
        <nav id="main-menu" className="menu" aria-label="Menu" ref={menuRef}>
          <div className="menu-links">
            {pageLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={pathname === item.to ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="menu-contact">
            <a className="button button-olive" href={`tel:${site.phoneHref}`}>
              Appeler
            </a>
            <a
              className="button button-outline"
              href={`https://wa.me/${site.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a className="menu-address" href={site.mapsUrl} target="_blank" rel="noreferrer">
              {site.address}
            </a>
          </div>
        </nav>
      )}

      <div className="page-frame" inert={menuOpen}>
        <main id="contenu" className="page-turn" key={pathname}>
          {children}
        </main>
        <SiteFooter />
        {selectedSlugs.length > 0 && !onQuotePage && <QuoteBox />}
        <Chatbot hidden={menuOpen} compact={onQuotePage} />
      </div>
    </>
  );
}

function QuoteBox() {
  const { selectedSlugs, clearProducts } = useProductRequest();
  const count = selectedSlugs.length;
  return (
    <aside className="quote-box" aria-label="Produits ajoutés à votre demande">
      <Link to="/devis" className="quote-box-link">
        <span className="quote-box-count">{count}</span>
        <span>
          <strong>Ma demande</strong>
          <small>{count === 1 ? "1 produit à compléter" : `${count} produits à compléter`}</small>
        </span>
      </Link>
      <button
        className="quote-box-clear"
        type="button"
        onClick={clearProducts}
        aria-label="Vider ma demande"
      >
        ×
      </button>
    </aside>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
      <path
        d="M6.6 3h3l1.5 4.6-2.2 1.7a14 14 0 0 0 5.8 5.8l1.7-2.2L21 14.4v3A3.2 3.2 0 0 1 17.6 21 16 16 0 0 1 3 6.4 3.2 3.2 0 0 1 6.6 3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <address className="footer-contact">
        <a href={`tel:${site.phoneHref}`}>
          <span>Nous appeler</span>
          <strong>{site.phoneDisplay}</strong>
        </a>
        <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noreferrer">
          <span>Écrire sur WhatsApp</span>
          <strong>{site.whatsappDisplay}</strong>
        </a>
        <a href={site.mapsUrl} target="_blank" rel="noreferrer">
          <span>Nous trouver</span>
          <strong>345, bd Chefchaouni, Aïn Sebaâ, Casablanca</strong>
        </a>
      </address>

      <div className="footer-body">
        <div className="footer-brand">
          <img src={logo} alt="" width="96" height="96" loading="lazy" />
          <p>Distributeur d’emballages alimentaires et industriels à Casablanca.</p>
        </div>
        <nav className="footer-links" aria-label="Navigation de pied de page">
          <div>
            <strong>Le site</strong>
            {pageLinks.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="footer-products">
            <strong>Produits</strong>
            {productFamilies.map((family) => (
              <Link key={family} to="/produits" search={{ family }}>
                {family}
              </Link>
            ))}
          </div>
          <div>
            <strong>Secteurs</strong>
            {sectorChoices.map((sector) => (
              <Link key={sector.slug} to="/secteurs" search={{ metier: sector.slug }}>
                {sector.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      <span className="footer-word" aria-hidden="true">
        Debwen Technologie
      </span>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} {site.legalName}. {site.registration}, {site.ice}
        </p>
        <button
          className="text-link"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Haut de page
        </button>
      </div>
    </footer>
  );
}

/** Product tiles: a photo, a name and the add button. */
export function ProductTile({ slug, eager }: { slug: string; eager?: boolean }) {
  const product = findProduct(slug);
  if (!product) return null;
  return (
    <article className="tile" style={toneStyle(sceneOf(product))}>
      <Link to="/produits/$slug" params={{ slug }}>
        <span className="tile-photo">
          <ProductPhoto product={product} eager={eager} />
        </span>
        <span className="tile-name">{product.name}</span>
        <span className="tile-summary">{product.summary}</span>
      </Link>
      <AddProductButton slug={slug} compact />
    </article>
  );
}

const closingScene: Scene = { ...forest, title: "Parlons-en", em: 3.43, cut: "cut-cartons" };

export function Closing({
  title,
  action,
  scene,
}: {
  title: string;
  action: string;
  scene?: Partial<Scene>;
}) {
  return (
    <Stage scene={{ ...closingScene, ...scene }} className="stage-closing">
      <h2>{title}</h2>
      <p>
        Décrivez ce que vous emballez, même en quelques mots. Nous vous orientons et établissons
        votre devis.
      </p>
      <div className="actions">
        <Link className="button button-on" to="/devis">
          {action}
        </Link>
        <a className="text-link" href={`tel:${site.phoneHref}`}>
          {site.phoneDisplay}
        </a>
      </div>
    </Stage>
  );
}
