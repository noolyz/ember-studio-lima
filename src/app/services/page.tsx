import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Divider } from "@/components/ui/Divider";
import { services } from "@/data/services";
import {
  createPageMetadata,
  getBreadcrumbJsonLd,
  getServiceListJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Servicios de Diseño y Desarrollo Web",
  description:
    "Servicios de Ember Studio Lima: diseño web, desarrollo, optimización de rendimiento y mantenimiento para negocios en Lima y todo el Perú.",
  path: "/services",
  keywords: ["servicios diseño web lima", "desarrollo web lima precios"],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          getServiceListJsonLd(),
          getBreadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Servicios", path: "/services" },
          ]),
        ]}
      />
      <PageHero
        label="Servicios"
        title="Lo que podemos hacer por tu negocio"
        description="Cuatro servicios claros, sin paquetes inflados ni palabras vacías. Te decimos exactamente qué incluye cada uno y cuánto cuesta."
      />

      <section className="section-padding bg-ivory">
        <Container>
          <div className="space-y-24 md:space-y-32">
            {services.map((service, i) => (
              <article key={service.id} id={service.id}>
                <Reveal>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                    <div className="lg:col-span-4">
                      <SectionLabel>
                        {String(i + 1).padStart(2, "0")} — Servicio
                      </SectionLabel>
                      <h2 className="font-display text-display-md text-ink mb-4">
                        {service.title}
                      </h2>
                      <p className="text-body-lg text-stone">{service.shortDescription}</p>
                    </div>

                    <div className="lg:col-span-7 lg:col-start-6 space-y-8">
                      <p className="text-body text-stone">{service.description}</p>

                      <div>
                        <h3 className="text-label text-ember-muted mb-4">Cómo lo hacemos</h3>
                        <p className="text-body text-stone">{service.approach}</p>
                      </div>

                      <div>
                        <h3 className="text-label text-ember-muted mb-4">Qué incluye</h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="text-body text-stone flex items-start gap-3"
                            >
                              <span className="text-ember shrink-0 mt-1" aria-hidden="true">
                                —
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {i < services.length - 1 && <Divider className="mt-24 md:mt-32" />}
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
