import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Nosotros — Estudio Web en Lima",
  description:
    "Conoce Ember Studio Lima: dos amigos en Lima, Perú, que crean sitios web honestos y bien hechos para emprendedores y negocios locales.",
  path: "/about",
  keywords: ["quienes somos ember studio", "estudio web lima peru"],
});

const values = [
  {
    title: "Trato directo",
    description:
      "No hay intermediarios ni gerentes de cuenta. Hablas con las mismas personas que diseñan y programan tu sitio. Por WhatsApp, por email, como te quede más cómodo.",
  },
  {
    title: "Precios claros",
    description:
      "Te decimos cuánto cuesta y qué incluye antes de empezar. Sin letra chica, sin costos que aparecen a mitad del proyecto.",
  },
  {
    title: "Plazos realistas",
    description:
      "Preferimos prometer menos y cumplir. Te damos una fecha de entrega desde el inicio y te mantenemos al tanto del avance.",
  },
  {
    title: "Diseño con propósito",
    description:
      "No llenamos páginas por llenar. Cada sección tiene una razón de estar — ya sea informar, generar confianza o que te contacten.",
  },
];

const standards = [
  "Sitio que se ve bien en celular y en computadora",
  "Imágenes optimizadas para que cargue rápido",
  "Formulario de contacto o WhatsApp funcionando",
  "Te explicamos cómo actualizar textos básicos",
  "Código ordenado y entregado a ti",
  "Soporte post-lanzamiento según tu paquete",
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Nosotros", path: "/about" },
        ])}
      />
      <PageHero
        label="Nosotros"
        title="Dos amigos, un estudio, muchas ganas de hacer las cosas bien"
        description="Ember Studio no es una agencia grande con oficinas en tres países. Somos nosotros dos, en Lima, construyendo sitios web para negocios que lo necesitan."
      />

      <section className="section-padding bg-ivory">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <Reveal>
              <SectionLabel>Nuestra historia</SectionLabel>
              <h2 className="text-display-md text-ink mb-8">
                Cómo empezó todo
              </h2>
              <div className="space-y-6 text-body text-stone">
                <p>
                  Somos dos amigos de Lima. Llevamos años metidos en diseño y
                  programación — uno más del lado visual, el otro más del código —
                  y siempre terminábamos ayudando a conocidos con sus páginas web.
                  Un restaurante que no aparecía en Google. Una tienda que vendía
                  por Instagram pero no tenía dónde mandar a sus clientes. Un
                  consultorio con un sitio hecho en 2015 que daba pena abrir.
                </p>
                <p>
                  A principios de 2026 decidimos dejar de hacerlo &ldquo;entre
                  amigos&rdquo; y armar algo en serio. Así nació Ember Studio: un
                  nombre, una página, precios claros y la intención de ayudar a
                  negocios reales — emprendedores, tiendas, profesionales — a
                  tener una presencia online que no les dé vergüenza.
                </p>
                <p>
                  No pretendemos ser la agencia más grande de Lima. Tomamos pocos
                  proyectos a la vez para poder dedicarle atención a cada uno.
                  Eso significa que respondemos rápido, que conocemos tu proyecto
                  de punta a punta, y que el sitio que te entregamos es algo de lo
                  que podemos estar orgullosos.
                </p>
              </div>
            </Reveal>

            <ImageReveal delay={0.2}>
              <div className="aspect-[4/5] bg-charcoal relative overflow-hidden grain">
                <div className="absolute inset-0 flex items-center justify-center p-12">
                  <div className="text-center">
                    <p className="font-display text-display-lg text-ivory mb-4">Desde 2026</p>
                    <p className="text-label text-stone">Lima, Perú</p>
                  </div>
                </div>
              </div>
            </ImageReveal>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-cream">
        <Container>
          <Reveal className="mb-16 md:mb-24">
            <SectionLabel>Cómo trabajamos</SectionLabel>
            <h2 className="text-display-lg text-ink max-w-2xl">
              Lo que puedes esperar de nosotros
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08}>
                <h3 className="font-display text-display-md text-ink mb-4">
                  {value.title}
                </h3>
                <p className="text-body text-stone">{value.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-ink text-ivory grain">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <Reveal>
              <SectionLabel dark>Compromiso</SectionLabel>
              <h2 className="text-display-md text-ivory mb-8">
                Lo que garantizamos en cada proyecto
              </h2>
              <p className="text-body-lg text-sand">
                Estamos empezando, pero eso no significa entregar menos. Significa
                que cada proyecto nos importa de verdad — porque nuestra reputación
                se construye proyecto a proyecto.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="space-y-4">
                {standards.map((standard) => (
                  <li
                    key={standard}
                    className="text-body text-sand flex items-start gap-4 border-t border-graphite/40 pt-4"
                  >
                    <span className="text-ember shrink-0" aria-hidden="true">
                      —
                    </span>
                    {standard}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
