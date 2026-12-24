import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type HTMLAttributes,
  type HTMLInputAutoCompleteAttribute,
} from "react";
import { createFileRoute } from "@tanstack/react-router";

import { ProductPhoto } from "@/components/photo";
import { Faq } from "@/components/sections";
import { useProductRequest } from "@/components/site-shell";
import { quoteTips } from "@/data/content";
import { lime } from "@/data/stages";
import { findProduct } from "@/lib/products";
import { site } from "@/lib/site";
import { buildQuoteMessage, buildWhatsAppUrl, type QuoteDetails } from "@/lib/whatsapp";

type Field = keyof QuoteDetails;
type Errors = Partial<Record<Field, string>>;

const blankForm: QuoteDetails = {
  name: "",
  company: "",
  phone: "",
  city: "",
  products: "",
  quantity: "",
  notes: "",
};

function validate(form: QuoteDetails): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = "Indiquez votre nom.";
  if (!form.phone.trim()) errors.phone = "Indiquez votre numéro de téléphone.";
  else if (form.phone.replace(/\D/g, "").length < 8)
    errors.phone = "Ce numéro semble incomplet. Vérifiez-le.";
  return errors;
}

/** Applies the products just added or removed to the free text, and leaves the visitor's own words alone. */
function syncProducts(text: string, before: string[], after: string[]) {
  const entries = text
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
  const removed = before.filter((name) => !after.includes(name));
  const added = after.filter((name) => !before.includes(name) && !entries.includes(name));
  return removed.length + added.length === 0
    ? text
    : [...entries.filter((entry) => !removed.includes(entry)), ...added].join(", ");
}

