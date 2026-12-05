import type { Metadata } from "next";
import { CollectionStatusBanner } from "@/components/collection/CollectionStatus";
import { ContributionForm } from "@/components/form/ContributionForm";
import { FadeIn } from "@/components/ui/FadeIn";
import { getPublicCollectionInfo } from "@/lib/collection";
import { isTurnstileEnabled } from "@/lib/turnstile";

export const metadata: Metadata = {
  title: "Participer",
  description:
    "Déposez en privé une expérience, un souvenir ou une histoire personnelle. Les contributions ne sont pas publiées.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ParticiperPage() {
  const info = getPublicCollectionInfo();
  const collectionOpen = info.configured && info.isOpen;
  let message: string | undefined;

  if (!info.configured) {
    message =
      "La période de collecte n'est pas encore configurée. Merci de revenir plus tard.";
  } else if (info.notYetOpen) {
    message =
      "La collecte n'a pas encore commencé. Merci de revenir à la date d'ouverture.";
  } else if (info.closed) {
    message =
      "La première collecte est terminée. Les nouvelles contributions ne sont plus acceptées pour le moment.";
  }

  return (
    <div className="section-pad">
      <div className="page-shell grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <FadeIn>
          <p className="eyebrow mb-3">Contribution privée</p>
          <h1 className="display-title text-[clamp(2.3rem,5vw,3.6rem)]">
            Partager une histoire
          </h1>
          <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed">
            <p>
              Cet espace n&apos;est pas une tribune publique. Ce que vous
              écrivez ici reste privé : il ne sera ni publié, ni reproduit, ni
              intégré au livre.
            </p>
            <p>
              Vous n&apos;avez pas besoin d&apos;écrire comme un auteur. Une
              phrase sincère suffit parfois mieux qu&apos;un texte parfait.
            </p>
          </div>
          <div className="mt-8">
            <CollectionStatusBanner />
          </div>
        </FadeIn>

        <FadeIn delayMs={80}>
          <ContributionForm
            collectionOpen={collectionOpen}
            collectionMessage={message}
            turnstileSiteKey={
              isTurnstileEnabled()
                ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
                : undefined
            }
          />
        </FadeIn>
      </div>
    </div>
  );
}
