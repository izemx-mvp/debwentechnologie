import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { useProductRequest } from "@/components/site-shell";
import { products } from "@/lib/products";
import { site } from "@/lib/site";
import { buildQuoteMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

type FormState = { name: string; company: string; phone: string; city: string; products: string; quantity: string; notes: string };

const blankForm: FormState = { name: "", company: "", phone: "", city: "", products: "", quantity: "", notes: "" };

export const Route = createFileRoute("/devis")({
  head: () => ({
    meta: [
      { title: "Devis et contact — DEBWEN TECHNOLOGIE" },
      { name: "description", content: "Préparez une demande de devis pour vos emballages alimentaires ou industriels et contactez DEBWEN TECHNOLOGIE à Casablanca." },
      { property: "og:title", content: "Devis et contact — DEBWEN TECHNOLOGIE" },
      { property: "og:description", content: "Votre demande se prépare ici, puis s’ouvre dans WhatsApp pour vérification avant envoi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuotePage,
});

function QuotePage() {
  const { selectedSlugs, clearProducts } = useProductRequest();
  const selectedNames = selectedSlugs.map((slug) => products.find((product) => product.slug === slug)?.name).filter((name) => name !== undefined);
  const [form, setForm] = useState<FormState>({ ...blankForm, products: selectedNames.join(", ") });
  const [preparedMessage, setPreparedMessage] = useState("");
  const [copyState, setCopyState] = useState("");

  const updateField = (field: keyof FormState, value: string) => setForm((current) => ({ ...current, [field]: value }));
  const prepareQuote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = buildQuoteMessage(form);
    setPreparedMessage(message);
    setCopyState("");
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopyState("Le texte de la demande a été copié.");
    } catch {
      setCopyState("La copie automatique n’est pas disponible. Sélectionnez et copiez le texte ci-dessus.");
    }
  };

  const resetProducts = () => {
    clearProducts();
    setForm((current) => ({ ...current, products: "" }));
  };

  return (
    <>
      <header className="section-wrap page-intro">
        <span className="eyebrow">FACE 06 · DEVIS ET CONTACT</span>
        <h1 className="display-title">Chaque demande<br />a son étiquette.</h1>
        <p className="page-intro-copy">Décrivez votre besoin. Votre message s’ouvrira dans WhatsApp pour que vous puissiez le vérifier et l’envoyer vous-même.</p>
      </header>
      <section className="section-wrap cut-section" aria-label="Demander un devis">
        <div className="contact-layout">
          <div className="shipping-label">
            <div className="shipping-label-top"><strong>DEMANDE DE DEVIS</strong><span className="eyebrow">D.W.T · CASABLANCA</span></div>
            <form className="quote-form" onSubmit={prepareQuote}>
              <div className="form-field"><label htmlFor="quote-name">Nom *</label><input id="quote-name" className="form-control" autoComplete="name" required value={form.name} onChange={(event) => updateField("name", event.currentTarget.value)} /></div>
              <div className="form-field"><label htmlFor="quote-company">Société</label><input id="quote-company" className="form-control" autoComplete="organization" value={form.company} onChange={(event) => updateField("company", event.currentTarget.value)} /></div>
              <div className="form-field"><label htmlFor="quote-phone">Téléphone</label><input id="quote-phone" className="form-control" type="tel" autoComplete="tel" value={form.phone} onChange={(event) => updateField("phone", event.currentTarget.value)} /></div>
              <div className="form-field"><label htmlFor="quote-city">Ville</label><input id="quote-city" className="form-control" autoComplete="address-level2" value={form.city} onChange={(event) => updateField("city", event.currentTarget.value)} /></div>
              <div className="form-field full"><label htmlFor="quote-products">Produits recherchés</label><textarea id="quote-products" className="form-control" value={form.products} onChange={(event) => updateField("products", event.currentTarget.value)} /></div>
              {selectedNames.length > 0 && <div className="form-field full"><button className="text-link" type="button" onClick={resetProducts}>Vider les {selectedNames.length} produits sélectionnés</button></div>}
              <div className="form-field"><label htmlFor="quote-quantity">Quantité souhaitée</label><input id="quote-quantity" className="form-control" value={form.quantity} onChange={(event) => updateField("quantity", event.currentTarget.value)} /></div>
              <div className="form-field"><label htmlFor="quote-notes">Remarques</label><input id="quote-notes" className="form-control" value={form.notes} onChange={(event) => updateField("notes", event.currentTarget.value)} /></div>
              <div className="form-submit-row"><button className="button button-olive" type="submit">Préparer mon message WhatsApp <span aria-hidden="true">↗</span></button><p className="form-note">Le message s’ouvre pour vérification. Il n’est pas envoyé automatiquement.</p></div>
            </form>
            {preparedMessage && <section className="prepared-message" aria-live="polite" aria-labelledby="prepared-heading"><h2 id="prepared-heading">Votre message est prêt.</h2><p>WhatsApp s’est ouvert dans un nouvel onglet. Vérifiez le texte avant de l’envoyer.</p><pre>{preparedMessage}</pre><div className="prepared-message-actions"><button className="button button-paper" type="button" onClick={() => void copyMessage()}>Copier le message</button><a className="button button-paper" href={buildWhatsAppUrl(preparedMessage)} target="_blank" rel="noreferrer">Rouvrir WhatsApp <span aria-hidden="true">↗</span></a></div>{copyState && <p role="status">{copyState}</p>}</section>}
          </div>
          <aside className="contact-details">
            <div><span className="eyebrow">L’ÉTIQUETTE DE RETOUR</span><h2>On se parle<br />à Casablanca.</h2>
              <div className="contact-detail-block"><span className="eyebrow">TÉLÉPHONE</span><a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a></div>
              <div className="contact-detail-block"><span className="eyebrow">WHATSAPP</span><a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noreferrer">{site.whatsappDisplay} ↗</a></div>
              <div className="contact-detail-block"><span className="eyebrow">ADRESSE</span><p>{site.address}</p></div>
            </div>
            <a className="button button-lime" href={site.mapsUrl} target="_blank" rel="noreferrer">Ouvrir Google Maps <span aria-hidden="true">↗</span></a>
          </aside>
        </div>
      </section>
    </>
  );
}
