"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index?: number;
  size?: "default" | "large";
}

export function ProjectCard({ project, index = 0, size = "default" }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link href={`/work/${project.slug}`} className="group block">
        <div
          className={cn(
            "relative overflow-hidden mb-6",
            size === "large" ? "aspect-[16/10]" : "aspect-[4/3]",
          )}
        >
          <div
            className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]"
            style={{
              backgroundColor: project.color,
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <ProjectVisual category={project.category} />
          </div>
          <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-500" />
        </div>

        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-display-md text-ink mb-1 group-hover:text-ember-muted transition-colors duration-300">
              {project.title}
            </h3>
            <p className="text-caption text-stone">{project.category}</p>
          </div>
          <span className="text-caption text-stone mt-2">{project.year}</span>
        </div>
      </Link>
    </motion.article>
  );
}

function ProjectVisual({ category }: { category: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-8">
      <div className="w-full max-w-[70%] aspect-[3/4] bg-ivory/5 border border-ivory/10 backdrop-blur-sm flex flex-col justify-between p-6 md:p-8">
        <span className="text-label text-ivory/40">{category}</span>
        <div className="space-y-3">
          <div className="h-px bg-ivory/20 w-full" />
          <div className="h-px bg-ivory/10 w-2/3" />
          <div className="h-px bg-ivory/10 w-1/2" />
        </div>
      </div>
    </div>
  );
}
