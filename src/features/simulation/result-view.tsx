"use client";

import Link from "next/link";
import { Bot, CircleDollarSign, Package, Star } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { Card } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { apiFetch } from "@/lib/api-client";
import { formatCurrency } from "@/lib/format";
import type { MentorMessage, RoundResult, Simulation, SimulationDay } from "@/lib/supabase/types";
import type { HiddenEffect, OutcomeExplanation } from "@/server/round-learning";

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
  hiddenEffects: HiddenEffect[];
  isCompleted: boolean;
  mentor: MentorMessage | null;
  outcome: OutcomeExplanation | null;
  previousHiddenEffects: HiddenEffect[];
  result: RoundResult | null;
  simulation: Simulation;
};

export function ResultView({ simulationId }: { simulationId: string }) {
  const { data, isLoading, isError } = useQuery({
    queryFn: () => apiFetch<LatestResultPayload>(`/api/simulations/${simulationId}/latest-result`),
    queryKey: ["latest-result", simulationId],
  });
  const result = data?.result;
  const day = data?.day;
  const mentorText =
    data?.mentor?.content ??
    "Belum ada hasil ronde. Jalankan keputusan harian di Command Center untuk melihat feedback Mentor AI.";
  const completed = Boolean(data?.isCompleted);

  return (
    <main className="space-y-6">
      {isError ? (
        <p className="rounded-2xl bg-soft-coral p-4 text-sm font-bold text-risk">
          Hasil belum bisa dimuat. Pastikan simulasi milik akun yang sedang login.
        </p>
      ) : null}
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={<CircleDollarSign size={20} />} label="Omzet" value={isLoading ? "..." : formatCurrency(result?.revenue ?? 0)} />
        <StatCard icon={<CircleDollarSign size={20} />} label="Profit" tone={(result?.profit ?? 0) >= 0 ? "green" : "coral"} value={isLoading ? "..." : formatCurrency(result?.profit ?? 0)} />
        <StatCard icon={<Package size={20} />} label="Stok tersisa" tone="yellow" value={String(result?.remaining_stock ?? 0)} />
        <StatCard icon={<Star size={20} />} label="Rating" tone="green" value={day ? `${Number(day.customer_rating).toFixed(1)}/5` : "-"} />
      </div>
      {completed && data?.finalSummary ? (
        <Card>
          <p className="text-sm font-bold text-primary">Simulasi Selesai</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
            Rekap akhir {data.finalSummary.dailyHistory.length} hari sudah siap.
          </h2>
          <p className="mt-3 max-w-3xl text-sm font-semibold leading-6 text-muted">
            Detail riwayat harian dipindahkan ke Laporan Akhir supaya halaman hasil tetap fokus
            pada pembelajaran hari terakhir.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            <StatCard icon={<CircleDollarSign size={20} />} label="Total omzet" value={formatCurrency(data.finalSummary.totalRevenue)} />
            <StatCard icon={<CircleDollarSign size={20} />} label="Total profit" tone={data.finalSummary.totalProfit >= 0 ? "green" : "coral"} value={formatCurrency(data.finalSummary.totalProfit)} />
            <StatCard icon={<Package size={20} />} label="Produk terjual" tone="yellow" value={String(data.finalSummary.totalProductsSold)} />
            <StatCard icon={<Star size={20} />} label="Rating rata-rata" tone="green" value={`${data.finalSummary.averageRating.toFixed(1)}/5`} />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="inline-flex h-11 rounded-full bg-primary px-5 py-3 text-sm font-extrabold text-white" href={`/simulations/${simulationId}/report`}>
              Lihat Laporan Akhir
            </Link>
            <Link className="inline-flex h-11 rounded-full border border-border bg-white px-5 py-3 text-sm font-extrabold" href="/history">
              Lihat Riwayat
            </Link>
            <Link className="inline-flex h-11 rounded-full border border-border bg-white px-5 py-3 text-sm font-extrabold" href="/simulations/new">
              Simulasi Baru
            </Link>
          </div>
        </Card>
      ) : null}
      {data?.outcome ? (
        <Card>
          <p className="text-sm font-bold text-primary">Kenapa hasilnya begini?</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
            {result && result.profit >= 0 ? "Hari ini untung." : "Hari ini jadi bahan belajar."}
          </h2>
          <p className="mt-3 text-sm font-semibold leading-7 text-muted">
            {data.outcome.summary}
          </p>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            <LearningBlock
              items={data.outcome.mainFactors}
              title="Faktor utama"
            />
            <LearningBlock
              items={[data.outcome.lesson]}
              title="Pelajaran hari ini"
            />
            <LearningBlock
              items={[data.outcome.nextSuggestion]}
              title="Saran hari berikutnya"
            />
          </div>
        </Card>
      ) : null}
      {!completed && data?.hiddenEffects?.length ? (
        <Card>
          <p className="text-sm font-bold text-primary">Efek tersembunyi hari ini</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
            Dampak kecil yang bisa terasa besok.
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {data.hiddenEffects.map((effect) => (
              <div className="rounded-2xl bg-surface-soft p-4" key={effect.id}>
                <p className="font-extrabold">{effect.title}</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-muted">
                  {effect.description}
                </p>
                <p className="mt-3 rounded-xl bg-white p-3 text-sm font-bold leading-6 text-primary">
                  {effect.nextDayImpact}
                </p>
              </div>
            ))}
          </div>
        </Card>
      ) : null}
      <Card>
        <div className="flex items-start gap-4">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-soft-blue text-primary">
            <Bot size={24} />
          </div>
          <div>
            <p className="text-sm font-bold text-primary">Penjelasan Mentor AI</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
              {result ? `Hasil hari ${result.day_number}` : "Belum ada ronde berjalan"}
            </h2>
            {data?.mentor?.ai_model ? (
              <span className="mt-3 inline-flex rounded-full bg-soft-blue px-3 py-1 text-xs font-extrabold text-primary">
                Model: {data.mentor.ai_model}
              </span>
            ) : null}
            <p className="mt-3 text-sm font-semibold leading-7 text-muted">{mentorText}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {completed ? (
                <>
                  <Link className="inline-flex h-11 rounded-full bg-primary px-5 py-3 text-sm font-extrabold text-white" href={`/simulations/${simulationId}/report`}>
                    Lihat Laporan Akhir
                  </Link>
                  <Link className="inline-flex h-11 rounded-full border border-border bg-white px-5 py-3 text-sm font-extrabold" href="/simulations/new">
                    Simulasi Baru
                  </Link>
                  <Link className="inline-flex h-11 rounded-full border border-border bg-white px-5 py-3 text-sm font-extrabold" href="/history">
                    Lihat Riwayat
                  </Link>
                </>
              ) : (
                <Link className="inline-flex h-11 rounded-full bg-primary px-5 py-3 text-sm font-extrabold text-white" href={`/simulations/${simulationId}/command-center`}>
                  Lanjut ke Hari Berikutnya
                </Link>
              )}
              <Link className="inline-flex h-11 rounded-full border border-border bg-white px-5 py-3 text-sm font-extrabold" href="/mentor">
                Tanya Mentor
              </Link>
              <Link className="inline-flex h-11 rounded-full border border-border bg-white px-5 py-3 text-sm font-extrabold" href={`/simulations/${simulationId}/report`}>
                Lihat Laporan
              </Link>
            </div>
          </div>
        </div>
      </Card>
    </main>
  );
}

function LearningBlock({ items, title }: { items: string[]; title: string }) {
  return (
    <div className="rounded-2xl bg-surface-soft p-4">
      <p className="text-sm font-extrabold text-foreground">{title}</p>
      <ul className="mt-3 space-y-2 text-sm font-semibold leading-6 text-muted">
        {items.map((item) => (
          <li className="flex gap-2" key={item}>
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
