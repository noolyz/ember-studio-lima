import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export function SectionLabel({ children, className, dark = false }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "text-label mb-6",
        dark ? "text-stone" : "text-ember-muted",
        className,
      )}
    >
      {children}
    </p>
  );
}
