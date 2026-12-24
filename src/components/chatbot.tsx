import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";

import {
  answerQuestion,
  replyTo,
  welcome,
  type BotLink,
  type BotOption,
  type BotReply,
} from "@/data/chatbot";
import { focusableIn, lockScroll, trapTab } from "@/lib/overlay";
import { findProduct } from "@/lib/products";
import { site } from "@/lib/site";
import { ProductPhoto } from "./photo";
import { AddProductButton } from "./site-shell";

type Message =
  { id: number; from: "bot"; reply: BotReply } | { id: number; from: "visitor"; text: string };

export function Chatbot({ hidden, compact }: { hidden: boolean; compact: boolean }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "bot", reply: welcome }]);
  const [question, setQuestion] = useState("");
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hidden) setOpen(false);
  }, [hidden]);

  useEffect(() => {
    if (!open) return;
    const launcher = launcherRef.current;
    const fullScreen = window.matchMedia("(max-width: 640px)").matches;
    const unlock = fullScreen ? lockScroll() : undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (fullScreen) trapTab(event, focusableIn(panelRef.current));
    };
    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      unlock?.();
      launcher?.focus({ preventScroll: true });
    };
  }, [open]);

  // Bring the visitor's last question to the top of the log, with the answer under it.
  useEffect(() => {
    const log = logRef.current;
    if (!log || !open) return;
    const asked = log.querySelectorAll<HTMLElement>(".chat-visitor");
    const last = asked[asked.length - 1];
    if (last) log.scrollTop = last.offsetTop - log.offsetTop - 12;
  }, [messages, open]);

  const exchange = (text: string, reply: BotReply) =>
    setMessages((current) => [
      ...current,
      { id: current.length, from: "visitor", text },
      { id: current.length + 1, from: "bot", reply },
    ]);
  const choose = (option: BotOption) => {
    exchange(option.label, replyTo(option.action));
    // The chosen button disappears with its message: keep focus in the panel.
    panelRef.current?.focus({ preventScroll: true });
  };
  const ask = (event: FormEvent) => {
    event.preventDefault();
    const text = question.trim();
    if (!text) return;
    exchange(text, answerQuestion(text));
    setQuestion("");
  };

  return (
    <div className={`chat${compact ? " chat-compact" : ""}`} hidden={hidden}>
      {open && (
        <div
          className="chat-panel"
          role="dialog"
          aria-label="Assistant D.W.T"
          tabIndex={-1}
          ref={panelRef}
        >
          <header className="chat-head">
            <strong>Assistant D.W.T</strong>
            <button type="button" onClick={() => setOpen(false)} aria-label="Fermer l’assistant">
              ×
            </button>
          </header>
          <div className="chat-log" role="log" ref={logRef}>
            {messages.map((message, index) =>
              message.from === "visitor" ? (
                <p className="chat-visitor" key={message.id}>
                  {message.text}
                </p>
              ) : (
                <BotMessage
                  key={message.id}
                  reply={message.reply}
                  latest={index === messages.length - 1}
                  onChoose={choose}
                  onLeave={() => setOpen(false)}
                />
              ),
            )}
          </div>
          <form className="chat-form" onSubmit={ask}>
            <label className="sr-only" htmlFor="chat-question">
              Votre question
            </label>
            <input
              id="chat-question"
              value={question}
              autoComplete="off"
              placeholder="Écrivez votre question"
              onChange={(event) => setQuestion(event.currentTarget.value)}
            />
            <button className="button button-olive" type="submit">
              Envoyer
            </button>
          </form>
        </div>
      )}
      <button
        ref={launcherRef}
        className="chat-launcher"
        type="button"
        aria-expanded={open}
        aria-label={open ? "Fermer l’Assistant D.W.T" : "Ouvrir l’Assistant D.W.T"}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 5h16v11H11l-4.5 3.5V16H4Z" />
        </svg>
        <span>Une question ?</span>
      </button>
    </div>
  );
}

function BotMessage({
  reply,
  latest,
  onChoose,
  onLeave,
}: {
  reply: BotReply;
  latest: boolean;
  onChoose: (option: BotOption) => void;
  onLeave: () => void;
}) {
  return (
    <div className="chat-bot">
      <p>{reply.text}</p>
      {reply.products?.map((slug) => {
        const product = findProduct(slug);
        return (
          product && (
            <div className="chat-product" key={slug}>
              <ProductPhoto product={product} />
              <Link to="/produits/$slug" params={{ slug }} onClick={onLeave}>
                {product.name}
              </Link>
              <AddProductButton slug={slug} />
            </div>
          )
        );
      })}
      {reply.links && (
        <div className="chat-links">
          {reply.links.map((link) => (
            <ChatLink key={link} link={link} onLeave={onLeave} />
          ))}
        </div>
      )}
      {latest && reply.options && (
        <div className="chat-options">
          {reply.options.map((option) => (
            <button type="button" key={option.label} onClick={() => onChoose(option)}>
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ChatLink({ link, onLeave }: { link: BotLink; onLeave: () => void }) {
  switch (link) {
    case "devis":
      return (
        <Link className="button button-outline" to="/devis" onClick={onLeave}>
          Compléter ma demande de devis
        </Link>
      );
    case "phone":
      return (
        <a className="button button-outline" href={`tel:${site.phoneHref}`}>
          Appeler
        </a>
      );
    case "whatsapp":
      return (
        <a
          className="button button-outline"
          href={`https://wa.me/${site.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>
      );
    case "map":
      return (
        <a className="button button-outline" href={site.mapsUrl} target="_blank" rel="noreferrer">
          Voir sur Google Maps
        </a>
      );
  }
}
