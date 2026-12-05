import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FadeIn } from "@/components/ui/FadeIn";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Présentation de l'initiative littéraire Nous qui cherchons encore, portée par Younouss Watt.",
};

export default function AboutPage() {
  return (
    <div className="section-pad">
      <div className="page-shell max-w-3xl">
        <FadeIn>
          <p className="eyebrow mb-3">L&apos;initiative</p>
          <h1 className="display-title text-[clamp(2.4rem,6vw,3.8rem)]">
            À propos
          </h1>
          <div className="mt-8 space-y-5 text-[1.08rem] leading-relaxed">
            <p>
              <em>{SITE.name}</em> est à la fois le titre d&apos;un livre et
              celui d&apos;une initiative littéraire portée par{" "}
              <strong>{SITE.author}</strong>.
            </p>
            <p>
              Cette démarche est née de l&apos;envie de poursuivre une réflexion
              littéraire autour de ce que nous vivons, de ce que nous perdons,
              de ce que nous gardons et de ce que nous n&apos;arrivons pas
              toujours à comprendre.
            </p>
            <p>
              Certaines expériences restent longtemps enfermées en nous. Des
              histoires d&apos;amour, des promesses, des séparations, des
              regrets, des deuils, des doutes, des souvenirs et des questions
              que nous n&apos;avons jamais vraiment osé formuler.
            </p>
            <p>
              Ici, chacun peut déposer librement une expérience, un souvenir,
              une réflexion ou une histoire personnelle. Il ne s&apos;agit pas
              de chercher des écrivains professionnels, ni des textes parfaits :
              il s&apos;agit de recueillir des paroles sincères.
            </p>
            <p>
              Les contributions servent exclusivement à nourrir la réflexion
              personnelle et l&apos;inspiration littéraire de l&apos;auteur.
              Elles ne sont ni publiées, ni reproduites, ni citées, ni
              redistribuées, ni intégrées au livre ou à une autre œuvre. Les
              contributeurs conservent leurs droits sur leurs textes.
            </p>
            <p>
              Ce projet est volontaire, personnel et privé. Il n&apos;est pas
              porté par une équipe éditoriale ni par une organisation. Il est
              conduit par {SITE.author}, auteur de{" "}
              <em>{SITE.name}</em>.
            </p>
            <p>
              Sur ce site, deux types de contenus coexistent sans se confondre :
              les textes du livre, volontairement rendus publics ; et les
              témoignages des visiteurs, strictement privés, accessibles
              uniquement au responsable du projet.
            </p>
          </div>
          <p className="mt-8 text-stone">
            Contact :{" "}
            <a href={`mailto:${SITE.email}`} className="text-terracotta">
              {SITE.email}
            </a>
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/participer">Partager une histoire</ButtonLink>
            <ButtonLink href="/confidentialite" variant="ghost">
              Confidentialité
            </ButtonLink>
          </div>
          <p className="mt-8 text-sm text-stone">
            Pour en savoir plus sur le traitement des données, consultez la{" "}
            <Link href="/confidentialite">politique de confidentialité</Link>.
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
