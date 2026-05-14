import { AppShell } from "@/components/layout/app-shell";
import { ResultView } from "@/features/simulation/result-view";

export default async function RoundResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <AppShell title="Hasil Harian">
      <ResultView simulationId={id} />
    </AppShell>
  );
}
