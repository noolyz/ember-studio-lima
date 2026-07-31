"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  /** Animate on mount — use for hero / above-the-fold headlines */
  immediate?: boolean;
}

export function TextReveal({
  text,
  className,
  as: Tag = "h1",
  delay = 0,
  immediate = false,
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [ready, setReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(" ");

  useEffect(() => {
    setReady(true);
  }, []);

  if (prefersReducedMotion) {
    return <Tag className={cn(className)}>{text}</Tag>;
  }

  // Before hydration: render visible text so the page is never blank
  if (!ready) {
    return <Tag className={cn(className)}>{text}</Tag>;
  }

  const shouldAnimate = immediate || isInView;

  return (
    <div ref={ref}>
      <Tag className={cn("overflow-hidden", className)}>
        {words.map((word, i) => (
          <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              animate={shouldAnimate ? { y: 0 } : { y: "110%" }}
              transition={{
                duration: 0.8,
                delay: delay + i * 0.04,
                ease: EASE,
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
