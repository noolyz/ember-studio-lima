"use client";

import { motion } from "framer-motion";
import type { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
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
      className="group border-t border-graphite/15 pt-8 pb-4"
    >
      <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-12">
        <span className="text-label text-stone shrink-0 md:w-16">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="flex-1">
          <h3 className="font-display text-display-md text-ink mb-4 group-hover:text-ember-muted transition-colors duration-300">
            {service.title}
          </h3>
          <p className="text-body text-stone max-w-xl">{service.shortDescription}</p>
        </div>
      </div>
    </motion.div>
  );
}
