"use client";

import { useEffect } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="section-pad">
      <div className="page-shell max-w-xl">
        <p className="eyebrow mb-3">Erreur</p>
        <h1 className="display-title text-4xl">Un problème est survenu.</h1>
        <p className="mt-4 text-stone">
          La page n&apos;a pas pu s&apos;afficher correctement. Vous pouvez
          réessayer ou revenir à l&apos;accueil.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn" onClick={reset}>
            Réessayer
          </button>
          <ButtonLink href="/" variant="ghost">
            Accueil
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
