"use client";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

interface PageHeroProps {
  label: string;
  title: string;
  description?: string;
  dark?: boolean;
}

export function PageHero({ label, title, description, dark = false }: PageHeroProps) {
  return (
    <section
      className={`pt-32 md:pt-40 pb-16 md:pb-24 ${dark ? "bg-ink text-ivory grain" : "bg-ivory"}`}
    >
      <Container>
        <Reveal>
          <p className={`text-label mb-6 ${dark ? "text-stone" : "text-ember-muted"}`}>
            {label}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1
            className={`text-display-xl max-w-4xl mb-8 ${dark ? "text-ivory" : "text-ink"}`}
          >
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.2}>
            <p className={`text-body-lg max-w-2xl ${dark ? "text-sand" : "text-stone"}`}>
              {description}
            </p>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
