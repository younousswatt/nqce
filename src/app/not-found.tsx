import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <div className="section-pad">
      <div className="page-shell max-w-xl">
        <p className="eyebrow mb-3">Erreur 404</p>
        <h1 className="display-title text-[clamp(2.4rem,6vw,3.6rem)]">
          Cette page n&apos;existe pas.
        </h1>
        <p className="mt-5 text-[1.08rem] leading-relaxed text-stone">
          Le lien est peut-être ancien, incomplet, ou la page a été déplacée.
          Vous pouvez revenir à l&apos;accueil ou ouvrir les textes du livre.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <ButtonLink href="/">Accueil</ButtonLink>
          <ButtonLink href="/lire" variant="ghost">
            Lire
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
