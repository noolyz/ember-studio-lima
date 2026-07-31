import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/ui/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { studioInfo } from "@/data/site";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contacto — Cotiza tu Sitio Web",
  description:
    "Contacta a Ember Studio Lima para cotizar tu página web. Respondemos en 1 a 2 días hábiles. Diseño y desarrollo web en Lima, Perú.",
  path: "/contact",
  keywords: ["contacto diseño web lima", "cotizar pagina web lima"],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Contacto", path: "/contact" },
        ])}
      />
      <PageHero
        label="Contacto"
        title="Cuéntanos sobre tu proyecto"
        description="Rellena el formulario y te respondemos pronto. Sin compromiso — solo queremos entender qué necesitas."
      />

      <section className="section-padding bg-ivory">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel>Contacto</SectionLabel>
                <h2 className="text-display-md text-ink mb-8">
                  Hablemos
                </h2>
                <p className="text-body-lg text-stone mb-12">
                  Respondemos en 1 a 2 días hábiles. Si prefieres escribirnos
                  directo, usa el email de abajo.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="space-y-8">
                  <div>
                    <p className="text-label text-stone mb-2">Email</p>
                    <a
                      href={`mailto:${studioInfo.email}`}
                      className="text-body-lg text-ink link-underline"
                    >
                      {studioInfo.email}
                    </a>
                  </div>

                  <div>
                    <p className="text-label text-stone mb-2">Ubicación</p>
                    <p className="text-body text-stone">{studioInfo.location}</p>
                  </div>

                  <div>
                    <p className="text-label text-stone mb-2">Tiempo de respuesta</p>
                    <p className="text-body text-stone">1 a 2 días hábiles</p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2} className="mt-16 pt-8 border-t border-graphite/15">
                <SectionLabel>Preferencia</SectionLabel>
                <p className="text-body text-stone">
                  Si quieres una llamada o videollamada antes de decidir,
                  menciónalo en el formulario y coordinamos por WhatsApp.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal delay={0.15}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24 bg-cream">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <SectionLabel>Qué pasa después</SectionLabel>
              <h2 className="text-display-md text-ink mb-8">
                Pasos simples
              </h2>
              <ol className="space-y-6">
                {[
                  {
                    step: "01",
                    text: "Leemos tu mensaje y te respondemos en 1 a 2 días hábiles.",
                  },
                  {
                    step: "02",
                    text: "Si encaja, coordinamos una llamada corta para entender mejor tu proyecto.",
                  },
                  {
                    step: "03",
                    text: "Te mandamos una propuesta con precio, plazo y qué incluye.",
                  },
                  {
                    step: "04",
                    text: "Si te parece bien, arrancamos. Adelanto del 50% y manos a la obra.",
                  },
                ].map((item) => (
                  <li key={item.step} className="flex gap-6">
                    <span className="text-label text-ember shrink-0">{item.step}</span>
                    <p className="text-body text-stone">{item.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
