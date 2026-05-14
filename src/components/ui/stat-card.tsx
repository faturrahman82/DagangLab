import { cn } from "@/lib/utils";

export function StatCard({
  icon,
  label,
  tone = "blue",
  value,
}: {
  icon?: React.ReactNode;
  label: string;
  tone?: "blue" | "green" | "yellow" | "coral";
  value: string;
}) {
  const tones = {
    blue: "bg-soft-blue text-primary",
    coral: "bg-soft-coral text-risk",
    green: "bg-soft-green text-growth",
    yellow: "bg-soft-yellow text-warning",
  };

  return (
    <article className="rounded-[1.5rem] border border-border bg-white p-5 shadow-sm">
      {icon ? (
        <div className={cn("mb-4 flex size-10 items-center justify-center rounded-2xl", tones[tone])}>
          {icon}
        </div>
      ) : null}
      <p className="text-sm font-bold text-muted">{label}</p>
      <p className="mt-1 text-2xl font-extrabold">{value}</p>
    </article>
  );
}
