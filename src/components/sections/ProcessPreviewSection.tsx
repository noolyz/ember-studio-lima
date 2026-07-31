import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ProcessStepCard } from "@/components/ui/ProcessStepCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { processSteps } from "@/data/process";

export function ProcessPreviewSection() {
  const preview = processSteps.slice(0, 4);

  return (
    <section className="section-padding bg-ivory">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <Reveal>
            <SectionLabel>Proceso</SectionLabel>
            <h2 className="text-display-lg text-ink max-w-2xl">
              Un camino deliberado de la visión al lanzamiento
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <LinkArrow href="/process">Ver proceso completo</LinkArrow>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {preview.map((step, i) => (
            <ProcessStepCard key={step.number} step={step} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
