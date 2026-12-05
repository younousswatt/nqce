import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FadeIn } from "@/components/ui/FadeIn";
import {
  bookTexts,
  getAdjacentTexts,
  getTextBySlug,
} from "@/content/texts";
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return bookTexts.map((text) => ({ slug: text.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const text = getTextBySlug(slug);
  if (!text) return { title: "Texte introuvable" };
  return {
    title: text.title,
    description: `${text.title} — extrait intégral de Nous qui cherchons encore, de Younouss Watt. ${text.themeHint}`,
    openGraph: {
      title: `${text.title} — Nous qui cherchons encore`,
      description: text.themeHint,
      type: "article",
    },
  };
}

export default async function ReadingPage({ params }: Props) {
  const { slug } = await params;
  const text = getTextBySlug(slug);
  if (!text) notFound();

  const { prev, next } = getAdjacentTexts(slug);

  return (
    <article className="section-pad !pt-10">
      <div className="page-shell">
        <FadeIn>
          <nav aria-label="Fil d'Ariane" className="mb-10 text-sm text-stone">
            <Link href="/" className="no-underline hover:text-terracotta">
              Accueil
            </Link>
            <span aria-hidden className="mx-2">
              /
            </span>
            <Link href="/lire" className="no-underline hover:text-terracotta">
              Lire
            </Link>
            <span aria-hidden className="mx-2">
              /
            </span>
            <span className="text-ink">{text.title}</span>
          </nav>
        </FadeIn>

        <header className={`mx-auto prose-measure ${text.featured ? "mb-14" : "mb-12"}`}>
          <FadeIn>
            <p className="eyebrow mb-4">
              Extrait {text.order} sur {bookTexts.length}
              {text.featured ? " · Place importante" : ""}
            </p>
            <h1
              className={`display-title ${
                text.featured
                  ? "text-[clamp(2.6rem,7vw,4.4rem)]"
                  : "text-[clamp(2.3rem,6vw,3.8rem)]"
              }`}
            >
              {text.title}
            </h1>
            <p className="mt-5 text-stone">{text.themeHint}</p>
          </FadeIn>
        </header>

        <div className="mx-auto prose-measure reading-body">
          {text.paragraphs.map((paragraph, index) => (
            <FadeIn key={index} delayMs={Math.min(index * 40, 240)}>
              <p>{paragraph}</p>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <p className="mx-auto prose-measure mt-10 text-sm italic text-stone">
            Extrait de <em>Nous qui cherchons encore</em>, de Younouss Watt. Tous
            droits réservés.
          </p>
        </FadeIn>

        <FadeIn>
          <nav
            aria-label="Navigation entre les textes"
            className="mx-auto mt-14 grid max-w-3xl gap-4 border-y border-[color:var(--line)] py-8 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/lire/${prev.slug}`}
                className="group flex items-start gap-3 no-underline"
              >
                <ArrowLeft className="mt-1 shrink-0 text-stone transition group-hover:text-terracotta" size={18} aria-hidden />
                <span>
                  <span className="block text-sm text-stone">Texte précédent</span>
                  <span className="font-serif text-xl group-hover:text-terracotta">
                    {prev.title}
                  </span>
                </span>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link
                href={`/lire/${next.slug}`}
                className="group flex items-start justify-end gap-3 text-right no-underline"
              >
                <span>
                  <span className="block text-sm text-stone">Texte suivant</span>
                  <span className="font-serif text-xl group-hover:text-terracotta">
                    {next.title}
                  </span>
                </span>
                <ArrowRight className="mt-1 shrink-0 text-stone transition group-hover:text-terracotta" size={18} aria-hidden />
              </Link>
            ) : null}
          </nav>
        </FadeIn>

        <section className="mx-auto mt-16 max-w-2xl">
          <FadeIn>
            <div className="space-y-4 text-[1.08rem] leading-relaxed">
              <p>
                Peut-être que vous vous êtes reconnu dans quelques lignes.
                Peut-être qu&apos;une histoire vous est revenue, un visage, une
                nuit, une parole que vous n&apos;avez jamais prononcée.
              </p>
              <p>
                Vous n&apos;avez pas besoin d&apos;écrire comme un auteur. Vous
                n&apos;avez même pas besoin de savoir par où commencer.
              </p>
              <p>Vous pouvez simplement raconter.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/participer">Partager une histoire</ButtonLink>
              <ButtonLink href="/" variant="ghost">
                Retour à l&apos;accueil
              </ButtonLink>
            </div>
          </FadeIn>
        </section>
      </div>
    </article>
  );
}
