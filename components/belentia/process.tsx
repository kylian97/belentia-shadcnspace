"use client";

import { motion } from "motion/react";
import { process } from "@/lib/belentia";
import { SectionEyebrow } from "@/components/belentia/section-eyebrow";

export function Process() {
  return (
    <section id="process" className="py-20 sm:py-28 scroll-mt-24 bg-muted/30">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center gap-4 mb-12 sm:mb-20 text-center">
          <SectionEyebrow label="Méthode" />
          <h2 className="text-balance text-3xl sm:text-5xl font-medium tracking-tight">
            Quatre étapes,{" "}
            <span className="font-display italic text-primary">zéro flou</span>
          </h2>
          <p className="max-w-2xl text-muted-foreground text-pretty">
            De la première conversation à la mise en production, vous savez
            exactement où on en est et quelle est la prochaine étape.
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 relative">
            {process.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-4 items-start text-left"
              >
                <div className="relative flex items-center gap-3 self-start">
                  <span className="relative size-12 rounded-full bg-background border border-border grid place-items-center">
                    <step.icon size={20} className="text-primary" strokeWidth={1.75} />
                  </span>
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                    {step.number}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-medium tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground text-pretty leading-relaxed">
                    {step.description}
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
