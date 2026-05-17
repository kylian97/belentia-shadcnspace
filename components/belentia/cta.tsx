"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export function CTA() {
  return (
    <section id="contact" className="py-20 sm:py-28 scroll-mt-24">
      <div className="container mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-border min-h-[420px] flex items-center justify-center px-6 py-16 text-center"
        >
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,oklch(0.55_0.21_269/0.4),transparent_60%),radial-gradient(circle_at_70%_80%,oklch(0.7_0.18_320/0.3),transparent_60%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 grain opacity-30"
          />

          <div className="flex flex-col items-center gap-8 max-w-3xl">
            <div className="flex flex-col gap-4">
              <h2 className="text-balance text-4xl sm:text-6xl font-medium tracking-tight">
                Parlons de votre{" "}
                <span className="font-display italic text-primary">projet</span>
              </h2>
              <p className="text-muted-foreground text-pretty">
                Un échange de 30 minutes, sans engagement. On regarde votre besoin,
                on chiffre une approche, vous repartez avec un devis sous 48 h.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <Button
                render={<a href="mailto:hello@belentia.fr" />}
                size="lg"
                className="relative text-sm font-medium rounded-full h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 overflow-hidden glow-primary cursor-pointer"
              >
                <span className="relative z-10">Demander mon devis 48 h</span>
                <span className="absolute right-1 w-10 h-10 bg-background text-foreground rounded-full grid place-items-center transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </Button>
              <Button
                render={<a href="tel:+596696000000" />}
                size="lg"
                variant="ghost"
                className="rounded-full h-12 px-6 text-sm font-medium hover:bg-muted/50"
              >
                Appeler directement
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Réponse sous 4 h en jours ouvrés · Fort-de-France, Martinique
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
