import { AppShell } from "@/components/layout/app-shell";
import { MarketEventView } from "@/features/simulation/market-event-view";

export default async function MarketEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <AppShell title="Event Pasar">
      <MarketEventView simulationId={id} />
    </AppShell>
  );
}
