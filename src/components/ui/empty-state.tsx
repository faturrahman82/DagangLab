import { Button } from "@/components/ui/button";

export function EmptyState({
  action,
  description,
  title,
}: {
  action?: React.ReactNode;
  description: string;
  title: string;
}) {
  return (
    <div className="rounded-[1.5rem] border border-dashed border-border bg-surface-soft p-10 text-center">
      <p className="text-xl font-extrabold">{title}</p>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export function BackToDashboardButton() {
  return <Button>Ke Dashboard</Button>;
}
