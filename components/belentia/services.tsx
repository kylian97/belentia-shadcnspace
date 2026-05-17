"use client";

import { motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { services } from "@/lib/belentia";
import { cn } from "@/lib/utils";
import { SectionEyebrow } from "@/components/belentia/section-eyebrow";
import { ArrowUpRight } from "lucide-react";

const toneClasses: Record<string, { bg: string; text: string; ring: string }> = {
  indigo: {
    bg: "bg-indigo-500/10",
    text: "text-indigo-300",
    ring: "ring-indigo-500/30",
  },
  violet: {
    bg: "bg-violet-500/10",
    text: "text-violet-300",
    ring: "ring-violet-500/30",
  },
  emerald: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-300",
    ring: "ring-emerald-500/30",
  },
  amber: {
    bg: "bg-amber-500/10",
    text: "text-amber-300",
    ring: "ring-amber-500/30",
  },
  sky: {
    bg: "bg-sky-500/10",
    text: "text-sky-300",
    ring: "ring-sky-500/30",
  },
  rose: {
    bg: "bg-rose-500/10",
    text: "text-rose-300",
    ring: "ring-rose-500/30",
  },
};

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 scroll-mt-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center gap-4 mb-12 sm:mb-16 text-center">
          <SectionEyebrow label="Services" />
          <h2 className="text-balance text-3xl sm:text-5xl font-medium tracking-tight">
            Une équipe,{" "}
            <span className="font-display italic text-primary">six expertises</span>
          </h2>
          <p className="max-w-2xl text-muted-foreground text-pretty">
            Du site vitrine à l'application complète, de l'audit cyber au prise de vue
            par drone : on couvre toute votre chaîne digitale, sans sous-traiter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => {
            const tone = toneClasses[service.tone];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card
                  className={cn(
                    "group relative h-full p-6 sm:p-8 rounded-2xl border-border bg-card hover:bg-muted/30 transition-colors overflow-hidden ring-0",
                  )}
                >
                  <div className="flex flex-col gap-6 h-full">
                    <div className={cn(
                      "size-12 rounded-xl grid place-items-center ring-1 ring-inset",
                      tone.bg,
                      tone.ring,
                    )}>
                      <service.icon size={22} className={tone.text} strokeWidth={1.5} />
                    </div>
                    <div className="flex flex-col gap-2 flex-1">
                      <h3 className="text-xl font-medium tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground text-pretty leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground/80 group-hover:text-primary transition-colors">
                      <span>En savoir plus</span>
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
