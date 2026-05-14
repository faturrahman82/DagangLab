import { type ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "success" | "danger";
};

export function Button({
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  const variants = {
    danger: "bg-risk text-white hover:bg-risk/90",
    ghost: "bg-transparent text-muted hover:bg-surface-soft",
    primary: "bg-primary text-white hover:bg-primary-dark",
    secondary: "border border-border bg-white text-foreground hover:border-primary/50",
    success: "bg-growth text-white hover:bg-growth/90",
  };

  return (
    <button
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-extrabold shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        className,
      )}
      type={type}
      {...props}
    />
  );
}
