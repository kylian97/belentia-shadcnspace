"use client";

import { motion } from "motion/react";
import { stats } from "@/lib/belentia";

export function Stats() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-3xl bg-border">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="bg-background p-6 sm:p-10 flex flex-col gap-2 group hover:bg-muted/40 transition-colors"
            >
              <span className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight bg-gradient-to-br from-foreground to-foreground/60 bg-clip-text text-transparent group-hover:from-primary group-hover:to-primary/70 transition-colors">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground text-pretty">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
