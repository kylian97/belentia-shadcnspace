import type { LucideIcon } from "lucide-react";
import {
  Code2,
  Smartphone,
  ShieldCheck,
  Wrench,
  Plane,
  Cuboid,
  HandCoins,
  Clock,
  UserRoundCheck,
  MapPin,
  Sparkles,
  Lightbulb,
  Hammer,
  Rocket,
  UtensilsCrossed,
  Stethoscope,
  Building2,
  Landmark,
  Palmtree,
} from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  tone: "indigo" | "amber" | "emerald" | "rose" | "sky" | "violet";
};

export const services: Service[] = [
  {
    icon: Code2,
    title: "Développement Web",
    description:
      "Sites vitrines, e-commerce et applications sur-mesure. SEO local, rapide, accessible.",
    tone: "indigo",
  },
  {
    icon: Smartphone,
    title: "Applications mobiles",
    description:
      "iOS, Android, cross-platform. De l'idée au store, avec analytics et CI/CD.",
    tone: "violet",
  },
  {
    icon: ShieldCheck,
    title: "Cybersécurité",
    description:
      "Audits, pentests, conformité RGPD. Protection des TPE et collectivités martiniquaises.",
    tone: "emerald",
  },
  {
    icon: Wrench,
    title: "Maintenance",
    description:
      "Support technique, mises à jour, monitoring. On garde votre infra en forme.",
    tone: "amber",
  },
  {
    icon: Plane,
    title: "Drone",
    description:
      "Captation aérienne, inspection technique. Pilote certifié, autorisations DGAC.",
    tone: "sky",
  },
  {
    icon: Cuboid,
    title: "Impression 3D",
    description:
      "Prototypage rapide, pièces techniques, maquettes architecturales.",
    tone: "rose",
  },
];

export const stats = [
  { value: "100%", label: "Projets livrés en Martinique" },
  { value: "48h", label: "Pour obtenir un devis chiffré" },
  { value: "3×", label: "Pour étaler votre paiement" },
  { value: "5 ans", label: "De garantie sur les sites livrés" },
];

export type Pillar = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const pillars: Pillar[] = [
  {
    icon: HandCoins,
    title: "Prix transparents",
    description:
      "Grille publique, pas de devis bidon. Vous savez ce que vous payez avant de signer.",
  },
  {
    icon: Clock,
    title: "Délai garanti",
    description:
      "Devis sous 48 h. Livraison dans le planning signé, ou on s'explique.",
  },
  {
    icon: UserRoundCheck,
    title: "Interlocuteur unique",
    description:
      "Pas de transfert entre 4 services. Une seule personne, des réponses directes.",
  },
  {
    icon: MapPin,
    title: "Local Martinique",
    description:
      "Réunion physique possible à Fort-de-France. On connaît votre marché.",
  },
];

export type Step = {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

export const process: Step[] = [
  {
    number: "01",
    icon: Sparkles,
    title: "Analyse",
    description:
      "On écoute vos besoins, votre contexte, vos objectifs. Pas de jargon, pas de promesse en l'air.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Proposition",
    description:
      "Solution sur-mesure, devis clair, planning détaillé. Tout est posé noir sur blanc.",
  },
  {
    number: "03",
    icon: Hammer,
    title: "Production",
    description:
      "Développement avec points réguliers et livrables intermédiaires. Vous voyez avancer.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Lancement & Suivi",
    description:
      "Mise en ligne, formation, support. On reste là après le go-live, pas l'inverse.",
  },
];

export type UseCase = {
  icon: LucideIcon;
  title: string;
  blurb: string;
};

export const useCases: UseCase[] = [
  {
    icon: Palmtree,
    title: "Tourisme",
    blurb: "Sites multilingues, réservation en ligne, intégration TripAdvisor & Google Hotels.",
  },
  {
    icon: UtensilsCrossed,
    title: "Restauration",
    blurb: "Cartes dynamiques, click & collect, fidélisation, présence Google et réseaux.",
  },
  {
    icon: Stethoscope,
    title: "Santé",
    blurb: "Prise de RDV, dossier patient sécurisé, conformité HDS et RGPD.",
  },
  {
    icon: Building2,
    title: "Immobilier",
    blurb: "Portails de biens, recherche avancée, scrapping légal des annonces partenaires.",
  },
  {
    icon: Landmark,
    title: "Public & associatif",
    blurb: "Sites accessibles RGAA, marchés publics, dématérialisation et formulaires.",
  },
];

export type Plan = {
  name: string;
  price: string;
  oneShot?: boolean;
  blurb: string;
  features: string[];
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Vitrine",
    price: "500 €",
    oneShot: true,
    blurb: "Pour exister en ligne, vite et bien.",
    features: [
      "1 à 3 pages sur mesure",
      "SEO local Martinique",
      "Formulaire de contact",
      "Hébergement & nom de domaine 1 an",
      "Garantie 5 ans",
    ],
  },
  {
    name: "Site complet",
    price: "1 500 €",
    oneShot: true,
    blurb: "Pour développer votre marque et votre acquisition.",
    features: [
      "5 à 8 pages sur mesure",
      "SEO local + JSON-LD",
      "Blog éditable",
      "Formation 2 h incluse",
      "Paiement en 3× sans frais",
    ],
    popular: true,
  },
  {
    name: "E-commerce",
    price: "3 500 €",
    oneShot: true,
    blurb: "Pour vendre en ligne sérieusement.",
    features: [
      "Boutique illimitée",
      "Stripe / Mollie intégrés",
      "Colissimo & La Poste",
      "Formation 4 h incluse",
      "Support prioritaire 6 mois",
    ],
  },
];

