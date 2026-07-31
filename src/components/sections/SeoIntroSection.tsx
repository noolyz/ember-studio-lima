import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import Link from "next/link";

export function SeoIntroSection() {
  return (
    <section className="py-16 md:py-20 bg-ivory border-t border-graphite/10">
      <Container>
        <Reveal>
          <SectionLabel>Ember Studio Lima</SectionLabel>
          <h2 className="text-display-md text-ink mb-6 max-w-3xl">
            Diseño y desarrollo web en Lima, Perú
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-body text-stone max-w-4xl">
            <p>
              <strong className="text-ink font-medium">Ember Studio</strong> es un
              estudio de diseño web en Lima fundado en 2026. Ayudamos a
              emprendedores, tiendas y profesionales a tener una página web
              clara, moderna y que genere confianza — sin precios inflados ni
              procesos complicados.
            </p>
            <p>
              Si buscas crear una landing page, rediseñar tu sitio o lanzar tu
              primera página web en Lima, trabajamos contigo de principio a fin.
              Atendemos clientes en Lima Metropolitana y en todo el Perú de forma
              remota.{" "}
              <Link href="/pricing" className="text-ink link-underline">
                Ver precios
              </Link>{" "}
              o{" "}
              <Link href="/contact" className="text-ink link-underline">
                escríbenos
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
