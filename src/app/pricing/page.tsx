import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { PricingCard } from "@/components/ui/PricingCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { pricingTiers, customProjectNote } from "@/data/pricing";
import {
  createPageMetadata,
  getBreadcrumbJsonLd,
  getFaqJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Precios de Páginas Web en Lima",
  description:
    "Precios de Ember Studio Lima: landing page desde $600, sitio web profesional $1,000 y paquete completo $1,800. Diseño y desarrollo web en Lima, Perú.",
  path: "/pricing",
  keywords: [
    "precio pagina web lima",
    "cuanto cuesta una pagina web lima",
    "landing page precio lima",
  ],
});

const inclusions = [
  "Atención directa con nosotros en todo el proyecto",
  "Diseño y desarrollo incluidos",
  "Sitio que se ve bien en celular",
  "El sitio es tuyo — te lo entregamos completo",
  "Plazos claros desde el inicio",
  "Comunicación por WhatsApp o email",
];

const faqItems = [
  {
    question: "¿Cómo funciona el pago?",
    answer:
      "Se pide un adelanto del 50% para arrancar y el resto al entregar. Aceptamos transferencia, Yape o Plin.",
  },
  {
    question: "¿Qué necesito tener listo antes de empezar?",
    answer:
      "Tu logo (si tienes), textos o una idea clara de qué quieres comunicar, fotos de tu negocio si las tienes, y referencias de sitios que te gusten. Si no tienes todo, te ayudamos a definirlo.",
  },
  {
    question: "¿El dominio y hosting están incluidos?",
    answer:
      "No están incluidos en el precio, pero te guiamos paso a paso para contratarlos. El costo anual de dominio + hosting suele ser entre $40 y $80.",
  },
  {
    question: "¿Puedo pedir cambios después de entregado?",
    answer:
      "Cada paquete incluye rondas de revisiones durante el desarrollo. Cambios adicionales después del lanzamiento se cotizan por separado o puedes contratar un plan de mantenimiento.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          getFaqJsonLd(faqItems),
          getBreadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Precios", path: "/pricing" },
          ]),
        ]}
      />
      <PageHero
        label="Precios"
        title="Paquetes claros, entrega rápida"
        description="Somos dos personas, no una fábrica. Cada paquete incluye diseño, desarrollo y lo necesario para lanzar — con precio y plazo definidos desde el primer mensaje."
      />

      <section className="section-padding bg-ivory">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {pricingTiers.map((tier, i) => (
              <PricingCard key={tier.name} tier={tier} index={i} />
            ))}
          </div>

          <Reveal className="mt-16 md:mt-24 max-w-2xl mx-auto text-center">
            <p className="text-body text-stone">{customProjectNote}</p>
          </Reveal>
        </Container>
      </section>

      <section className="section-padding bg-cream">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <Reveal>
              <SectionLabel>Todos los paquetes incluyen</SectionLabel>
              <h2 className="text-display-md text-ink mb-8">
                Qué puedes esperar
              </h2>
              <ul className="space-y-4">
                {inclusions.map((item) => (
                  <li
                    key={item}
                    className="text-body text-stone flex items-start gap-4"
                  >
                    <span className="text-ember shrink-0" aria-hidden="true">
                      —
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.15}>
              <SectionLabel>Proyectos a medida</SectionLabel>
              <h2 className="text-display-md text-ink mb-8">
                ¿Necesitas algo diferente?
              </h2>
              <div className="space-y-6 text-body text-stone">
                <p>
                  Si necesitas algo que no cubren los paquetes — más páginas de
                  las habituales, integraciones especiales o un rediseño de un
                  sitio que ya tienes — lo vemos caso por caso y te mandamos
                  una propuesta con precio y plazo.
                </p>
                <p>
                  También ofrecemos mantenimiento mensual: cambios de contenido,
                  correcciones y soporte técnico para que no tengas que
                  preocuparte por lo técnico.
                </p>
                <p>
                  Escríbenos con los detalles y te respondemos en 1 a 2 días
                  hábiles.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-ink text-ivory grain">
        <Container>
          <Reveal className="max-w-2xl">
            <SectionLabel dark>Preguntas frecuentes</SectionLabel>
            <h2 className="text-display-md text-ivory mb-12">
              Preguntas habituales
            </h2>
          </Reveal>

          <div className="space-y-8 max-w-3xl">
            {faqItems.map((item, i) => (
              <Reveal key={item.question} delay={i * 0.08}>
                <div className="border-t border-graphite/40 pt-6">
                  <h3 className="font-display text-xl text-ivory mb-3">
                    {item.question}
                  </h3>
                  <p className="text-body text-sand">{item.answer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
