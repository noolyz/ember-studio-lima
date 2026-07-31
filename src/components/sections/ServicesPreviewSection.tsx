import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { services } from "@/data/services";

export function ServicesPreviewSection() {
  return (
    <section className="section-padding bg-cream">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16 md:mb-20">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel>Servicios</SectionLabel>
              <h2 className="text-display-lg text-ink mb-6">
                Lo que hacemos por ti
              </h2>
              <p className="text-body-lg text-stone max-w-md mb-8">
                Diseño, desarrollo y soporte — todo lo necesario para que tu
                negocio tenga un sitio web que funcione y se vea profesional.
              </p>
              <LinkArrow href="/services">Ver todos los servicios</LinkArrow>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
