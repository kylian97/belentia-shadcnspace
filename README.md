# Belentia — shadcn/ui + shadcnspace experiment

Test radical d'une refonte du site Belentia avec **Next.js 16 + Tailwind v4 + shadcn/ui (base-nova) + blocs shadcnspace**. Dossier indépendant du repo Laravel `belentia-site-officiel` — rien n'a été touché côté production.

## Lancer

```bash
npm install
npm run dev
# → http://localhost:3000
```

Build production :

```bash
npm run build
npm start
```

## Stack

- **Next.js 16.2** (Turbopack par défaut, async params, ESLint flat config)
- **React 19.2**
- **Tailwind v4** (CSS variables OKLCH, theme indigo Belentia)
- **shadcn/ui base-nova** (CLI 4.x, registry namespace, `@base-ui/react` primitives)
- **shadcnspace** (registry tierce via CLI standard shadcn)
- **motion** (ex-Framer Motion — paquet renommé)
- **lucide-react** (icônes)
- Polices : Inter (body), Instrument Serif (display italic), JetBrains Mono (numeric/labels)

## Qu'est-ce que shadcnspace ?

[shadcnspace.com](https://shadcnspace.com) est une **registry tierce** de blocs et composants compatibles shadcn/ui. Pas une marketplace ni un fork — leur CLI passe par `npx shadcn@latest add` standard, juste avec un namespace personnalisé.

**Inventaire annoncé :** 323+ blocs, 241+ composants, 9 templates. Mix freemium :
- **Free (MIT)** : généralement les versions `-01` et `-02` de chaque catégorie.
- **Pro** : versions suivantes derrière un paywall ("All Access Pass").

### Configuration de la registry

Ajouter dans `components.json` :

```json
{
  "registries": {
    "@shadcnspace": "https://shadcnspace.com/r/{name}.json"
  }
}
```

Pas besoin de license key pour les blocs gratuits — le JSON est directement servi en clair sur leur CDN.

### CLI d'installation d'un bloc

```bash
npx shadcn@latest add @shadcnspace/hero-01
npx shadcn@latest add @shadcnspace/navbar-01 @shadcnspace/footer-02
```

Chaque bloc apporte ses sous-composants, ses dépendances UI shadcn (auto-installées) et ses dépendances npm (motion, @iconify/react, etc.).

### MCP server shadcnspace

Ils proposent aussi un MCP server (`/listBlocks`, `/listComponents`, `/search`, `/create-ui`) — non utilisé ici, le CLI suffit pour ce POC.

### Status des codes registry observés

En testant les blocs un par un sur `https://shadcnspace.com/r/{name}.json` :

| Code | Signification | Exemples observés |
|------|---------------|-------------------|
| `200` | Bloc gratuit, JSON complet servi | `hero-01`, `navbar-01`, `feature-01..02`, `testimonial-01..02`, `pricing-01..02`, `faq-01`, `cta-01..02`, `services-01..02`, `logo-cloud-01`, `footer-01..02`, `contact-01`, `newsletter-01` |
| `403` | Bloc Pro derrière paywall | `feature-03..12`, `pricing-03+`, `faq-02+`, `cta-03+`, `services-03+`, etc. |
| `404` | Bloc inexistant en gratuit | `stats-01`, `about-01`, `bento-grid-01`, `industries-01`, `process-01`, `how-it-works-01` |
| `500` | Bug serveur shadcnspace | `testimonials-01` (le bon nom est `testimonial-01`, singulier) |

## Blocs shadcnspace effectivement installés

17 blocs récupérés via CLI, archivés dans `components/shadcn-space/blocks/` :

- **Layout** : `hero-01`, `navbar-01`, `footer-01`, `footer-02`
- **Marketing** : `feature-01`, `feature-02`, `services-01`, `services-02`, `pricing-01`, `pricing-02`, `testimonial-01`, `testimonial-02`, `faq-01`, `cta-01`, `cta-02`, `logo-cloud-01`, `contact-01`

Les pages de preview de chaque bloc sont accessibles en dev : `/hero-01`, `/navbar-01`, `/pricing-01`, etc.

## Sections custom (fallback)

shadcnspace ne propose pas en gratuit `stats`, `process`, `use-cases`, `why-us`. Ces sections-là sont écrites à la main en composant avec les primitives shadcn (Card, Badge) + motion + lucide. Elles vivent dans `components/belentia/`.

## Page assemblée

`app/page.tsx` compose 12 sections dans cet ordre :

1. Navbar (custom, inspirée de `navbar-01` shadcnspace)
2. Hero (custom, inspiré de `hero-01`)
3. Marquee clients (custom — ELIANZA, MEN'IMMO, Bonnes Affaires Immo, KOM1TRANSITION, LIROY)
4. Stats (custom — 100%, 48h, 3×, 5 ans)
5. Services (custom — 6 cards)
6. Why us (custom — 4 piliers)
7. Process (custom — 4 étapes)
8. Use cases (custom — 5 secteurs)
9. Pricing (custom — 3 plans Vitrine / Site complet / E-commerce)
10. Testimonials (custom — 3 quotes 5/5)
11. FAQ (custom, base-ui accordion — 6 questions long-tail)
12. CTA final + Footer

## Données

Toutes les données business (services, prix, clients, FAQ, testimonials, etc.) sont dans `lib/belentia.ts`. Un seul endroit à éditer pour tout changer.

## Pièges Next.js 16 / base-ui rencontrés

- `shadcn/ui base-nova` utilise `@base-ui/react` (pas Radix). Conséquences :
  - **Pas de `asChild`** → utiliser `<Button render={<a href="..." />}>` à la place.
  - **Pas de `type="single"` ni `collapsible`** sur `<Accordion>` → c'est la prop `multiple` (false par défaut), `defaultValue` reçoit un array.
- `framer-motion` → renommé `motion`, import via `motion/react`.
- Turbopack par défaut, plus besoin de `--turbopack` dans `package.json`.
- Async params / searchParams obligatoires en Next 16 (pas concerné ici, page statique).

## Conventions Belentia respectées

- Pas de border-left/right/top sur les cards (uniquement border complète ou rien)
- Pas de linear-gradient multicolore criard
- Shadows légères ou nulles (pas de `shadow-lg/xl` baveux)
- Dark mode par défaut (toggle non implémenté ici, volontairement)
- Polices : Inter body, Instrument Serif display italic, JetBrains Mono pour les labels uppercase
