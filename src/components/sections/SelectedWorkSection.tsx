import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LinkArrow } from "@/components/ui/LinkArrow";
import { getFeaturedProjects } from "@/data/projects";

export function SelectedWorkSection() {
  const featured = getFeaturedProjects();

  return (
    <section className="section-padding bg-ivory">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <Reveal>
            <SectionLabel>Proyectos seleccionados</SectionLabel>
            <h2 className="text-display-lg text-ink max-w-2xl">
              Proyectos que hablan por sí solos
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <LinkArrow href="/work">Ver todos los proyectos</LinkArrow>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 md:gap-y-20">
          {featured.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              size={i === 0 ? "large" : "default"}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
