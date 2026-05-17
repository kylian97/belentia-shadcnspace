"use client";

import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { ArrowUpRight, Star } from "lucide-react";

export function BelentiaHero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-1/3 -z-10 h-[640px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,oklch(0.55_0.21_269/0.35),transparent_60%)] blur-3xl" />
        <div className="absolute inset-0 grain opacity-[0.15]" />
      </div>

      <div className="container mx-auto max-w-6xl px-4 pt-16 md:pt-24 pb-12">
        <div className="flex flex-col items-center gap-8">
          <motion.a
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            href="#pricing"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 backdrop-blur px-3 py-1 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition"
          >
            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Nouveau · Paiement en 3× sans frais sur tous les sites
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance text-center text-4xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] leading-[1.05] font-medium tracking-tight"
          >
            Votre projet digital,{" "}
            <span className="font-display italic font-normal text-primary tracking-tight">
              fait en Martinique
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl text-center text-base sm:text-lg text-muted-foreground text-pretty"
          >
            Sites web, applications mobiles, cybersécurité, drone, impression 3D.
            Devis chiffré sous 48 h, paiement en 3×, garantie 5 ans. Un seul
            interlocuteur, du début à la fin.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center gap-3"
          >
            <Button
              render={<a href="#contact" />}
              size="lg"
              className="relative text-sm font-medium rounded-full h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 overflow-hidden cursor-pointer glow-primary"
            >
              <span className="relative z-10">Demander mon devis 48 h</span>
              <span className="absolute right-1 w-10 h-10 bg-background text-foreground rounded-full grid place-items-center transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </span>
            </Button>
            <Button
              render={<a href="#services" />}
              size="lg"
              variant="ghost"
              className="rounded-full h-12 px-6 text-sm font-medium hover:bg-muted"
            >
              Voir nos réalisations
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-2"
          >
            <div className="flex items-center -space-x-2">
              {["bg-indigo-500", "bg-amber-500", "bg-emerald-500", "bg-rose-500", "bg-sky-500"].map(
                (color, i) => (
                  <span
                    key={i}
                    className={`size-9 rounded-full ${color} ring-2 ring-background grid place-items-center text-xs font-semibold text-white`}
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                ),
              )}
            </div>
            <div className="flex flex-col items-center sm:items-start">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Clients martiniquais satisfaits depuis 2020
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Visual placeholder mock under hero */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="container mx-auto max-w-6xl px-4 pb-10"
      >
        <div className="relative rounded-3xl overflow-hidden border border-border bg-gradient-to-b from-primary/5 to-transparent">
          <div className="aspect-[16/8] grid grid-cols-12 gap-3 p-4 sm:p-6">
            <div className="col-span-12 sm:col-span-7 rounded-2xl bg-gradient-to-br from-primary/30 via-primary/10 to-transparent border border-primary/20 p-6 sm:p-10 flex flex-col justify-between min-h-[200px]">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-primary">
                <span className="size-1.5 rounded-full bg-primary animate-pulse" />
                Tableau de bord projet
              </span>
              <div>
                <p className="text-2xl sm:text-4xl font-medium tracking-tight">
                  Phase 3 / 4
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Production — livraison estimée 12 mars
                </p>
                <div className="mt-4 h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full w-3/4 rounded-full bg-primary" />
                </div>
              </div>
            </div>
            <div className="col-span-12 sm:col-span-5 grid grid-rows-2 gap-3">
              <div className="rounded-2xl border border-border bg-muted/40 p-4 flex flex-col justify-between">
                <span className="text-xs text-muted-foreground">Vélocité</span>
                <p className="text-xl font-medium">+18% ce sprint</p>
              </div>
              <div className="rounded-2xl border border-border bg-muted/40 p-4 flex flex-col justify-between">
                <span className="text-xs text-muted-foreground">Tickets ouverts</span>
                <p className="text-xl font-medium">3 / 47</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
