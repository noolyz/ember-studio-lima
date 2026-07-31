"use client";

import { motion } from "framer-motion";
import type { ProcessStep } from "@/types";
import { cn } from "@/lib/utils";

interface ProcessStepCardProps {
  step: ProcessStep;
  index?: number;
}

export function ProcessStepCard({ step, index = 0 }: ProcessStepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group"
    >
      <div className="flex items-baseline gap-6 mb-4">
        <span className="text-label text-ember">{step.number}</span>
        <span className="text-caption text-stone">{step.duration}</span>
      </div>
      <h3 className="font-display text-display-md text-ink mb-4">{step.title}</h3>
      <p className="text-body text-stone max-w-md">{step.description}</p>
    </motion.div>
  );
}

interface ProcessTimelineProps {
  steps: ProcessStep[];
  variant?: "grid" | "list";
}

export function ProcessTimeline({ steps, variant = "grid" }: ProcessTimelineProps) {
  return (
    <div
      className={cn(
        variant === "grid"
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16"
          : "space-y-16 md:space-y-24",
      )}
    >
      {steps.map((step, i) => (
        <ProcessStepCard key={step.number} step={step} index={i} />
      ))}
    </div>
  );
}
