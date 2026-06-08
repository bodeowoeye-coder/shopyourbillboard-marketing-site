import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "owner" | "ghost";
};

const variants = {
  primary: "bg-gold text-ink hover:bg-[#e2b958]",
  secondary: "border border-white/55 text-white hover:bg-white/10",
  owner: "border-2 border-[#20d3ff] bg-[#063b8f] text-white shadow-[0_0_0_3px_rgba(32,211,255,0.2),0_16px_34px_rgba(6,59,143,0.34)] hover:bg-[#052f72]",
  ghost: "border border-ink/20 text-ink hover:bg-ink hover:text-white"
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-lg px-5 py-3 text-sm font-extrabold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
