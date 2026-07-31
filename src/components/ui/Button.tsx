import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "light" | "ghost";

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-ivory border border-ink hover:bg-charcoal hover:text-ivory",
  secondary:
    "bg-transparent text-ink border border-ink hover:bg-ink hover:!text-ivory",
  light:
    "bg-transparent text-ivory border border-ivory hover:bg-ivory hover:!text-ink",
  ghost:
    "bg-transparent text-ink border border-transparent hover:border-graphite/30",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  onClick,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center px-8 py-4 text-label transition-all duration-500",
    variants[variant],
    className,
  );

  const style = { transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" };

  if (href) {
    return (
      <Link href={href} className={classes} style={style}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} style={style} onClick={onClick}>
      {children}
    </button>
  );
}
