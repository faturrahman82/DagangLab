import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  tone = "blue",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "blue" | "green" | "yellow" | "coral" | "gray";
}) {
  const tones = {
    blue: "bg-soft-blue text-primary",
    coral: "bg-soft-coral text-risk",
    gray: "bg-slate-100 text-muted",
    green: "bg-soft-green text-growth",
    yellow: "bg-soft-yellow text-warning",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