export const clients = [
  { name: "ELIANZA" },
  { name: "MEN'IMMO" },
  { name: "Bonnes Affaires Immo" },
  { name: "KOM1TRANSITION" },
  { name: "LIROY" },
];

export const testimonials = [
  {
    quote:
      "Belentia a refait notre site en 3 semaines. Plus rapide, plus joli, et on remonte enfin sur Google Maps. Le suivi après livraison change vraiment la donne.",
    author: "Camille R.",
    role: "Gérante, restaurant à Fort-de-France",
  },
  {
    quote:
      "Devis sous 48 h, exactement le tarif annoncé, pas de surprise. On a payé en 3× et l'app mobile tourne nickel depuis 8 mois. Du sérieux.",
    author: "Marc D.",
    role: "Fondateur, startup tourisme Martinique",
  },
  {
    quote:
      "L'audit cyber a remonté des failles qu'on ignorait totalement. Tout a été corrigé proprement, avec un compte-rendu compréhensible. Recommandé.",
    author: "Sophie L.",
    role: "DG, cabinet immobilier Le Lamentin",
  },
];

export const faqs = [
  {
    question: "Combien coûte un site internet en Martinique ?",
    answer:
      "Nos sites démarrent à 500 € pour une vitrine 3 pages, 1 500 € pour un site complet 8 pages avec blog, et 3 500 € pour une boutique e-commerce complète. Tous les prix sont publics sur notre page tarifs et le paiement peut s'étaler en 3× sans frais.",
  },
  {
    question: "Quels délais pour la création d'un site ?",
    answer:
      "Devis chiffré sous 48 h après notre premier échange. Livraison entre 2 et 6 semaines selon le périmètre — vitrine 2 semaines, site complet 3-4 semaines, e-commerce 5-6 semaines. Le planning est signé avec vous avant de commencer.",
  },
  {
    question: "Le SEO local est-il inclus ?",
    answer:
      "Oui, sur tous nos sites. Optimisation des balises, JSON-LD LocalBusiness, fiche Google Business Profile, ciblage géographique Martinique. Vous n'avez rien à acheter en plus pour être visible en local.",
  },
  {
    question: "Quel paiement est possible ?",
    answer:
      "Virement, CB et paiement en 3× sans frais à partir de 500 €. TVA non applicable, article 293 B du CGI — pas de TVA à ajouter à nos tarifs.",
  },
  {
    question: "Quelle garantie après la mise en ligne ?",
    answer:
      "5 ans de garantie sur les sites livrés. On corrige tout bug d'affichage, de formulaire ou d'hébergement sans frais. Les évolutions fonctionnelles sont devisées à part, au tarif horaire transparent.",
  },
  {
    question: "Travaillez-vous avec des clients hors Martinique ?",
    answer:
      "Oui — Guadeloupe, Guyane, métropole. La majorité de nos missions reste locale Martinique, mais on travaille en visio quand il faut. Devis et facturation identiques.",
  },
];
