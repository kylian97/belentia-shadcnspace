"use client";

import { motion } from "motion/react";
import { pillars } from "@/lib/belentia";
import { SectionEyebrow } from "@/components/belentia/section-eyebrow";

export function WhyUs() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5 flex flex-col gap-4 lg:sticky lg:top-32 lg:self-start">
            <SectionEyebrow label="Pourquoi nous" />
            <h2 className="text-balance text-3xl sm:text-5xl font-medium tracking-tight">
              On joue cartes{" "}
              <span className="font-display italic text-primary">sur table</span>
            </h2>
            <p className="text-muted-foreground text-pretty">
              Quatre engagements concrets, vérifiables, opposables. Pas de promesses
              marketing creuses : ce qu'on signe, on le tient.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-2xl border border-border bg-card hover:bg-muted/30 transition-colors p-6 flex flex-col gap-4 h-full"
              >
                <div className="size-10 rounded-lg bg-primary/10 ring-1 ring-inset ring-primary/20 grid place-items-center">
                  <pillar.icon size={18} className="text-primary" strokeWidth={1.75} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-medium tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted-foreground text-pretty leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
