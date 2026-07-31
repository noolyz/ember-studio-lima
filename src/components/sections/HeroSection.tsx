"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { LinkArrow } from "@/components/ui/LinkArrow";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const animate = mounted && !prefersReducedMotion;

  return (
    <section className="relative min-h-screen flex items-end bg-ink text-ivory grain overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 50%, rgba(168, 137, 106, 0.15) 0%, transparent 50%)",
          }}
        />
      </div>

      <Container className="relative z-10 pb-20 md:pb-28 pt-32 md:pt-40 w-full">
        <motion.p
          initial={false}
          animate={animate ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="text-label text-stone mb-8 md:mb-12"
        >
          Ember Studio · Lima, Perú
        </motion.p>

        <motion.h1
          initial={false}
          animate={animate ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
          className="text-display-xl text-ivory max-w-5xl mb-8 md:mb-12"
        >
          Diseño y desarrollo web para negocios en Lima
        </motion.h1>

        <motion.div
          initial={false}
          animate={animate ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-10 max-w-5xl"
        >
          <p className="text-body-lg text-sand max-w-lg">
            Somos Ember Studio — dos amigos en Lima que diseñan y programan
            sitios web para emprendedores, tiendas y profesionales que quieren
            una presencia online clara y confiable.
          </p>

          <div className="flex items-center gap-8 shrink-0">
            <Button href="/contact" variant="light">
              Iniciar proyecto
            </Button>
            <LinkArrow href="/pricing" dark>
              Ver precios
            </LinkArrow>
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={animate ? { scaleX: 1 } : undefined}
          transition={{ duration: 1.2, delay: 0.8, ease: EASE }}
          className="mt-20 md:mt-28 h-px bg-graphite/30 origin-left"
          aria-hidden="true"
        />
      </Container>
    </section>
  );
}
