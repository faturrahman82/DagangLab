import { AppShell } from "@/components/layout/app-shell";
import { CommandCenter } from "@/features/simulation/command-center";

export default async function CommandCenterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <AppShell title="Command Center">
      <CommandCenter simulationId={id} />
    </AppShell>
  );
}
