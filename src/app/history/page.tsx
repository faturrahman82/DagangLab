import Link from "next/link";

import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { HistoryList } from "@/features/history/history-list";

export default function HistoryPage() {
  return (
    <AppShell title="Riwayat Simulasi">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-primary">Riwayat</p>
            <h2 className="mt-2 text-3xl font-extrabold">Simulasi yang pernah kamu jalankan.</h2>
          </div>
          <Link className="rounded-full bg-primary px-5 py-3 text-sm font-extrabold text-white" href="/simulations/new">
            Baru
          </Link>
        </div>
        <HistoryList />
      </Card>
    </AppShell>
  );
}
