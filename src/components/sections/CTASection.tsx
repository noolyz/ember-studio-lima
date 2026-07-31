"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { studioInfo } from "@/data/site";
import { EASE } from "@/lib/animations";

export function CTASection() {
  return (
    <section className="section-padding bg-ink text-ivory grain relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 50%, rgba(168, 137, 106, 0.2) 0%, transparent 50%)",
          }}
        />
      </div>

      <Container className="relative z-10">
        <Reveal>
          <p className="text-label text-stone mb-8">¿Tienes un proyecto?</p>
          <h2 className="text-display-lg text-ivory max-w-3xl mb-8">
            Escríbenos y vemos cómo ayudarte
          </h2>
          <p className="text-body-lg text-sand max-w-xl mb-12">
            Tomamos pocos proyectos a la vez para poder dedicarle tiempo de
            verdad a cada uno. Cuéntanos qué necesitas y te respondemos pronto.
          </p>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col sm:flex-row items-start gap-6"
        >
          <Button href="/contact" variant="light">
            Iniciar proyecto
          </Button>
          <a
            href={`mailto:${studioInfo.email}`}
            className="inline-flex items-center px-8 py-4 text-label text-sand link-underline"
          >
            {studioInfo.email}
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
