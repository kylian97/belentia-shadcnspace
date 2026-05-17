"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, ArrowUpRight } from "lucide-react";
import { plans } from "@/lib/belentia";
import { cn } from "@/lib/utils";
import { SectionEyebrow } from "@/components/belentia/section-eyebrow";

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 scroll-mt-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center gap-4 mb-12 sm:mb-16 text-center">
          <SectionEyebrow label="Tarifs" />
          <h2 className="text-balance text-3xl sm:text-5xl font-medium tracking-tight">
            Prix publics,{" "}
            <span className="font-display italic text-primary">sans surprise</span>
          </h2>
          <p className="max-w-2xl text-muted-foreground text-pretty">
            Pas de devis bidon, pas de fourchette à 5 chiffres. Trois formules
            claires, le paiement en 3×, et la possibilité de sur-mesurer si
            votre besoin sort du cadre.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <Card
                className={cn(
                  "relative h-full p-8 rounded-2xl ring-0 flex flex-col gap-6 transition-all",
                  plan.popular
                    ? "bg-primary/5 border-primary/30 lg:scale-[1.02]"
                    : "bg-card border-border hover:bg-muted/30",
                )}
              >
                {plan.popular && (
                  <span className="absolute -top-3 right-6 inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-3 py-1 text-xs font-medium shadow-lg shadow-primary/30">
                    Le plus choisi
                  </span>
                )}
                <div className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">
                    {plan.name}
                  </span>
                  <p className="text-sm text-muted-foreground text-pretty min-h-[2.5rem]">
                    {plan.blurb}
                  </p>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-medium tracking-tight">
                    {plan.price}
                  </span>
                  {plan.oneShot && (
                    <span className="text-sm text-muted-foreground">
                      / one-shot
                    </span>
                  )}
                </div>

                <Button
                  render={<a href="#contact" />}
                  className={cn(
                    "rounded-full h-11 group gap-1.5",
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-foreground text-background hover:bg-foreground/90 dark:bg-foreground dark:text-background",
                  )}
                >
                  Choisir {plan.name}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Button>

                <ul className="flex flex-col gap-2.5 pt-2 border-t border-border">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <Check
                        size={16}
                        className={cn(
                          "mt-0.5 shrink-0",
                          plan.popular ? "text-primary" : "text-foreground/70",
                        )}
                      />
                      <span className="text-pretty">{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          TVA non applicable, article 293 B du CGI · Paiement en 3× sans frais à partir de 500 €
        </p>
      </div>
    </section>
  );
}
