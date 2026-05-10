# temtra.ma

Site officiel de **Temtra**, transporteur national basé à Casablanca.

## Stack

- **Next.js 16** (App Router, React 19)
- **TypeScript** + **Tailwind CSS 4**
- **next-intl** — i18n FR / AR (RTL) / EN
- **Supabase** — stockage des demandes de devis et messages de contact
- **react-hook-form** + **zod** — formulaires validés
- **lucide-react** — icônes

## Démarrer

```bash
npm install
cp .env.example .env.local   # renseigne tes clés Supabase
npm run dev
```

Le site est servi sur http://localhost:3000 et redirige automatiquement vers la langue détectée (`fr` par défaut).

## Configuration Supabase

1. Crée un projet sur https://supabase.com.
2. Dans le SQL editor, exécute le contenu de `supabase/migrations/0001_init.sql`.
3. Récupère **Project URL** et **service_role key** dans Settings → API, et renseigne `.env.local` :

```
SUPABASE_URL=https://xxxxxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

La clé `service_role` ne doit **jamais** être exposée côté client. Elle n'est utilisée que dans les routes API (`src/app/api/*`).

Sans configuration Supabase, les formulaires fonctionnent quand même (les soumissions sont loguées côté serveur uniquement).

## Coordonnées à personnaliser

Les coordonnées de contact (téléphone, WhatsApp, email, adresse, horaires) sont centralisées dans `src/lib/utils.ts` (constante `SITE`). Remplace les valeurs par défaut par les vraies coordonnées de Temtra.

## Structure

```
src/
  app/
    [locale]/          # toutes les pages publiques par langue
      page.tsx         # accueil
      services/
      fleet/
      coverage/
      about/
      contact/
      quote/
    api/
      contact/route.ts # POST -> contact_messages
      quote/route.ts   # POST -> quote_requests
  components/
    layout/            # header, footer, language switcher, WhatsApp button
    sections/          # hero, stats, services, why, cta, page-header
    forms/             # contact-form, quote-form
    ui/                # button, container, logo
  i18n/                # config next-intl
  lib/                 # utils, client Supabase
messages/              # fr.json, ar.json, en.json
supabase/migrations/   # schéma SQL
```

## Déploiement

Recommandé : **Vercel**. Configurer les variables d'environnement `SUPABASE_URL` et `SUPABASE_SERVICE_ROLE_KEY` dans le projet Vercel, puis pointer le domaine `temtra.ma`.
