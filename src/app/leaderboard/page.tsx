import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { LeaderboardList } from "@/features/leaderboard/leaderboard-list";

export default function LeaderboardPage() {
  return (
    <AppShell title="Leaderboard">
      <Card>
        <p className="text-sm font-bold text-primary">Ranking</p>
        <h2 className="mt-2 text-3xl font-extrabold">Pemain dengan keputusan terbaik.</h2>
        <LeaderboardList />
      </Card>
    </AppShell>
  );
}
