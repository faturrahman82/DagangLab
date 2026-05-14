"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { apiFetch } from "@/lib/api-client";
import { formatCurrency } from "@/lib/format";
import type { Simulation, SimulationDay } from "@/lib/supabase/types";

type LatestResultPayload = {
  day: SimulationDay | null;
  finalSummary: {
    averageRating: number;
    bestDay: { day_number: number; profit: number; revenue: number } | null;
    dailyHistory: Array<{
      customer_rating: number;
      day_number: number;
      products_sold: number;
      profit: number;
      revenue: number;
    }>;
    totalProductsSold: number;
    totalProfit: number;
    totalRevenue: number;
    worstDay: { day_number: number; profit: number; revenue: number } | null;
  } | null;
  isCompleted: boolean;
  simulation: Simulation;
};

export function ReportView({ simulationId }: { simulationId: string }) {
  const { data, isError, isLoading } = useQuery({
    queryFn: () => apiFetch<LatestResultPayload>(`/api/simulations/${simulationId}/latest-result`),
    queryKey: ["report", simulationId],
  });
  const simulation = data?.simulation;
  const finalSummary = data?.finalSummary;
  const bestDay = finalSummary?.bestDay?.day_number
    ? `Hari ${finalSummary.bestDay.day_number}`
    : data?.day?.day_number
      ? `Hari ${data.day.day_number}`
      : "Belum ada";

  return (
    <main className="space-y-6">
      <Card>
        <Badge tone={data?.isCompleted ? "green" : "yellow"}>
          {data?.isCompleted ? "Laporan Akhir" : "Laporan Sementara"}
        </Badge>
        <h2 className="mt-4 text-4xl font-extrabold tracking-tight">
          Rank: {simulation?.final_rank ?? "Dalam Proses"}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-muted">
          {isError
            ? "Laporan belum bisa dimuat. Pastikan simulasi ini milik akun yang sedang login."
            : "Laporan ini membaca progres simulasi dari database, termasuk total performa dan riwayat harian."}
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl bg-surface-soft p-5 text-lg font-extrabold">
            Total Omzet {isLoading ? "..." : formatCurrency(finalSummary?.totalRevenue ?? simulation?.total_revenue ?? 0)}
          </div>
          <div className="rounded-2xl bg-surface-soft p-5 text-lg font-extrabold">
            Total Profit {isLoading ? "..." : formatCurrency(finalSummary?.totalProfit ?? simulation?.total_profit ?? 0)}
          </div>
          <div className="rounded-2xl bg-surface-soft p-5 text-lg font-extrabold">
            Best Day {bestDay}
          </div>
          <div className="rounded-2xl bg-surface-soft p-5 text-lg font-extrabold">
            Rating {finalSummary ? finalSummary.averageRating.toFixed(1) : simulation ? Number(simulation.customer_rating).toFixed(1) : "-"}/5
          </div>
        </div>
        {finalSummary ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-surface-soft p-4">
              <p className="text-sm font-bold text-muted">Hari terbaik</p>
              <p className="mt-1 text-xl font-extrabold">
                {finalSummary.bestDay
                  ? `Hari ${finalSummary.bestDay.day_number} (${formatCurrency(finalSummary.bestDay.profit)})`
                  : "-"}
              </p>
            </div>
            <div className="rounded-2xl bg-surface-soft p-4">
              <p className="text-sm font-bold text-muted">Hari paling berat</p>
              <p className="mt-1 text-xl font-extrabold">
                {finalSummary.worstDay
                  ? `Hari ${finalSummary.worstDay.day_number} (${formatCurrency(finalSummary.worstDay.profit)})`
                  : "-"}
              </p>
            </div>
          </div>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="inline-flex h-11 rounded-full bg-primary px-5 py-3 text-sm font-extrabold text-white" href="/scenarios">
            Mulai Skenario Baru
          </Link>
          {data?.isCompleted ? null : (
            <Link className="inline-flex h-11 rounded-full border border-border bg-white px-5 py-3 text-sm font-extrabold" href={`/simulations/${simulationId}/command-center`}>
              Lanjutkan Simulasi
            </Link>
          )}
          <Link className="inline-flex h-11 rounded-full border border-border bg-white px-5 py-3 text-sm font-extrabold" href="/history">
            Riwayat
          </Link>
        </div>
      </Card>

      {finalSummary?.dailyHistory?.length ? (
        <Card>
          <p className="text-sm font-bold text-primary">Riwayat harian</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
            Performa dari hari ke hari.
          </h2>
          <div className="mt-6 overflow-hidden rounded-2xl border border-border">
            {finalSummary.dailyHistory.map((item) => (
              <div className="grid gap-3 border-b border-border p-4 text-sm font-bold last:border-b-0 md:grid-cols-5" key={item.day_number}>
                <p>Hari {item.day_number}</p>
                <p>Omzet {formatCurrency(item.revenue)}</p>
                <p className={item.profit >= 0 ? "text-growth" : "text-risk"}>
                  Profit {formatCurrency(item.profit)}
                </p>
                <p>{item.products_sold} terjual</p>
                <p>Rating {Number(item.customer_rating).toFixed(1)}</p>
              </div>
            ))}
          </div>
        </Card>
      ) : null}
    </main>
  );
}
