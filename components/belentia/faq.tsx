"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "motion/react";
import { PlusIcon } from "lucide-react";
import { faqs } from "@/lib/belentia";
import { SectionEyebrow } from "@/components/belentia/section-eyebrow";

export function FAQ() {
  return (
    <section id="faq" className="py-20 sm:py-28 scroll-mt-24 bg-muted/30">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="flex flex-col items-center gap-4 mb-12 sm:mb-16 text-center">
          <SectionEyebrow label="FAQ" />
          <h2 className="text-balance text-3xl sm:text-5xl font-medium tracking-tight">
            Vos questions,{" "}
            <span className="font-display italic text-primary">nos réponses</span>
          </h2>
        </div>

        <Accordion className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <AccordionItem
                value={`item-${i}`}
                className="px-6 py-2 border border-border bg-background rounded-2xl hover:bg-muted/30 data-[state=open]:bg-muted/30 transition-colors"
              >
                <AccordionTrigger className="text-left text-base sm:text-lg font-medium tracking-tight hover:no-underline cursor-pointer **:data-[slot=accordion-trigger-icon]:hidden">
                  {faq.question}
                  <PlusIcon className="size-5 shrink-0 transition-transform duration-300 group-aria-expanded/accordion-trigger:rotate-45 text-muted-foreground" />
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground text-pretty leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
