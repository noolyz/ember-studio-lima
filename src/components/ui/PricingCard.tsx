"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { PricingTier } from "@/types";
import { cn } from "@/lib/utils";

interface PricingCardProps {
  tier: PricingTier;
  index?: number;
}

export function PricingCard({ tier, index = 0 }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={cn(
        "flex flex-col p-8 md:p-10 border transition-colors duration-500",
        tier.highlighted
          ? "bg-ink text-ivory border-ink"
          : "bg-transparent text-ink border-graphite/20 hover:border-graphite/40",
      )}
      style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
    >
      {tier.highlighted && (
        <span className="text-label text-ember mb-6">Más elegido</span>
      )}

      <h3 className="font-display text-display-md mb-2">{tier.name}</h3>
      <p className={cn("text-body-lg mb-1", tier.highlighted ? "text-ivory" : "text-ink")}>
        {tier.price}
      </p>
      <p className={cn("text-caption mb-6", tier.highlighted ? "text-ember" : "text-ember-muted")}>
        {tier.deliveryTime}
      </p>
      <p className={cn("text-body mb-8", tier.highlighted ? "text-sand" : "text-stone")}>
        {tier.description}
      </p>

      <ul className="space-y-3 mb-10 flex-1">
        {tier.features.map((feature) => (
          <li
            key={feature}
            className={cn(
              "text-body flex items-start gap-3",
              tier.highlighted ? "text-sand" : "text-stone",
            )}
          >
            <span className="text-ember mt-1 shrink-0" aria-hidden="true">
              —
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <Link
        href="/contact"
        className={cn(
          "inline-flex items-center justify-center px-8 py-4 text-label transition-all duration-500 border",
          tier.highlighted
            ? "border-ivory text-ivory hover:bg-ivory hover:!text-ink"
            : "border-ink text-ink hover:bg-ink hover:!text-ivory",
        )}
        style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        {tier.cta}
      </Link>
    </motion.div>
  );
}
