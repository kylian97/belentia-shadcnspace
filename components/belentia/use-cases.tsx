"use client";

import { motion } from "motion/react";
import { useCases } from "@/lib/belentia";
import { SectionEyebrow } from "@/components/belentia/section-eyebrow";

export function UseCases() {
  return (
    <section id="use-cases" className="py-20 sm:py-28 scroll-mt-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center gap-4 mb-12 sm:mb-16 text-center">
          <SectionEyebrow label="Pour qui" />
          <h2 className="text-balance text-3xl sm:text-5xl font-medium tracking-tight">
            Cinq secteurs,{" "}
            <span className="font-display italic text-primary">une expertise locale</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {useCases.map((useCase, i) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 flex flex-col gap-4 h-full hover:bg-muted/30 transition-colors"
            >
              <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
              <div className="size-10 rounded-lg bg-muted grid place-items-center group-hover:bg-primary/10 transition-colors">
                <useCase.icon
                  size={18}
                  className="text-muted-foreground group-hover:text-primary transition-colors"
                  strokeWidth={1.75}
                />
              </div>
              <div className="flex flex-col gap-1.5 flex-1">
                <h3 className="text-base font-medium tracking-tight">
                  {useCase.title}
                </h3>
                <p className="text-xs text-muted-foreground text-pretty leading-relaxed">
                  {useCase.blurb}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
