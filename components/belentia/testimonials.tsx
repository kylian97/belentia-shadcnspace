"use client";

import { motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/belentia";
import { SectionEyebrow } from "@/components/belentia/section-eyebrow";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 scroll-mt-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center gap-4 mb-12 sm:mb-16 text-center">
          <SectionEyebrow label="Avis clients" />
          <h2 className="text-balance text-3xl sm:text-5xl font-medium tracking-tight">
            Ce qu'ils en{" "}
            <span className="font-display italic text-primary">disent</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card className="relative h-full p-8 rounded-2xl border-border bg-card hover:bg-muted/30 transition-colors ring-0 flex flex-col gap-6">
                <Quote
                  size={36}
                  strokeWidth={1}
                  className="text-primary/30 -mb-2"
                />
                <p className="text-base text-foreground/90 text-pretty leading-relaxed flex-1">
                  « {testimonial.quote} »
                </p>
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-3">
                    <span className="size-10 rounded-full bg-gradient-to-br from-primary/40 to-primary/10 grid place-items-center text-xs font-semibold text-foreground ring-1 ring-inset ring-primary/20">
                      {initials(testimonial.author)}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium tracking-tight">
                        {testimonial.author}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {testimonial.role}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
