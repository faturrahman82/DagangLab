import { AppShell } from "@/components/layout/app-shell";
import { ReportView } from "@/features/simulation/report-view";

export default async function FinalReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <AppShell title="Laporan Akhir">
      <ReportView simulationId={id} />
    </AppShell>
  );
}
