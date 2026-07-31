"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "@/data/site";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/animations";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isHome = pathname === "/";
  const isLight = isHome && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
          scrolled || !isHome
            ? "bg-ivory/90 backdrop-blur-md border-b border-graphite/10"
            : "bg-transparent",
        )}
        style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        <div className="container-editorial flex items-center justify-between h-20 md:h-24">
          <Link
            href="/"
            className={cn(
              "relative z-50 font-display text-xl md:text-2xl font-light tracking-tight transition-colors duration-500",
              isLight ? "text-ivory" : "text-ink",
            )}
            aria-label="Ember Studio Lima — inicio"
          >
            Ember
            <span
              className={cn(
                "font-body text-caption ml-1 transition-colors duration-500",
                isLight ? "text-sand" : "text-stone",
              )}
            >
              Studio
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-10" aria-label="Navegación principal">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(link.href + "/");

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-caption link-underline transition-colors duration-300",
                    isLight
                      ? isActive
                        ? "text-ivory"
                        : "text-sand hover:text-ivory"
                      : isActive
                        ? "text-ink"
                        : "text-stone hover:text-ink",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            className={cn(
              "hidden lg:inline-flex text-caption link-underline transition-colors duration-300",
              isLight ? "text-ivory" : "text-ink",
            )}
          >
            Iniciar proyecto
          </Link>

          <button
            type="button"
            className="lg:hidden relative z-50 flex flex-col gap-1.5 p-2 -mr-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            <span
              className={cn(
                "block w-6 h-px transition-all duration-500",
                isLight && !menuOpen ? "bg-ivory" : "bg-ink",
                menuOpen && "rotate-45 translate-y-[3.5px]",
              )}
              style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
            />
            <span
              className={cn(
                "block w-6 h-px transition-all duration-500",
                isLight && !menuOpen ? "bg-ivory" : "bg-ink",
                menuOpen && "-rotate-45 -translate-y-[3.5px]",
              )}
              style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed inset-0 z-40 bg-ivory flex flex-col justify-center items-center"
          >
            <nav className="flex flex-col items-center gap-8" aria-label="Navegación móvil">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.5, ease: EASE }}
                >
                  <Link
                    href={link.href}
                    className="font-display text-display-md text-ink"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5, ease: EASE }}
              >
                <Link href="/contact" className="text-label text-ember mt-4">
                  Iniciar proyecto
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
