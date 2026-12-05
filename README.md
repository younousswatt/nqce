# Nous qui cherchons encore

Site littéraire pour le projet **Nous qui cherchons encore**, porté par **Younouss Watt**.

Ce dépôt contient une application Next.js complète : pages de lecture des textes publics du livre, formulaire de contribution privée, API sécurisée, schéma Supabase avec RLS, politique de confidentialité et documentation de déploiement.

## Distinction importante

| Contenu | Statut |
| --- | --- |
| Textes du livre (`/lire/...`) | Publics, choisis par l’auteur |
| Témoignages du formulaire | **Strictement privés**, non publiés, non intégrés au livre |

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS 4 + CSS éditorial personnalisé
- Supabase (PostgreSQL + RLS)
- Zod (validation)
- Lucide React (icônes)
- Déploiement prévu sur Vercel (offre gratuite)

## Prérequis

- Node.js 20+
- Compte [Supabase](https://supabase.com) (gratuit)
- Compte [Vercel](https://vercel.com) (gratuit)
- Optionnel : [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) (gratuit)

## Installation locale

```bash
npm install
cp .env.example .env.local
```

Renseignez au minimum dans `.env.local` :

1. `COLLECTION_OPENS_AT` — date d’ouverture ISO 8601
2. `COLLECTION_DURATION_DAYS` — durée (défaut `30`)
3. Les trois variables Supabase

Puis :

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Où configurer la date de collecte

**Fichier :** `.env.local` (local) ou variables d’environnement Vercel (production).

```env
COLLECTION_OPENS_AT=2026-12-10T00:00:00.000Z
COLLECTION_DURATION_DAYS=30
```

- La fermeture est calculée automatiquement : ouverture + durée.
- Le **serveur** refuse toute insertion hors période (`src/lib/collection.ts` + `src/app/api/contributions/route.ts`).
- L’interface affiche aussi l’état, mais la vérification navigateur seule ne suffit jamais.

## Configuration Supabase

1. Créez un projet Supabase.
2. Ouvrez **SQL Editor** et exécutez entièrement `supabase/schema.sql`.
3. Dans **Project Settings → API**, copiez :
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` `public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` → `SUPABASE_SERVICE_ROLE_KEY` (**secret serveur uniquement**)
4. Vérifiez que RLS est actif sur `contributions`.
5. Ne placez jamais `service_role` dans une variable `NEXT_PUBLIC_*`.

### Consulter les contributions (privé)

1. Connectez-vous à votre projet Supabase.
2. Allez dans **Table Editor → contributions**.
3. Ou utilisez le SQL Editor (`select * from contributions order by created_at desc;`).

Seul le propriétaire du projet (ou un accès admin Supabase) peut lire ces lignes. Les visiteurs ne le peuvent pas via le site.

### Traiter une demande de suppression

1. Recevez la demande sur `wattyounouss6@gmail.com`.
2. Identifiez la ligne (e-mail, nom/pseudonyme, période, thème, indice fourni).
3. Supprimez-la manuellement dans Supabase.
4. Confirmez au demandeur par e-mail.
5. Aucune auto-suppression n’est implémentée : ne promettez pas le contraire.

## Déploiement Vercel

1. Poussez le dépôt vers GitHub/GitLab/Bitbucket, ou importez le dossier dans Vercel.
2. Créez un projet Vercel → Framework : Next.js.
3. Ajoutez les variables d’environnement (mêmes clés que `.env.example`).
4. Définissez `NEXT_PUBLIC_SITE_URL=https://votre-projet.vercel.app`.
5. Déployez.
6. Testez `/participer` puis vérifiez l’apparition d’une ligne dans Supabase.

Ce README **ne prétend pas** que le site a déjà été déployé sur votre compte Vercel.

## Structure utile

```text
src/app/                  # Pages et API
src/components/           # UI, formulaire, layout
src/content/texts.ts      # Textes intégraux du manuscrit
src/lib/                  # validation, collecte, supabase, rate-limit
supabase/schema.sql       # Table + RLS
docs/RAPPORT-TESTS.md     # Rapport de tests
docs/DECISIONS-AVANT-LANCEMENT.md
```

## Scripts

```bash
npm run dev      # développement
npm run build    # compilation production
npm run start    # serveur production local
npm run lint     # ESLint
```

## Sécurité (résumé)

- Insertions uniquement via `/api/contributions` (service role côté serveur)
- RLS : pas de SELECT / UPDATE / DELETE publics ; insert anon refusé
- Validation Zod + contraintes SQL
- Honeypot + rate limit IP
- Turnstile optionnel
- Blocage serveur hors période de collecte

## Limites des offres gratuites (à connaître)

- **Vercel Hobby** : bande passante et invocations serverless limitées ; suffisant pour un site littéraire à trafic modéré.
- **Supabase Free** : pause possible après inactivité sur certains plans/historiques ; quota de stockage/API limité.
- **Turnstile** : gratuit dans les conditions Cloudflare en vigueur.

## Textes du livre

Les trois textes intégraux sont dans `src/content/texts.ts`, alignés sur le manuscrit *Nous qui cherchons encore* (document Word source utilisé pour vérification).

## Licence du code

Code du site : usage du projet par Younouss Watt.  
Textes littéraires : tous droits réservés — Younouss Watt.
