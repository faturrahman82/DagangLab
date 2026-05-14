import { Suspense } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { SimulationSetupForm } from "@/features/simulation/simulation-setup-form";

export default function NewSimulationPage() {
  return (
    <AppShell title="Simulasi Baru">
      <main className="space-y-6">
      <Suspense fallback={<div className="rounded-3xl bg-white p-6 font-bold">Memuat form...</div>}>
        <SimulationSetupForm />
      </Suspense>
      </main>
    </AppShell>
  );
}
