import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FadeIn } from "@/components/ui/FadeIn";
import { bookTexts } from "@/content/texts";

export const metadata: Metadata = {
  title: "Lire",
  description:
    "Lisez trois textes complets extraits de Nous qui cherchons encore, de Younouss Watt.",
};

export default function LireIndexPage() {
  return (
    <div className="section-pad">
      <div className="page-shell">
        <FadeIn>
          <p className="eyebrow mb-3">Extraits du livre</p>
          <h1 className="display-title max-w-3xl text-[clamp(2.4rem,6vw,4rem)]">
            Trois textes à lire sans précipitation.
          </h1>
          <p className="lede mt-6 max-w-2xl">
            Ces pages accueillent des extraits complets du manuscrit. Ils sont
            publics, choisis par l&apos;auteur. Ils ne se confondent pas avec les
            témoignages privés que vous pouvez déposer ailleurs sur ce site.
          </p>
        </FadeIn>

        <div className="mt-14 space-y-0">
          {bookTexts.map((text, index) => (
            <FadeIn key={text.slug} delayMs={index * 70}>
              <article
                className={`border-t border-[color:var(--line)] py-10 ${
                  text.featured ? "bg-[color-mix(in_srgb,var(--terracotta)_5%,transparent)] px-4 sm:px-8" : ""
                }`}
              >
                <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                  <div>
                    <p className="eyebrow mb-3">
                      Texte {text.order}
                      {text.featured ? " · Mis en avant" : ""}
                    </p>
                    <h2
                      className={`font-serif leading-tight ${
                        text.featured
                          ? "text-[clamp(2.1rem,5vw,3.4rem)]"
                          : "text-[clamp(1.8rem,4vw,2.6rem)]"
                      }`}
                    >
                      {text.title}
                    </h2>
                    <p className="mt-4 max-w-xl text-stone">{text.themeHint}</p>
                    {text.featured ? (
                      <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed">
                        Une adresse à quelqu&apos;un qui n&apos;est plus là —
                        non disparu de la vie, mais présent ailleurs. Ce texte
                        occupe une place centrale dans l&apos;expérience de
                        lecture proposée ici.
                      </p>
                    ) : null}
                  </div>
                  <ButtonLink href={`/lire/${text.slug}`}>Lire le texte</ButtonLink>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
