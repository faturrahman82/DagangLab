import { forwardRef, type InputHTMLAttributes, type SelectHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        className={cn(
          "h-11 w-full rounded-xl border border-border bg-white px-4 text-sm font-semibold outline-none transition focus:border-primary focus:ring-4 focus:ring-soft-blue",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-11 w-full rounded-xl border border-border bg-white px-4 text-sm font-semibold outline-none transition focus:border-primary focus:ring-4 focus:ring-soft-blue",
        className,
      )}
      {...props}
    />
  );
}
