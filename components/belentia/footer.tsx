import Link from "next/link";
import { BelentiaLogo } from "@/components/belentia/logo";

const sections = [
  {
    title: "Services",
    links: [
      { label: "Création de sites web", href: "#services" },
      { label: "Application mobile", href: "#services" },
      { label: "Cybersécurité", href: "#services" },
      { label: "Maintenance", href: "#services" },
      { label: "Drone", href: "#services" },
      { label: "Impression 3D", href: "#services" },
    ],
  },
  {
    title: "Agence",
    links: [
      { label: "Notre méthode", href: "#process" },
      { label: "Tarifs", href: "#pricing" },
      { label: "Pour qui", href: "#use-cases" },
      { label: "Avis clients", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Légal",
    links: [
      { label: "Mentions légales", href: "#" },
      { label: "Politique de confidentialité", href: "#" },
      { label: "CGV", href: "#" },
      { label: "Cookies", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-background">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />
      <div className="container mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="grid grid-cols-2 sm:grid-cols-12 gap-10">
          <div className="col-span-2 sm:col-span-5 flex flex-col gap-5">
            <BelentiaLogo />
            <p className="text-sm text-muted-foreground text-pretty max-w-sm">
              Agence digitale martiniquaise. Sites, mobile, cybersécurité, drone,
              impression 3D. Devis 48 h, paiement en 3×, garantie 5 ans.
            </p>
            <div className="flex flex-col gap-1 text-sm text-muted-foreground">
              <span>📍 Fort-de-France, Martinique 🇫🇷</span>
              <span>✉️ hello@belentia.fr</span>
              <span>📞 +596 696 00 00 00</span>
            </div>
          </div>
          {sections.map((section) => (
            <div
              key={section.title}
              className="sm:col-span-2 lg:col-span-2 flex flex-col gap-3"
            >
              <h4 className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
                {section.title}
              </h4>
              <ul className="flex flex-col gap-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/80 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-1 lg:col-span-1 flex flex-col gap-3">
            <h4 className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
              Newsletter
            </h4>
            <p className="text-xs text-muted-foreground">
              Conseils digitaux, 1× par mois, sans spam.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
            >
              S'inscrire →
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© 2026 Belentia · TVA non applicable, article 293 B du CGI</p>
          <p className="flex items-center gap-2">
            Conçu en Martinique avec <span className="text-primary">♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
