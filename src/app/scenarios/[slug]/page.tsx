import { AppShell } from "@/components/layout/app-shell";
import { ScenarioDetail } from "@/features/scenarios/scenario-detail";

export default async function ScenarioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <AppShell title="Detail Skenario">
      <ScenarioDetail slug={slug} />
    </AppShell>
  );
}
