"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import type { Scenario } from "@/lib/supabase/types";
import { formatCurrency } from "@/lib/format";

type ScenarioCard = {
  description: string;
  difficulty: "mudah" | "sedang" | "sulit";
  mainChallenge: string;
  slug: string;
  startingCapital: number;
  title: string;
};

async function fetchScenarios() {
  const response = await fetch("/api/scenarios");
  if (!response.ok) throw new Error("Gagal mengambil skenario.");
  const payload = (await response.json()) as { data: Scenario[] };

  return payload.data.map(
    (scenario): ScenarioCard => ({
      description: scenario.description,
      difficulty: scenario.difficulty,
      mainChallenge: scenario.main_challenge ?? "Ambil keputusan terbaik untuk menang.",
      slug: scenario.slug,
      startingCapital: scenario.starting_capital,
      title: scenario.title,
    }),
  );
}

export function ScenarioList() {
  const { data, isError, isLoading } = useQuery({
    queryFn: fetchScenarios,
    queryKey: ["scenarios"],
  });

  return (
    <div className="space-y-4">
      {isLoading ? (
        <p className="rounded-2xl bg-soft-blue px-4 py-3 text-sm font-bold text-primary">
          Memuat skenario dari Supabase...
        </p>
      ) : null}
      {isError ? (
        <p className="rounded-2xl bg-soft-coral px-4 py-3 text-sm font-bold text-risk">
          Skenario belum bisa dimuat dari Supabase.
        </p>
      ) : null}
      {!isLoading && !isError && !data?.length ? (
        <EmptyState
          description="Belum ada skenario aktif di database. Tambahkan seed skenario atau aktifkan skenario yang sudah ada."
          title="Belum ada skenario"
        />
      ) : null}
      <div className="grid gap-5 xl:grid-cols-3">
        {(data ?? []).map((scenario) => (
          <Card className="flex flex-col" key={scenario.slug}>
            <div className="flex items-center justify-between">
              <Badge
                tone={
                  scenario.difficulty === "sulit"
                    ? "coral"
                    : scenario.difficulty === "sedang"
                      ? "yellow"
                      : "green"
                }
              >
                {scenario.difficulty}
              </Badge>
              <span className="text-sm font-extrabold text-primary">
                {formatCurrency(scenario.startingCapital)}
              </span>
            </div>
            <h3 className="mt-5 text-2xl font-extrabold">{scenario.title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted">{scenario.description}</p>
            <div className="mt-5 rounded-2xl bg-surface-soft p-4 text-sm font-semibold leading-6">
              {scenario.mainChallenge}
            </div>
            <Link
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-extrabold text-white"
              href={`/scenarios/${scenario.slug}`}
            >
              Lihat Detail
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
