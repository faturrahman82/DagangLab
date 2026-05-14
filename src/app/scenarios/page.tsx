import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { ScenarioList } from "@/features/scenarios/scenario-list";

export default function ScenariosPage() {
  return (
    <AppShell title="Perpustakaan Skenario">
      <main className="space-y-6">
      <Card>
        <p className="text-sm font-bold text-primary">Perpustakaan Skenario</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
          Pilih bisnis virtual yang ingin kamu jalankan.
        </h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          Setiap skenario memiliki modal, target pasar, risiko, dan kondisi kompetitor berbeda.
        </p>
      </Card>
      <ScenarioList />
      </main>
    </AppShell>
  );
}
