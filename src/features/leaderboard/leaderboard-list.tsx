"use client";

import { useQuery } from "@tanstack/react-query";

import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { apiFetch } from "@/lib/api-client";
import { formatCurrency } from "@/lib/format";
import type { LeaderboardEntryWithProfile } from "@/lib/supabase/types";

export function LeaderboardList() {
  const { data, isError, isLoading } = useQuery({
    queryFn: () => apiFetch<LeaderboardEntryWithProfile[]>("/api/leaderboard"),
    queryKey: ["leaderboard"],
  });

  if (isLoading) {
    return <p className="mt-6 rounded-2xl bg-soft-blue p-4 text-sm font-bold text-primary">Memuat leaderboard...</p>;
  }

  if (isError) {
    return <p className="mt-6 rounded-2xl bg-soft-coral p-4 text-sm font-bold text-risk">Leaderboard belum bisa dimuat dari Supabase.</p>;
  }

  if (data?.length) {
    return (
      <div className="mt-6 space-y-3">
        {data.map((entry, index) => (
          <div className="grid items-center gap-4 rounded-2xl bg-surface-soft p-4 md:grid-cols-[70px_1fr_120px_160px]" key={entry.id}>
            <Badge tone={index === 0 ? "yellow" : "blue"}>#{index + 1}</Badge>
            <div>
              <p className="font-extrabold">{entry.display_name}</p>
              <p className="text-sm font-semibold text-muted">{entry.scenario_title ?? entry.difficulty}</p>
            </div>
            <p className="font-extrabold">{entry.score}</p>
            <p className="font-extrabold text-growth">{formatCurrency(entry.total_profit)}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-6">
      <EmptyState
        description="Selesaikan simulasi sampai masuk skor akhir agar namamu tampil di peringkat."
        title="Belum ada peringkat"
      />
    </div>
  );
}
