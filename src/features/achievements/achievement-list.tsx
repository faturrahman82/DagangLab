"use client";

import { useQuery } from "@tanstack/react-query";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { apiFetch } from "@/lib/api-client";
import type { AchievementWithUnlock } from "@/lib/supabase/types";

export function AchievementList() {
  const { data, isError, isLoading } = useQuery({
    queryFn: () => apiFetch<AchievementWithUnlock[]>("/api/achievements"),
    queryKey: ["achievements"],
  });

  return (
    <main className="space-y-4">
      {isLoading ? (
        <p className="rounded-2xl bg-soft-blue p-4 text-sm font-bold text-primary">
          Memuat pencapaian...
        </p>
      ) : null}
      {isError ? (
        <p className="rounded-2xl bg-soft-coral p-4 text-sm font-bold text-risk">
          Pencapaian belum bisa dimuat dari Supabase.
        </p>
      ) : null}
      {!isLoading && !isError && !data?.length ? (
        <EmptyState
          description="Seed achievement belum tersedia di database atau belum bisa dibaca oleh user ini."
          title="Belum ada pencapaian"
        />
      ) : null}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {(data ?? []).map((achievement) => (
          <Card key={achievement.title}>
            <Badge tone={achievement.unlocked ? "green" : "gray"}>
              {achievement.unlocked ? "Terbuka" : "Terkunci"}
            </Badge>
            <h2 className="mt-4 text-2xl font-extrabold">{achievement.title}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{achievement.description}</p>
          </Card>
        ))}
      </div>
    </main>
  );
}
