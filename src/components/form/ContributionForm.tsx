"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  CONSENT_TEXT,
  formatOptions,
  identityOptions,
  topicOptions,
  topicPrompts,
} from "@/lib/form-options";
import type { Format, IdentityMode, Topic } from "@/lib/types";
import { CONTENT_MAX, CONTENT_MIN } from "@/lib/validation";

type Step = 1 | 2 | 3 | 4 | 5 | 6;

type Props = {
  collectionOpen: boolean;
  collectionMessage?: string;
  turnstileSiteKey?: string;
};

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
        }
      ) => void;
    };
  }
}

export function ContributionForm({
  collectionOpen,
  collectionMessage,
  turnstileSiteKey,
}: Props) {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [identity, setIdentity] = useState<IdentityMode | null>(null);
  const [displayName, setDisplayName] = useState("");
  const [topic, setTopic] = useState<Topic | null>(null);
  const [format, setFormat] = useState<Format | null>(null);
  const [content, setContent] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  useEffect(() => {
    if (!turnstileSiteKey || step !== 6) return;

    const mountWidget = () => {
      const container = document.getElementById("turnstile-widget");
      if (!container || !window.turnstile) return;
      window.turnstile.render(container, {
        sitekey: turnstileSiteKey,
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
      });
    };

    if (window.turnstile) {
      mountWidget();
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
    );
    if (existingScript) {
      existingScript.addEventListener("load", mountWidget);
      return () => existingScript.removeEventListener("load", mountWidget);
    }

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.onload = mountWidget;
    document.head.appendChild(script);
  }, [step, turnstileSiteKey]);

  const prompts = useMemo(
    () => (topic ? topicPrompts[topic] ?? [] : []),
    [topic]
  );

  function goNext() {
    setFieldError(null);
    setError(null);

    if (step === 1) {
      if (!identity) {
        setFieldError("Choisissez comment vous souhaitez apparaître.");
        return;
      }
      if (identity !== "anonymous" && displayName.trim().length < 2) {
        setFieldError(
          identity === "pseudonym"
            ? "Indiquez un pseudonyme d'au moins 2 caractères."
            : "Indiquez un nom d'au moins 2 caractères."
        );
        return;
      }
    }
    if (step === 2 && !topic) {
      setFieldError("Choisissez un thème.");
      return;
    }
    if (step === 3 && !format) {
      setFieldError("Choisissez une forme d'expression.");
      return;
    }
    if (step === 4) {
      const length = content.trim().length;
      if (length < CONTENT_MIN) {
        setFieldError(
          `Votre texte doit contenir au moins ${CONTENT_MIN} caractères.`
        );
        return;
      }
      if (length > CONTENT_MAX) {
        setFieldError(
          `Votre texte ne peut pas dépasser ${CONTENT_MAX} caractères.`
        );
        return;
      }
    }
    if (step === 5 && contactEmail.trim()) {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim());
      if (!ok) {
        setFieldError("Adresse e-mail invalide.");
        return;
      }
    }

    setStep((s) => (Math.min(6, s + 1) as Step));
  }

  function goBack() {
    setFieldError(null);
    setError(null);
    setStep((s) => (Math.max(1, s - 1) as Step));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!collectionOpen) return;
    setError(null);
    setFieldError(null);

    if (!consent) {
      setFieldError("Le consentement est obligatoire.");
      return;
    }
    if (!identity || !topic || !format) {
      setError("Le formulaire est incomplet.");
      return;
    }
    if (turnstileSiteKey && !turnstileToken) {
      setFieldError("Veuillez terminer la vérification de sécurité.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contributions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identity,
          displayName: identity === "anonymous" ? null : displayName.trim(),
          topic,
          format,
          content,
          contactEmail: contactEmail.trim() || null,
          consent,
          website,
          turnstileToken: turnstileToken || undefined,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        error?: string;
        code?: string;
      } | null;

      if (!res.ok) {
        setError(
          data?.error ||
            "Une erreur est survenue. Votre texte n'a pas été enregistré."
        );
        return;
      }

      router.push("/merci");
    } catch {
      setError(
        "Impossible de joindre le serveur. Vérifiez votre connexion, puis réessayez."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (!collectionOpen) {
    return (
      <div
        role="status"
        className="border border-[color:var(--line)] px-5 py-6"
      >
        <p className="font-serif text-2xl">Collecte indisponible</p>
        <p className="mt-3 text-[1.05rem] leading-relaxed">
          {collectionMessage ||
            "Les contributions ne sont pas acceptées pour le moment."}
        </p>
        <p className="mt-6">
          <Link href="/lire" className="text-terracotta">
            Lire les textes du livre
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <div className="flex items-center justify-between gap-4 text-sm text-stone">
        <p>
          Étape {step} sur 6
        </p>
        <div
          className="h-1 flex-1 max-w-xs overflow-hidden bg-[color-mix(in_srgb,var(--ink)_10%,transparent)]"
          aria-hidden
        >
          <div
            className="h-full bg-terracotta transition-all duration-300"
            style={{ width: `${(step / 6) * 100}%` }}
          />
        </div>
      </div>

      {step === 1 ? (
        <fieldset className="space-y-4">
          <legend className="font-serif text-2xl">
            Comment souhaitez-vous apparaître ?
          </legend>
          <div className="grid gap-3">
            {identityOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                className="choice-card"
                data-selected={identity === option.value}
                onClick={() => {
                  setIdentity(option.value);
                  if (option.value === "anonymous") setDisplayName("");
                }}
              >
                <span className="block font-medium">{option.label}</span>
                <span className="mt-1 block text-sm text-stone">
                  {option.description}
                </span>
              </button>
            ))}
          </div>
          {identity === "pseudonym" || identity === "name" ? (
            <div className="pt-2">
              <label htmlFor="displayName" className="field-label">
                {identity === "pseudonym" ? "Votre pseudonyme" : "Votre nom"}
              </label>
              <input
                id="displayName"
                className="field-input"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={80}
                autoComplete="nickname"
              />
            </div>
          ) : null}
        </fieldset>
      ) : null}

      {step === 2 ? (
        <fieldset className="space-y-4">
          <legend className="font-serif text-2xl">
            De quoi souhaitez-vous parler ?
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {topicOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                className="choice-card"
                data-selected={topic === option.value}
                onClick={() => setTopic(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {step === 3 ? (
        <fieldset className="space-y-4">
          <legend className="font-serif text-2xl">
            Sous quelle forme souhaitez-vous vous exprimer ?
          </legend>
          <div className="grid gap-3">
            {formatOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                className="choice-card"
                data-selected={format === option.value}
                onClick={() => setFormat(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {step === 4 ? (
        <fieldset className="space-y-4">
          <legend className="font-serif text-2xl">Votre histoire</legend>
          {prompts.length > 0 ? (
            <div className="border border-[color:var(--line)] px-4 py-4">
              <p className="text-sm text-stone">
                Questions facultatives — pour inspirer, jamais imposer :
              </p>
              <ul className="mt-3 space-y-2 text-[0.98rem]">
                {prompts.map((prompt) => (
                  <li key={prompt}>{prompt}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <div>
            <label htmlFor="content" className="field-label">
              Votre texte
            </label>
            <textarea
              id="content"
              className="field-textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              maxLength={CONTENT_MAX}
              required
              aria-describedby="content-count"
            />
            <p id="content-count" className="mt-2 text-sm text-stone">
              {content.trim().length} / {CONTENT_MAX} caractères
              {content.trim().length > 0 && content.trim().length < CONTENT_MIN
                ? ` (minimum ${CONTENT_MIN})`
                : ""}
            </p>
          </div>
        </fieldset>
      ) : null}

      {step === 5 ? (
        <fieldset className="space-y-4">
          <legend className="font-serif text-2xl">Contact facultatif</legend>
          <p className="text-[1.02rem] leading-relaxed text-stone">
            L&apos;adresse e-mail n&apos;est pas obligatoire. Elle ne sera pas
            affichée publiquement. Elle ne sera pas utilisée à des fins
            commerciales. Une personne anonyme peut participer sans fournir
            d&apos;adresse e-mail.
          </p>
          <div>
            <label htmlFor="email" className="field-label">
              Adresse e-mail (facultatif)
            </label>
            <input
              id="email"
              type="email"
              className="field-input"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              autoComplete="email"
              inputMode="email"
            />
          </div>
        </fieldset>
      ) : null}

      {step === 6 ? (
        <fieldset className="space-y-5">
          <legend className="font-serif text-2xl">Consentement</legend>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 accent-[var(--terracotta)]"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              required
            />
            <span className="text-[0.98rem] leading-relaxed">
              {CONSENT_TEXT}{" "}
              <Link href="/confidentialite" className="text-terracotta">
                Lire la politique
              </Link>
              .
            </span>
          </label>
          {turnstileSiteKey ? (
            <div>
              <p className="mb-3 text-sm text-stone">
                Vérification de sécurité :
              </p>
              <div id="turnstile-widget" />
            </div>
          ) : null}
        </fieldset>
      ) : null}

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Ne pas remplir</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {fieldError ? (
        <p className="error-text" role="alert">
          {fieldError}
        </p>
      ) : null}
      {error ? (
        <p className="error-text" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-3 pt-2">
        {step > 1 ? (
          <button type="button" className="btn btn-ghost" onClick={goBack}>
            Retour
          </button>
        ) : null}
        {step < 6 ? (
          <button type="button" className="btn" onClick={goNext}>
            Continuer
          </button>
        ) : (
          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? "Envoi en cours…" : "Envoyer mon histoire"}
          </button>
        )}
      </div>
    </form>
  );
}
