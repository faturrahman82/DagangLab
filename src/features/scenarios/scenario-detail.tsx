"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { apiFetch } from "@/lib/api-client";
import { formatCurrency } from "@/lib/format";
import type { Scenario } from "@/lib/supabase/types";

export function ScenarioDetail({ slug }: { slug: string }) {
  const { data: scenario, isError, isLoading } = useQuery({
    queryFn: () => apiFetch<Scenario>(`/api/scenarios/${slug}`),
    queryKey: ["scenario", slug],
  });

  if (isLoading) {
    return (
      <p className="rounded-2xl bg-soft-blue px-4 py-3 text-sm font-bold text-primary">
        Memuat detail skenario...
      </p>
    );
  }

  if (isError || !scenario) {
    return (
      <EmptyState
        description="Skenario ini tidak ditemukan atau belum aktif di Supabase."
        title="Skenario tidak tersedia"
      />
    );
  }

  const parameters = scenario.parameters as { recommendedPrice?: number } | null;

  return (
    <main className="grid gap-6 xl:grid-cols-[1fr_380px]">
      <Card>
        <Badge>{scenario.business_type}</Badge>
        <h2 className="mt-4 text-4xl font-extrabold tracking-tight">{scenario.title}</h2>
        <p className="mt-4 text-base leading-8 text-muted">{scenario.description}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Info label="Modal awal" value={formatCurrency(scenario.starting_capital)} />
          <Info label="Durasi" value={`${scenario.estimated_days} hari`} />
          <Info label="Target pasar" value={scenario.target_market} />
          <Info
            label="Harga rekomendasi"
            value={
              parameters?.recommendedPrice
                ? formatCurrency(parameters.recommendedPrice)
                : "Ikuti strategi sendiri"
            }
          />
        </div>
      </Card>
      <aside className="space-y-6">
        <Card>
          <p className="text-sm font-bold text-muted">Tantangan utama</p>
          <p className="mt-2 text-lg font-extrabold leading-7">
            {scenario.main_challenge ?? "Kelola keputusan bisnis harian dengan cermat."}
          </p>
        </Card>
        <Card>
          <p className="text-sm font-bold text-muted">Kondisi pasar</p>
          <p className="mt-2 text-sm font-semibold leading-6">
            {scenario.market_condition ?? "Data kondisi pasar belum tersedia."}
          </p>
          <p className="mt-4 text-sm font-bold text-muted">Kompetitor</p>
          <p className="mt-2 text-sm font-semibold leading-6">
            {scenario.competitor_condition ?? "Data kompetitor belum tersedia."}
          </p>
        </Card>
        <Link
          className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-extrabold text-white"
          href={`/simulations/new?scenario=${scenario.slug}`}
        >
          Mulai Skenario Ini
        </Link>
      </aside>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-surface-soft p-4">
      <p className="text-xs font-bold text-muted">{label}</p>
      <p className="mt-1 text-lg font-extrabold">{value}</p>
    </div>
  );
}
