"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LinkArrowProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export function LinkArrow({ href, children, className, dark = false }: LinkArrowProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 text-label link-underline",
        dark ? "text-ivory" : "text-ink",
        className,
      )}
    >
      <span>{children}</span>
      <motion.span
        className="inline-block"
        initial={false}
        whileHover={{ x: 4 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      >
        &rarr;
      </motion.span>
    </Link>
  );
}
