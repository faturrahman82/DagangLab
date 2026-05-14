import { AppShell } from "@/components/layout/app-shell";
import { DashboardSummary } from "@/features/dashboard/dashboard-summary";

export default function DashboardPage() {
  return (
    <AppShell title="Dasbor Utama">
      <DashboardSummary />
    </AppShell>
  );
}