export const Route = createFileRoute("/devis")({
  head: () => ({
    meta: [
      { title: "Devis et contact — DEBWEN TECHNOLOGIE" },
      {
        name: "description",
        content:
          "Préparez une demande de devis pour vos emballages alimentaires ou industriels et contactez DEBWEN TECHNOLOGIE à Casablanca.",
      },
      { property: "og:title", content: "Devis et contact — DEBWEN TECHNOLOGIE" },
      {
        property: "og:description",
        content:
          "Votre demande se prépare ici, puis s’ouvre dans WhatsApp pour vérification avant envoi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuotePage,
});

function QuotePage() {
  const { selectedSlugs, removeProduct, clearProducts } = useProductRequest();
  const [form, setForm] = useState<QuoteDetails>(blankForm);
  const [errors, setErrors] = useState<Errors>({});
  const [prepared, setPrepared] = useState<{ message: string; opened: boolean } | null>(null);
  const [copyState, setCopyState] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const preparedRef = useRef<HTMLHeadingElement>(null);
  const syncedNames = useRef<string[]>([]);

  useEffect(() => {
    const before = syncedNames.current;
    const after = selectedSlugs
      .map((slug) => findProduct(slug)?.name)
      .filter((name) => name !== undefined);
    syncedNames.current = after;
    setForm((current) => ({ ...current, products: syncProducts(current.products, before, after) }));
    setPrepared(null);
  }, [selectedSlugs]);

  useEffect(() => {
    if (prepared) preparedRef.current?.focus();
  }, [prepared]);

  const updateField = (field: Field, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }) as Errors);
    setPrepared(null);
  };

  const prepareQuote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstError = found.name ? "name" : found.phone ? "phone" : null;
    if (firstError) {
      formRef.current?.querySelector<HTMLInputElement>(`#quote-${firstError}`)?.focus();
      return;
    }
    const message = buildQuoteMessage(form);
    // "noopener" would make window.open return null even when it worked, so the link is cut by hand.
    const tab = window.open(buildWhatsAppUrl(message), "_blank");
    if (tab) tab.opener = null;
    setCopyState("");
    setPrepared({ message, opened: Boolean(tab) });
  };

  const copyMessage = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.message);
      setCopyState("Le texte de la demande a été copié.");
    } catch {
      setCopyState(
        "La copie automatique n’est pas disponible. Sélectionnez et copiez le texte ci-dessus.",
      );
    }
  };

  const field = (
    name: Field,
    label: string,
    options: {
      autoComplete?: HTMLInputAutoCompleteAttribute;
      type?: string;
      inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
      required?: boolean;
      multiline?: boolean;
    } = {},
  ) => {
    const { multiline, ...inputProps } = options;
    const error = errors[name];
    const shared = {
      id: `quote-${name}`,
      className: "form-control",
      value: form[name],
      "aria-invalid": Boolean(error),
      "aria-describedby": error ? `quote-${name}-error` : undefined,
    };
    return (
      <div className={`form-field${multiline ? " full" : ""}`}>
        <label htmlFor={shared.id}>
          {label}
          {options.required && <span> (obligatoire)</span>}
        </label>
        {multiline ? (
          <textarea
            {...shared}
            onChange={(event) => updateField(name, event.currentTarget.value)}
          />
        ) : (
          <input
            {...shared}
            {...inputProps}
            onChange={(event) => updateField(name, event.currentTarget.value)}
          />
        )}
        {error && (
          <p className="form-error" id={`quote-${name}-error`}>
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <>
      <section className="quote" data-head={lime.bg} data-ink={lime.ink}>
        <h1 aria-label="Demander un devis">
          <span aria-hidden="true">Devis</span>
        </h1>
        <div className="quote-side">
          <p className="lead">
            Décrivez votre besoin. Votre message s’ouvre ensuite dans WhatsApp : vous le vérifiez et
            vous l’envoyez vous-même.
          </p>
          <div className="quote-tips">
            <h2>Ce qui nous aide à répondre vite et bien</h2>
            <dl>
              {quoteTips.map((tip) => (
                <div key={tip.title}>
                  <dt>{tip.title}</dt>
                  <dd>{tip.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <address>
            <span>Vous préférez nous parler ?</span>
            <a className="contact-phone" href={`tel:${site.phoneHref}`}>
              {site.phoneDisplay}
            </a>
            <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noreferrer">
              WhatsApp {site.whatsappDisplay}
            </a>
            <a href={site.mapsUrl} target="_blank" rel="noreferrer">
              {site.address}
            </a>
          </address>
        </div>
        <div className="quote-sheet">
          {selectedSlugs.length > 0 && (
            <div className="quote-selection">
              <h2>Votre sélection</h2>
              <ul>
                {selectedSlugs.map((slug) => {
                  const product = findProduct(slug);
                  return (
                    product && (
                      <li key={slug}>
                        <ProductPhoto product={product} eager />
                        <span>{product.name}</span>
                        <button
                          type="button"
                          aria-label={`Retirer ${product.name}`}
                          onClick={() => removeProduct(slug)}
                        >
                          ×
                        </button>
                      </li>
                    )
                  );
                })}
              </ul>
              {selectedSlugs.length > 1 && (
                <button className="text-link" type="button" onClick={clearProducts}>
                  Tout retirer
                </button>
              )}
            </div>
          )}
          <form className="quote-form" ref={formRef} onSubmit={prepareQuote} noValidate>
            {field("name", "Nom", { autoComplete: "name", required: true })}
            {field("phone", "Téléphone", {
              autoComplete: "tel",
              type: "tel",
              inputMode: "tel",
              required: true,
            })}
            {field("company", "Société", { autoComplete: "organization" })}
            {field("city", "Ville", { autoComplete: "address-level2" })}
            {field("products", "Produits recherchés", { multiline: true })}
            {field("quantity", "Quantité souhaitée")}
            {field("notes", "Remarques", { multiline: true })}
            <div className="form-submit-row">
              <button className="button button-olive" type="submit">
                Préparer mon message WhatsApp
              </button>
              <p>Rien n’est envoyé automatiquement.</p>
            </div>
          </form>
          {prepared && (
            <section className="prepared-message" aria-labelledby="prepared-heading">
              <h2 id="prepared-heading" tabIndex={-1} ref={preparedRef}>
                {prepared.opened ? "Votre message est prêt." : "WhatsApp ne s’est pas ouvert."}
              </h2>
              <p>
                {prepared.opened
                  ? "WhatsApp s’ouvre dans un nouvel onglet. Vérifiez le texte avant de l’envoyer."
                  : "Votre navigateur a bloqué le nouvel onglet. Votre message est prêt : ouvrez WhatsApp avec le bouton ci-dessous, ou copiez le texte."}
              </p>
              <pre>{prepared.message}</pre>
              <div className="prepared-message-actions">
                <a
                  className="button button-olive"
                  href={buildWhatsAppUrl(prepared.message)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {prepared.opened ? "Rouvrir WhatsApp" : "Ouvrir WhatsApp"}
                </a>
                <button
                  className="button button-outline"
                  type="button"
                  onClick={() => void copyMessage()}
                >
                  Copier le message
                </button>
              </div>
              <p role="status">{copyState}</p>
            </section>
          )}
        </div>
      </section>
      <Faq />
    </>
  );
}
