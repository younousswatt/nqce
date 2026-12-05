-- =============================================================================
-- Nous qui cherchons encore — schéma Supabase
-- Exécuter dans : Supabase → SQL Editor → New query
-- =============================================================================

create extension if not exists "pgcrypto";

create table if not exists public.contributions (
  id uuid primary key default gen_random_uuid(),
  identity text not null check (identity in ('anonymous', 'pseudonym', 'name')),
  display_name text null,
  topic text not null check (
    topic in (
      'amour',
      'mariage',
      'separation',
      'solitude',
      'temps',
      'deuil',
      'foi',
      'espoir',
      'autre'
    )
  ),
  format text not null check (
    format in (
      'temoignage',
      'lettre',
      'souvenir',
      'reflexion',
      'texte_libre'
    )
  ),
  content text not null check (
    char_length(content) >= 20 and char_length(content) <= 12000
  ),
  contact_email text null,
  consent boolean not null check (consent = true),
  created_at timestamptz not null default now(),
  constraint display_name_rules check (
    (
      identity = 'anonymous'
      and (display_name is null or btrim(display_name) = '')
    )
    or (
      identity in ('pseudonym', 'name')
      and display_name is not null
      and char_length(btrim(display_name)) >= 2
      and char_length(display_name) <= 80
    )
  ),
  constraint contact_email_format check (
    contact_email is null
    or contact_email ~* '^[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}$'
  )
);

create index if not exists contributions_created_at_idx
  on public.contributions (created_at desc);

create index if not exists contributions_topic_idx
  on public.contributions (topic);

comment on table public.contributions is
  'Témoignages privés — lecture réservée au responsable via le dashboard Supabase (service role / compte propriétaire).';

-- -----------------------------------------------------------------------------
-- Row Level Security
-- Les visiteurs anonymes (clé anon) ne peuvent ni lire, ni modifier, ni
-- supprimer. Les insertions publiques via la clé anon sont volontairement
-- désactivées : l'API Next.js utilise SUPABASE_SERVICE_ROLE_KEY côté serveur.
-- -----------------------------------------------------------------------------

alter table public.contributions enable row level security;

-- Supprimer d'éventuelles politiques précédentes (idempotent)
drop policy if exists "contributions_no_select" on public.contributions;
drop policy if exists "contributions_no_update" on public.contributions;
drop policy if exists "contributions_no_delete" on public.contributions;
drop policy if exists "contributions_no_insert_anon" on public.contributions;
drop policy if exists "Allow public insert" on public.contributions;
drop policy if exists "Public can insert contributions" on public.contributions;

-- Aucune politique SELECT / UPDATE / DELETE pour le rôle anon/authenticated.
-- Sans politique permissive, RLS bloque ces opérations pour ces rôles.
-- Le service_role contourne RLS (usage serveur uniquement).

-- Politique explicite de refus d'insert côté client (défense en profondeur)
create policy "contributions_no_insert_anon"
  on public.contributions
  for insert
  to anon, authenticated
  with check (false);

-- Vérifications utiles après exécution :
-- select * from pg_policies where tablename = 'contributions';
-- Essayez avec la clé anon : select / insert doivent échouer.
