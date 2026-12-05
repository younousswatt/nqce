import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";
import { getRetentionMonths } from "@/lib/form-options";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité de Nous qui cherchons encore : finalités, données collectées, droits et mesures de sécurité.",
};

const UPDATED_AT = "5 décembre 2026";

export default function PrivacyPage() {
  const retentionMonths = getRetentionMonths();

  return (
    <div className="section-pad">
      <div className="page-shell max-w-3xl">
        <FadeIn>
          <p className="eyebrow mb-3">Données personnelles</p>
          <h1 className="display-title text-[clamp(2.2rem,5vw,3.4rem)]">
            Politique de confidentialité
          </h1>
          <p className="mt-4 text-stone">Dernière mise à jour : {UPDATED_AT}.</p>

          <div className="mt-10 space-y-10 text-[1.02rem] leading-relaxed">
            <section>
              <h2 className="font-serif text-2xl">1. Objet</h2>
              <p className="mt-3">
                La présente politique explique comment le site{" "}
                <em>{SITE.name}</em> traite les données personnelles dans le
                cadre d&apos;une collecte privée de contributions littéraires.
                Elle vise à informer clairement les personnes concernées, en
                lien avec le fonctionnement réel du site.
              </p>
              <p className="mt-3">
                Cette page ne constitue pas un avis juridique personnalisé. Elle
                distingue, autant que possible, les obligations légales
                applicables au Sénégal des bonnes pratiques mises en œuvre sur
                ce projet.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl">2. Responsable du traitement</h2>
              <p className="mt-3">
                Le responsable du traitement est{" "}
                <strong>{SITE.author}</strong>, auteur et porteur du projet{" "}
                <em>{SITE.name}</em>.
              </p>
              <p className="mt-3">
                Contact :{" "}
                <a href={`mailto:${SITE.email}`} className="text-terracotta">
                  {SITE.email}
                </a>
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl">
                3. Cadre légal de référence (Sénégal)
              </h2>
              <p className="mt-3">
                Au Sénégal, la protection des données à caractère personnel est
                notamment encadrée par la{" "}
                <strong>
                  loi n° 2008-12 du 25 janvier 2008
                </strong>{" "}
                et son décret d&apos;application n° 2008-721 du 30 juin 2008.
                La Commission de Protection des Données Personnelles (CDP) est
                l&apos;autorité administrative indépendante chargée de veiller
                au respect de ce cadre.
              </p>
              <p className="mt-3">
                D&apos;après les textes et ressources officielles consultés
                (notamment cdp.sn), les principes suivants sont particulièrement
                pertinents pour ce site :
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  information des personnes lors de la collecte (identité du
                  responsable, finalités, catégories de données, destinataires,
                  durée, droits, transferts éventuels) ;
                </li>
                <li>
                  droits d&apos;accès, de rectification, de suppression et
                  d&apos;opposition pour motifs légitimes ;
                </li>
                <li>
                  formalités préalables auprès de la CDP pour certains
                  traitements (en principe déclaration ; parfois autorisation
                  selon la nature des données) ;
                </li>
                <li>
                  information préalable de la CDP avant certains transferts de
                  données vers un pays tiers ;
                </li>
                <li>
                  obligations de sécurité, de confidentialité et de conservation
                  limitée à ce qui est nécessaire.
                </li>
              </ul>
              <p className="mt-3">
                <strong>Important :</strong> la présente politique ne prétend
                pas qu&apos;une déclaration, une autorisation, une certification
                ou une validation CDP a déjà été obtenue. Ces démarches doivent
                être vérifiées et accomplies par le responsable du traitement
                avant ou selon le calendrier de mise en ligne.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl">4. Finalités de la collecte</h2>
              <p className="mt-3">Les données sont collectées pour :</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  recevoir et conserver des contributions écrites destinées
                  exclusivement à nourrir la réflexion personnelle et
                  l&apos;inspiration littéraire de {SITE.author} ;
                </li>
                <li>
                  éventuellement permettre un échange si une adresse e-mail a
                  été fournie volontairement ;
                </li>
                <li>
                  assurer la sécurité du service (lutte contre les abus, le spam
                  et les soumissions automatisées) ;
                </li>
                <li>
                  garantir le fonctionnement technique du site (hébergement,
                  journaux techniques nécessaires).
                </li>
              </ul>
              <p className="mt-3">
                Les contributions ne sont{" "}
                <strong>
                  ni publiées, ni reproduites, ni citées, ni redistribuées, ni
                  intégrées au livre ou à une autre œuvre
                </strong>
                . Elles ne sont pas utilisées à des fins commerciales, de
                publicité ciblée ou de revente.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl">
                5. Données collectées via le formulaire
              </h2>
              <p className="mt-3">Selon vos choix, le formulaire peut collecter :</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  le mode d&apos;identité choisi : anonyme, pseudonyme ou nom ;
                </li>
                <li>
                  un nom ou un pseudonyme affiché, uniquement si vous le
                  choisissez ;
                </li>
                <li>le thème et la forme d&apos;expression sélectionnés ;</li>
                <li>le contenu de votre contribution ;</li>
                <li>
                  une adresse e-mail facultative, si vous souhaitez permettre un
                  éventuel échange ;
                </li>
                <li>
                  la confirmation de votre consentement et la date/heure
                  d&apos;enregistrement technique.
                </li>
              </ul>
              <p className="mt-3">
                Aucun téléchargement de fichier n&apos;est proposé. Aucune pièce
                d&apos;identité n&apos;est demandée lors de la contribution.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl">
                6. Anonymat déclaré et anonymat technique
              </h2>
              <p className="mt-3">
                Vous pouvez contribuer sans indiquer de nom et sans fournir
                d&apos;adresse e-mail. Dans ce cas, votre contribution est
                traitée comme{" "}
                <strong>anonyme au sens déclaratif</strong> : aucun nom ni
                e-mail n&apos;est associé à votre texte dans la base.
              </p>
              <p className="mt-3">
                Cela ne signifie pas un{" "}
                <strong>anonymat technique absolu</strong>. Selon la
                configuration des prestataires d&apos;hébergement et de sécurité,
                des données techniques (par exemple adresses IP dans des
                journaux, identifiants de requête, horodatages, signaux
                anti-abus) peuvent exister temporairement. Ces éléments ne sont
                pas affichés publiquement et ne sont pas destinés à identifier
                les contributeurs dans le contenu éditorial du site.
              </p>
              <p className="mt-3">
                En conséquence, ce site ne promet pas qu&apos;une personne soit
                totalement impossible à identifier dans toutes les couches
                techniques de l&apos;infrastructure.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl">
                7. Caractère obligatoire ou facultatif
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  Obligatoires pour envoyer une contribution : mode
                  d&apos;identité, thème, forme, contenu, consentement.
                </li>
                <li>
                  Obligatoire si vous choisissez un pseudonyme ou un nom : le
                  libellé correspondant.
                </li>
                <li>Facultatif : adresse e-mail.</li>
              </ul>
              <p className="mt-3">
                Sans consentement, aucune contribution n&apos;est enregistrée.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl">8. Destinataires</h2>
              <p className="mt-3">
                Les contributions sont destinées uniquement à {SITE.author}.
                Elles ne sont pas accessibles aux autres visiteurs. Aucun
                tableau de bord public des témoignages n&apos;existe.
              </p>
              <p className="mt-3">
                Des prestataires techniques peuvent traiter des données en
                tant que sous-traitants ou fournisseurs d&apos;infrastructure,
                dans la limite nécessaire au fonctionnement du service :
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong>Vercel</strong> : hébergement du site et exécution des
                  fonctions serveur ;
                </li>
                <li>
                  <strong>Supabase</strong> : base de données PostgreSQL pour
                  l&apos;enregistrement des contributions ;
                </li>
                <li>
                  éventuellement <strong>Cloudflare Turnstile</strong>, si cette
                  protection anti-bots est activée.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl">
                9. Transferts hors du Sénégal
              </h2>
              <p className="mt-3">
                Le site est conçu pour être hébergé sur des infrastructures
                cloud (notamment Vercel et Supabase) susceptibles de stocker ou
                traiter des données en dehors du Sénégal, selon la région
                choisie lors de la configuration.
              </p>
              <p className="mt-3">
                Au regard de la loi n° 2008-12, un transfert vers un pays tiers
                implique en principe une attention particulière : niveau de
                protection, information préalable de la CDP, et le cas échéant
                consentement ou autres bases prévues par les textes.{" "}
                <strong>
                  Aucune affirmation de conformité CDP n&apos;est faite ici
                </strong>
                ; le responsable du traitement doit valider la région
                d&apos;hébergement et les formalités applicables avant le
                lancement.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl">10. Durée de conservation</h2>
              <p className="mt-3">
                Les contributions sont conservées pour une durée configurable,
                actuellement prévue pour{" "}
                <strong>{retentionMonths} mois</strong> à compter de leur
                réception, sauf demande de suppression antérieure ou obligation
                légale contraire.
              </p>
              <p className="mt-3">
                <strong>
                  Aucune suppression automatique n&apos;est implémentée à ce
                  stade
                </strong>
                . La durée indiquée est une règle de gestion que le responsable
                du traitement s&apos;engage à appliquer manuellement (revue
                périodique et suppression à l&apos;expiration ou sur demande).
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl">
                11. Vos droits et demandes de suppression
              </h2>
              <p className="mt-3">
                Sous réserve de justifier de votre identité lorsque cela est
                nécessaire pour éviter une suppression abusive, vous pouvez
                demander :
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>l&apos;accès aux données vous concernant ;</li>
                <li>la rectification de données inexactes ;</li>
                <li>la suppression de votre contribution ;</li>
                <li>
                  l&apos;opposition, pour motifs légitimes, à tout ou partie du
                  traitement.
                </li>
              </ul>
              <p className="mt-3">
                Pour exercer ces droits, écrivez à{" "}
                <a href={`mailto:${SITE.email}`} className="text-terracotta">
                  {SITE.email}
                </a>{" "}
                en précisant l&apos;objet de votre demande. Si vous aviez fourni
                une adresse e-mail ou un nom/pseudonyme, indiquez-les afin de
                faciliter la recherche. Si vous étiez anonyme, fournissez tout
                élément raisonnable permettant d&apos;identifier la contribution
                concernée (période approximative, thème, extrait non sensible
                suffisant pour la retrouver).
              </p>
              <p className="mt-3">
                Le responsable s&apos;efforce de répondre dans un délai
                raisonnable, en s&apos;inspirant de la pratique d&apos;un mois
                mentionnée dans les ressources CDP pour certaines demandes de
                rectification/suppression. Il n&apos;existe pas de portail
                d&apos;auto-suppression en ligne fictif : les demandes sont
                traitées manuellement.
              </p>
              <p className="mt-3">
                Vous pouvez également contacter la CDP pour toute question
                relative à vos droits : Complexe SICAP, Point E, 1er étage,
                Immeuble A, Avenue Cheikh Anta Diop x Canal IV, Dakar, Sénégal ;
                tél. +221 33 859 70 30 ; site{" "}
                <a
                  href="https://cdp.sn"
                  className="text-terracotta"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  cdp.sn
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl">12. Sécurité</h2>
              <p className="mt-3">
                Des mesures techniques et organisationnelles sont mises en place
                pour réduire les risques d&apos;accès non autorisé, notamment :
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  enregistrement des contributions via une API serveur, sans
                  exposition de la clé d&apos;administration au navigateur ;
                </li>
                <li>
                  politiques Row Level Security (RLS) sur Supabase visant à
                  empêcher la lecture, la modification ou la suppression
                  publiques des contributions ;
                </li>
                <li>
                  validation des données côté serveur, limitation de longueur,
                  honeypot anti-spam, limitation du rythme de soumission ;
                </li>
                <li>
                  possibilité d&apos;activer Cloudflare Turnstile (offre
                  gratuite) comme protection complémentaire.
                </li>
              </ul>
              <p className="mt-3">
                Aucun système n&apos;est infaillible. En cas d&apos;incident
                susceptible d&apos;affecter vos données, le responsable
                s&apos;efforcera d&apos;évaluer la situation et de prendre des
                mesures appropriées.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl">
                13. Cookies, journaux et données automatiques
              </h2>
              <p className="mt-3">
                Le site ne dépose pas de cookies publicitaires. Des cookies ou
                technologies similaires peuvent toutefois être utilisés par
                l&apos;infrastructure (hébergeur, protection anti-bots) pour des
                besoins techniques de sécurité ou de fonctionnement.
              </p>
              <p className="mt-3">
                Les journaux techniques des prestataires peuvent contenir des
                informations telles que l&apos;adresse IP, l&apos;horodatage, le
                type de navigateur ou des métadonnées de requête. Ces éléments
                ne sont pas utilisés pour publier vos contributions.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl">
                14. Distinction avec les textes du livre
              </h2>
              <p className="mt-3">
                Les extraits du livre affichés sur les pages de lecture sont des
                contenus choisis et publiés volontairement par l&apos;auteur.
                Ils ne doivent pas être confondus avec les témoignages privés
                déposés via le formulaire.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl">15. Contact</h2>
              <p className="mt-3">
                Pour toute question relative à cette politique ou à vos données :
              </p>
              <p className="mt-3">
                {SITE.author}
                <br />
                <a href={`mailto:${SITE.email}`} className="text-terracotta">
                  {SITE.email}
                </a>
              </p>
              <p className="mt-6 text-sm text-stone">
                Voir aussi la page{" "}
                <Link href="/a-propos">À propos</Link> et le formulaire{" "}
                <Link href="/participer">Participer</Link>.
              </p>
            </section>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
