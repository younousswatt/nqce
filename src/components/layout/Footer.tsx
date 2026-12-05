import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[color:var(--line)]">
      <div className="page-shell section-pad !py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="font-serif text-2xl text-ink">{SITE.name}</p>
            <p className="mt-3 max-w-md text-[0.95rem] text-stone">
              Un espace de lecture et de dépôt privé, porté par {SITE.author}.
              Les textes du livre sont publics. Vos témoignages restent privés.
            </p>
          </div>
          <div className="grid gap-3 text-[0.95rem]">
            <Link href="/lire" className="no-underline hover:text-terracotta">
              Lire les textes
            </Link>
            <Link href="/participer" className="no-underline hover:text-terracotta">
              Partager une histoire
            </Link>
            <Link href="/a-propos" className="no-underline hover:text-terracotta">
              À propos
            </Link>
            <Link href="/confidentialite" className="no-underline hover:text-terracotta">
              Confidentialité
            </Link>
            <a
              href={`mailto:${SITE.email}`}
              className="no-underline hover:text-terracotta"
            >
              {SITE.email}
            </a>
          </div>
        </div>
        <hr className="hairline my-8" />
        <p className="text-sm text-stone">
          © {new Date().getFullYear()} {SITE.author}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
