"use client";

import Link from "next/link";
import { Bot, CircleDollarSign, Clock3, Play, Trophy } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { StatCard } from "@/components/ui/stat-card";
import { apiFetch } from "@/lib/api-client";
import { formatCurrency } from "@/lib/format";
import type { Simulation } from "@/lib/supabase/types";

export function DashboardSummary() {
  const { data: simulations, isLoading } = useQuery({
    queryFn: () => apiFetch<Simulation[]>("/api/simulations"),
    queryKey: ["simulations"],
  });
  const activeSimulation = simulations?.find((simulation) => simulation.status === "active");
  const totalProfit = simulations?.reduce((sum, simulation) => sum + simulation.total_profit, 0) ?? 0;
  const bestScore = Math.max(0, ...(simulations?.map((simulation) => simulation.final_score ?? simulation.decision_score) ?? [0]));
  const daysSurvived = simulations?.reduce((sum, simulation) => sum + simulation.current_day - 1, 0) ?? 0;

  return (
    <main className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-[1.5rem] border border-border bg-white p-6 shadow-sm md:flex-row md:items-center">
        <div>
          <p className="text-sm font-bold text-primary">Dasbor Utama</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
            Halo, siap uji strategi bisnismu hari ini?
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Mulai dari skenario warung kecil, ambil keputusan harian, lalu biarkan
            Mentor AI menjelaskan dampaknya.
          </p>
        </div>
        <Link
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white shadow-sm"
          href="/simulations/new"
        >
          <Play size={18} />
          Simulasi Baru
        </Link>
      </section>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={<CircleDollarSign size={20} />} label="Total Profit" value={isLoading ? "..." : formatCurrency(totalProfit)} tone="green" />
        <StatCard icon={<Trophy size={20} />} label="Skor Terbaik" value={String(bestScore)} tone="blue" />
        <StatCard icon={<Clock3 size={20} />} label="Hari Bertahan" value={String(daysSurvived)} tone="yellow" />
        <StatCard icon={<Bot size={20} />} label="Saran AI" value="Siap" tone="coral" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="rounded-[1.5rem] border border-border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-muted">Simulasi Aktif</p>
              <h2 className="mt-1 text-2xl font-extrabold">
                {activeSimulation?.name ?? "Belum ada simulasi berjalan"}
              </h2>
            </div>
            <span className="rounded-full bg-soft-yellow px-3 py-1 text-xs font-bold text-warning">
              {activeSimulation ? `Hari ${activeSimulation.current_day}` : "Siap Main"}
            </span>
          </div>
          <div className="mt-6 rounded-3xl bg-surface-soft p-8 text-center">
            <p className="text-lg font-extrabold">
              {activeSimulation ? "Lanjutkan keputusan harianmu." : "Pilih skenario pertama untuk mulai bermain."}
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted">
              {activeSimulation
                ? "Command Center sudah menunggu input harga, stok, promo, dan kualitas layanan."
                : "Semua skenario utama sudah disiapkan. Setelah simulasi dibuat, Command Center akan memandu keputusan harianmu."}
            </p>
            <Link
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-extrabold text-white"
              href={activeSimulation ? `/simulations/${activeSimulation.id}/command-center` : "/scenarios"}
            >
              {activeSimulation ? "Lanjutkan Simulasi" : "Pilih Skenario"}
            </Link>
          </div>
        </section>

        <aside className="rounded-[1.5rem] border border-border bg-primary p-6 text-white shadow-sm">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-white/15">
            <Bot size={24} />
          </div>
          <h2 className="mt-5 text-2xl font-extrabold">Mentor AI</h2>
          <p className="mt-3 text-sm font-medium leading-6 text-white/80">
            Panel ini membaca data ronde, menjelaskan keputusan, dan memberi strategi berikutnya.
          </p>
          <Link
            className="mt-6 inline-flex h-11 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-primary"
            href="/mentor"
          >
            Tanya Mentor
          </Link>
        </aside>
      </div>
    </main>
  );
}
