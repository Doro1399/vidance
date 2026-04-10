import Link from "next/link";
import { type ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold tracking-wide transition-all duration-out ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-cream-50 shadow-soft hover:bg-plum-deep hover:shadow-card hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-cream-50 text-ink border border-[var(--border-hairline)] shadow-soft hover:border-sand hover:shadow-card-hover hover:-translate-y-0.5 active:translate-y-0",
  ghost:
    "text-ink-muted hover:text-ink hover:bg-cream-200/60 border border-transparent",
};

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  type = "button",
  disabled,
  onClick,
}: ButtonProps) {
  const styles = `${base} ${variants[variant]} ${disabled ? "opacity-50 pointer-events-none" : ""} ${className}`;

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={styles} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
