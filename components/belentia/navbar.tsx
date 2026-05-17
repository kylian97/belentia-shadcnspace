"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { BelentiaLogo } from "@/components/belentia/logo";

const navigation = [
  { title: "Services", href: "#services" },
  { title: "Méthode", href: "#process" },
  { title: "Pour qui", href: "#use-cases" },
  { title: "Tarifs", href: "#pricing" },
  { title: "Avis", href: "#testimonials" },
  { title: "FAQ", href: "#faq" },
];

const QuoteCTA = ({ className }: { className?: string }) => (
  <Button
    render={<a href="#contact" />}
    className={cn(
      "relative text-sm font-medium rounded-full h-10 p-1 ps-4 pe-12 group transition-all duration-500 hover:ps-12 hover:pe-4 w-fit overflow-hidden cursor-pointer",
      "bg-primary text-primary-foreground hover:bg-primary/90",
      className,
    )}
  >
    <span className="relative z-10 transition-all duration-500">
      Devis 48 h
    </span>
    <span className="absolute right-1 w-8 h-8 bg-background text-foreground rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-36px)] group-hover:rotate-45">
      <ArrowUpRight size={16} />
    </span>
  </Button>
);

export function BelentiaNavbar() {
  const [sticky, setSticky] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setSticky(window.scrollY >= 50);
  }, []);

  const handleResize = useCallback(() => {
    if (window.innerWidth >= 768) setIsOpen(false);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [handleScroll, handleResize]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className="inset-x-0 z-50 px-4 flex items-center justify-center sticky top-3 h-20"
    >
      <div
        className={cn(
          "w-full max-w-6xl flex items-center h-fit justify-between gap-3.5 lg:gap-6 transition-all duration-500",
          sticky
            ? "p-2.5 bg-background/70 backdrop-blur-xl border border-border/60 shadow-2xl shadow-primary/10 rounded-full"
            : "p-2.5 bg-transparent border border-transparent",
        )}
      >
        <Link href="/" aria-label="Accueil Belentia">
          <BelentiaLogo />
        </Link>

        <div>
          <NavigationMenu className="max-lg:hidden bg-muted/60 backdrop-blur p-0.5 rounded-full">
            <NavigationMenuList className="flex gap-0">
              {navigation.map((nav) => (
                <NavigationMenuItem key={nav.title}>
                  <NavigationMenuLink
                    href={nav.href}
                    className="px-3 lg:px-4 py-2 text-sm font-medium rounded-full text-muted-foreground hover:text-foreground hover:bg-background outline outline-transparent hover:outline-border hover:shadow-xs transition"
                  >
                    {nav.title}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex gap-2 items-center">
          <QuoteCTA className="hidden lg:flex" />
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger aria-label="Ouvrir le menu">
                <span className="rounded-full border border-border p-2 block">
                  <Menu width={20} height={20} />
                  <span className="sr-only">Menu</span>
                </span>
              </SheetTrigger>

              <SheetContent
                showCloseButton={false}
                side="right"
                className="w-full sm:w-96 p-0 border-l-0"
              >
                <div className="flex items-center justify-between p-6">
                  <BelentiaLogo />
                  <SheetClose aria-label="Fermer le menu">
                    <span className="rounded-full border border-border p-2.5 block">
                      <X width={16} height={16} />
                    </span>
                  </SheetClose>
                </div>

                <div className="flex flex-col gap-12 px-6 pb-6 overflow-y-auto">
                  <div className="flex flex-col gap-8">
                    <SheetTitle className="sr-only">Menu</SheetTitle>
                    <NavigationMenu orientation="vertical" className="items-start flex-none">
                      <NavigationMenuList className="flex flex-col items-start gap-3">
                        {navigation.map((item) => (
                          <NavigationMenuItem key={item.title}>
                            <NavigationMenuLink
                              href={item.href}
                              onClick={() => setIsOpen(false)}
                              className="group/nav flex items-center text-2xl font-semibold tracking-tight transition-all p-0 hover:bg-transparent text-muted-foreground hover:text-foreground hover:translate-x-2"
                            >
                              <span className="h-0.5 bg-primary transition-all duration-300 overflow-hidden w-0 opacity-0 group-hover/nav:w-4 group-hover/nav:mr-2 group-hover/nav:opacity-100" />
                              {item.title}
                            </NavigationMenuLink>
                          </NavigationMenuItem>
                        ))}
                      </NavigationMenuList>
                    </NavigationMenu>

                    <div className="w-fit">
                      <QuoteCTA />
                    </div>
                  </div>

                  <div className="mt-auto flex flex-col gap-2 pt-6">
                    <p className="text-xs text-muted-foreground">
                      Fort-de-France, Martinique 🇫🇷
                    </p>
                    <p className="text-xs text-muted-foreground">
                      © 2026 Belentia — TVA non applicable
                    </p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
