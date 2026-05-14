"use client";

import { BarChart3, CircleDollarSign, Package, Star } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { StatCard } from "@/components/ui/stat-card";
import { PerformanceChart } from "@/features/analytics/performance-chart";
import { AiRecommendationPanel } from "@/features/mentor/ai-recommendation-panel";
import { apiFetch } from "@/lib/api-client";
import { formatCurrency } from "@/lib/format";
import type { UserAnalytics } from "@/lib/supabase/types";

export function AnalyticsSummary() {
  const { data, isError, isLoading } = useQuery({
    queryFn: () => apiFetch<UserAnalytics>("/api/analytics"),
    queryKey: ["analytics"],
  });

  return (
    <main className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={<CircleDollarSign size={20} />} label="Total omzet" value={isLoading ? "..." : formatCurrency(data?.total_revenue ?? 0)} />
        <StatCard icon={<BarChart3 size={20} />} label="Total profit" tone="green" value={isLoading ? "..." : formatCurrency(data?.total_profit ?? 0)} />
        <StatCard icon={<Package size={20} />} label="Simulasi aktif" tone="yellow" value={isLoading ? "..." : String(data?.active_count ?? 0)} />
        <StatCard icon={<Star size={20} />} label="Rating rata-rata" tone="green" value={data?.average_rating ? data.average_rating.toFixed(1) : "-"} />
      </div>
      <Card>
        <p className="text-sm font-bold text-primary">Revenue vs Profit</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
          Tren performa dari ronde simulasi yang sudah kamu jalankan.
        </h2>
        {isError ? (
          <p className="mt-5 rounded-2xl bg-soft-coral p-4 text-sm font-bold text-risk">
            Analitik belum bisa dimuat dari Supabase.
          </p>
        ) : null}
        {!isLoading && !isError && !data?.chart.length ? (
          <div className="mt-5">
            <EmptyState
              description="Jalankan minimal satu ronde simulasi agar grafik revenue, profit, dan rating muncul."
              title="Belum ada data ronde"
            />
          </div>
        ) : (
          <PerformanceChart data={data?.chart ?? []} />
        )}
      </Card>
      <AiRecommendationPanel prompt="Berdasarkan dashboard analitik simulasi bisnis, beri 3 rekomendasi strategi belajar untuk meningkatkan profit, stok, dan rating pelanggan." />
    </main>
  );
}
