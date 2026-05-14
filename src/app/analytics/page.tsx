import { AppShell } from "@/components/layout/app-shell";
import { AnalyticsSummary } from "@/features/analytics/analytics-summary";

export default function AnalyticsPage() {
  return (
    <AppShell title="Analitik">
      <AnalyticsSummary />
    </AppShell>
  );
}
