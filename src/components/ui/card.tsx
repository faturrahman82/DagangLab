import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn("rounded-[1.5rem] border border-border bg-white p-6 shadow-sm", className)}
    >
      {children}
    </section>
  );
}
