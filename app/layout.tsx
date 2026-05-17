import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://belentia.fr"),
  title: {
    default: "Belentia — Agence digitale en Martinique",
    template: "%s · Belentia",
  },
  description:
    "Sites web, applications mobiles, cybersécurité et drone en Martinique. Prix transparents, devis 48h, paiement en 3× sans frais.",
  keywords: [
    "agence digitale Martinique",
    "création site web Fort-de-France",
    "développement application mobile Martinique",
    "cybersécurité TPE Martinique",
    "agence web Antilles",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://belentia.fr",
    siteName: "Belentia",
    title: "Belentia — Agence digitale en Martinique",
    description:
      "Sites, mobile, cybersécurité, drone. Devis 48h, paiement en 3×, garantie 5 ans.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${display.variable} ${mono.variable} h-full antialiased dark`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
