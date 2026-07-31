"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { imageReveal } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ImageReveal({ children, className, delay = 0 }: ImageRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: imageReveal.hidden,
        visible: {
          ...imageReveal.visible,
          transition: {
            ...imageReveal.visible.transition,
            delay,
          },
        },
      }}
      className={cn("overflow-hidden", className)}
    >
      {children}
    </motion.div>
  );
}
