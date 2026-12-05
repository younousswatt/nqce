import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Merci",
  description: "Votre contribution a bien été reçue. Elle restera privée.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MerciPage() {
  return (
    <div className="section-pad">
      <div className="page-shell max-w-2xl">
        <FadeIn>
          <p className="eyebrow mb-3">Confirmation</p>
          <h1 className="display-title text-[clamp(2.4rem,6vw,3.8rem)]">
            Votre histoire a bien été reçue.
          </h1>
          <p className="mt-6 text-[1.15rem] leading-relaxed">
            Merci d&apos;avoir pris le temps de la déposer ici. Elle restera
            privée.
          </p>
          <p className="mt-4 text-stone">
            Aucun extrait de votre texte n&apos;est affiché sur cette page. Aucune
            contribution n&apos;est publiée sur ce site.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/lire">Continuer à lire</ButtonLink>
            <ButtonLink href="/" variant="ghost">
              Retour à l&apos;accueil
            </ButtonLink>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
