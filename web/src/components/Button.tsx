import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-primary text-white hover:bg-secondary border-2 border-primary hover:border-secondary",
  secondary: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  light: "bg-white text-primary border-2 border-white hover:bg-surface",
  outlineLight: "border-2 border-white text-white hover:bg-white hover:text-primary",
  accent: "bg-accent text-primary border-2 border-accent hover:bg-accent-soft hover:border-accent-soft",
} as const;

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
}: {
  href: string;
  variant?: keyof typeof variants;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-block rounded px-6 py-3.5 text-center text-sm font-extrabold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
