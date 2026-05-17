"use client";

import { clients } from "@/lib/belentia";

export function ClientsMarquee() {
  const items = [...clients, ...clients, ...clients];
  return (
    <section
      aria-label="Clients qui nous font confiance"
      className="border-y border-border bg-muted/30 overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl px-4 py-6 grid sm:grid-cols-[auto_1fr] items-center gap-6">
        <p className="text-xs uppercase tracking-widest text-muted-foreground sm:border-r sm:border-border sm:pr-6 text-center sm:text-left">
          Ils nous font confiance
        </p>
        <div
          className="relative overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="flex gap-12 marquee whitespace-nowrap">
            {items.map((client, i) => (
              <span
                key={i}
                className="text-base sm:text-lg font-medium tracking-tight text-muted-foreground/70 hover:text-foreground transition shrink-0"
              >
                {client.name}
              </span>
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        .marquee {
          animation: marquee 32s linear infinite;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
      `}</style>
    </section>
  );
}
