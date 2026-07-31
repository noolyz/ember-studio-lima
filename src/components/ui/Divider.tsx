import { cn } from "@/lib/utils";

interface DividerProps {
  className?: string;
  dark?: boolean;
}

export function Divider({ className, dark = false }: DividerProps) {
  return (
    <hr
      className={cn(
        "border-0 h-px w-full",
        dark ? "bg-graphite/40" : "bg-graphite/15",
        className,
      )}
    />
  );
}
