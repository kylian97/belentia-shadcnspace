import { BelentiaNavbar } from "@/components/belentia/navbar";
import { BelentiaHero } from "@/components/belentia/hero";
import { ClientsMarquee } from "@/components/belentia/clients-marquee";
import { Stats } from "@/components/belentia/stats";
import { Services } from "@/components/belentia/services";
import { WhyUs } from "@/components/belentia/why-us";
import { Process } from "@/components/belentia/process";
import { UseCases } from "@/components/belentia/use-cases";
import { Pricing } from "@/components/belentia/pricing";
import { Testimonials } from "@/components/belentia/testimonials";
import { FAQ } from "@/components/belentia/faq";
import { CTA } from "@/components/belentia/cta";
import { Footer } from "@/components/belentia/footer";

export default function Home() {
  return (
    <div className="relative flex flex-col flex-1">
      <BelentiaNavbar />
      <main className="flex-1">
        <BelentiaHero />
        <ClientsMarquee />
        <Stats />
        <Services />
        <WhyUs />
        <Process />
        <UseCases />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
