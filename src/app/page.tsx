import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FadeIn } from "@/components/ui/FadeIn";
import { CollectionStatusBanner } from "@/components/collection/CollectionStatus";
import { bookTexts } from "@/content/texts";
import { SITE } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="hero-stage" aria-labelledby="hero-title">
        <div className="hero-media" role="img" aria-label="Pièce silencieuse baignée d'une lumière de fin de journée, près d'une fenêtre." />
        <div className="hero-content page-shell">
          <FadeIn>
            <p className="eyebrow mb-4">Une initiative littéraire</p>
            <h1 id="hero-title" className="display-title max-w-3xl text-[clamp(2.8rem,8vw,5.4rem)]">
              {SITE.name}.
            </h1>
            <p className="mt-5 max-w-xl font-serif text-[clamp(1.25rem,3vw,1.7rem)] leading-snug text-[color-mix(in_srgb,var(--ink)_90%,transparent)]">
              Certaines histoires ne demandent qu&apos;à être racontées.
            </p>
            <div className="lede mt-8 max-w-2xl space-y-4">
              <p>
                Il y a des expériences que nous gardons pour nous. Des amours qui
                nous ont changés, des absences qui nous accompagnent, des
                promesses que nous n&apos;avons pas tenues, des départs que nous
                n&apos;avons jamais vraiment compris.
              </p>
              <p>
                <em>Nous qui cherchons encore</em> est un espace ouvert à celles
                et ceux qui souhaitent partager une expérience, un souvenir, une
                réflexion ou une histoire personnelle.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href="/participer">Partager une histoire</ButtonLink>
              <ButtonLink href="/lire" variant="ghost">
                Lire les textes
              </ButtonLink>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-pad" aria-labelledby="lire-title">
        <div className="page-shell">
          <FadeIn>
            <p className="eyebrow mb-3">Lecture</p>
            <h2 id="lire-title" className="display-title max-w-3xl text-[clamp(2rem,5vw,3.2rem)]">
              Avant de raconter, prenez le temps de lire.
            </h2>
            <p className="lede mt-5 max-w-2xl">
              Il y a des mots que l&apos;on écrit parce qu&apos;on ne sait plus où
              déposer ce qu&apos;on porte. Ces trois textes sont extraits de{" "}
              <em>Nous qui cherchons encore</em>. Ils ne racontent pas toutes les
              histoires. Peut-être feront-ils simplement écho à la vôtre.
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-0">
            {bookTexts.map((text, index) => (
              <FadeIn key={text.slug} delayMs={index * 80}>
                <article
                  className={`grid gap-4 border-t border-[color:var(--line)] py-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end ${
                    text.featured ? "md:py-12" : ""
                  }`}
                >
                  <div>
                    {text.featured ? (
                      <p className="eyebrow mb-3 text-terracotta">Texte mis en avant</p>
                    ) : null}
                    <h3
                      className={`font-serif leading-tight ${
                        text.featured
                          ? "text-[clamp(2rem,4.5vw,3rem)]"
                          : "text-[clamp(1.6rem,3.5vw,2.2rem)]"
                      }`}
                    >
                      {text.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-stone">{text.themeHint}</p>
                  </div>
                  <ButtonLink href={`/lire/${text.slug}`} variant="ghost">
                    Lire le texte
                  </ButtonLink>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[color:var(--line)] bg-[color-mix(in_srgb,var(--offwhite)_55%,transparent)] section-pad">
        <div className="page-shell max-w-3xl">
          <FadeIn>
            <h2 className="display-title text-[clamp(1.9rem,4vw,2.6rem)]">
              Pourquoi cet espace ?
            </h2>
            <div className="mt-6 space-y-4 text-[1.08rem] leading-relaxed">
              <p>
                Nous ne cherchons pas des écrivains. Nous ne cherchons pas des
                textes parfaits. Nous cherchons des paroles sincères.
              </p>
              <p>
                Il ne s&apos;agit pas de raconter pour être lu par le monde
                entier. Il s&apos;agit simplement de prendre le temps de mettre
                des mots sur ce que l&apos;on a vécu.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-pad" aria-labelledby="themes-title">
        <div className="page-shell">
          <FadeIn>
            <p className="eyebrow mb-3">Thèmes</p>
            <h2 id="themes-title" className="display-title text-[clamp(1.9rem,4vw,2.6rem)]">
              Ce qui nourrit la réflexion
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-12 md:grid-cols-2">
            <FadeIn>
              <h3 className="font-serif text-2xl">Les promesses et leurs ruines</h3>
              <ul className="mt-5 space-y-2 text-[1.02rem] text-[color-mix(in_srgb,var(--ink)_88%,transparent)]">
                <li>L&apos;amour et les relations.</li>
                <li>Le mariage et l&apos;engagement.</li>
                <li>La vie à deux.</li>
                <li>Les séparations et les divorces.</li>
                <li>La solitude après une relation.</li>
                <li>Ce qui demeure après l&apos;amour.</li>
              </ul>
            </FadeIn>
            <FadeIn delayMs={100}>
              <h3 className="font-serif text-2xl">Habiter ce qui reste</h3>
              <ul className="mt-5 space-y-2 text-[1.02rem] text-[color-mix(in_srgb,var(--ink)_88%,transparent)]">
                <li>Le temps et les regrets.</li>
                <li>La solitude.</li>
                <li>La mort et le deuil.</li>
                <li>Les souvenirs et les absences.</li>
                <li>La foi et le doute.</li>
                <li>L&apos;espoir et l&apos;acceptation.</li>
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-pad !pt-0" aria-labelledby="privacy-home">
        <div className="page-shell max-w-3xl">
          <FadeIn>
            <h2 id="privacy-home" className="display-title text-[clamp(1.9rem,4vw,2.6rem)]">
              Confidentialité
            </h2>
            <p className="mt-5 text-[1.08rem] leading-relaxed">
              Ce que vous partagez ici ne sera pas rendu public. Vos témoignages
              ne seront ni publiés, ni reproduits, ni intégrés au livre. Ils sont
              uniquement destinés à nourrir une réflexion personnelle et une
              inspiration littéraire.
            </p>
            <p className="mt-4">
              <Link href="/confidentialite" className="text-terracotta">
                Lire la politique de confidentialité
              </Link>
            </p>
            <div className="mt-8">
              <CollectionStatusBanner />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-pad border-t border-[color:var(--line)]">
        <div className="page-shell max-w-3xl text-center md:text-left">
          <FadeIn>
            <p className="font-serif text-[clamp(1.6rem,3.5vw,2.3rem)] leading-snug">
              Certaines histoires ne trouvent pas toujours leur place dans une
              conversation. Peut-être trouveront-elles ici un endroit où exister.
            </p>
            <div className="mt-8">
              <ButtonLink href="/participer">Partager une histoire</ButtonLink>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
