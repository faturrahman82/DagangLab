import { AppShell } from "@/components/layout/app-shell";
import { AchievementList } from "@/features/achievements/achievement-list";

export default function AchievementsPage() {
  return (
    <AppShell title="Pencapaian">
      <AchievementList />
    </AppShell>
  );
}
