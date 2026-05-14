"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { Card } from "@/components/ui/card";
import {
  describeMarketEventImpact,
  EVENT_HELP_TEXT,
  getMarketEventForDay,
  getImpactHelpText,
  MARKET_MOOD_HELP_TEXT,
} from "@/features/simulation/market-events";
import { apiFetch } from "@/lib/api-client";
import type { Scenario, Simulation } from "@/lib/supabase/types";

type SimulationWithScenario = Simulation & {
  scenarios: Pick<Scenario, "business_type"> | null;
};

export function MarketEventView({ simulationId }: { simulationId: string }) {
  const { data: simulation, isError, isLoading } = useQuery({
    queryFn: () => apiFetch<SimulationWithScenario>(`/api/simulations/${simulationId}`),
    queryKey: ["simulation", simulationId],
  });
  const event = getMarketEventForDay(
    simulation?.current_day ?? 1,
    simulation?.scenarios?.business_type,
  );
  const impactDescriptions = describeMarketEventImpact(event.impact);

  return (
    <Card className="mx-auto max-w-3xl">
      {isLoading ? (
        <p className="mb-5 rounded-2xl bg-soft-blue p-4 text-sm font-bold text-primary">
          Memuat event pasar...
        </p>
      ) : null}
      {isError ? (
        <p className="mb-5 rounded-2xl bg-soft-coral p-4 text-sm font-bold text-risk">
          Event pasar belum bisa dimuat.
        </p>
      ) : null}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-soft-yellow p-4">
          <div className="flex items-center gap-2 text-xs font-extrabold text-warning">
            Event hari ini
            <InfoBubble text={EVENT_HELP_TEXT} />
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight">{event.title}</h2>
        </div>
        <div className="rounded-2xl bg-soft-blue p-4">
          <div className="flex items-center gap-2 text-xs font-extrabold text-primary">
            Market mood
            <InfoBubble text={MARKET_MOOD_HELP_TEXT} />
          </div>
          <p className="mt-3 text-3xl font-extrabold">{event.mood}</p>
        </div>
      </div>
      <p className="mt-4 text-base leading-8 text-muted">{event.description}</p>
      <div className="mt-4 rounded-2xl bg-soft-blue p-4">
        <div className="flex items-center gap-2 text-sm font-bold text-primary">
          Dampak yang perlu dipikirkan
          <InfoBubble text="Dampak ini ikut dipakai oleh engine saat menghitung hasil harian." />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {impactDescriptions.map((description) => (
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-primary" key={description}>
              {description}
              <InfoBubble text={getImpactHelpText(description)} />
            </span>
          ))}
        </div>
      </div>
      <div className="mt-8 flex gap-3">
        <Link
          className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-extrabold text-white"
          href={`/simulations/${simulationId}/command-center`}
        >
          Atur Keputusan
        </Link>
        <Link
          className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-white px-5 text-sm font-extrabold"
          href="/history"
        >
          Kembali
        </Link>
      </div>
    </Card>
  );
}

function InfoBubble({ text }: { text: string }) {
  return (
    <span className="group relative inline-flex">
      <button
        aria-label="Lihat penjelasan"
        className="inline-flex size-5 items-center justify-center rounded-full text-muted transition hover:bg-white hover:text-primary focus:bg-white focus:text-primary focus:outline-none"
        type="button"
      >
        ?
      </button>
      <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden w-72 -translate-x-1/2 rounded-xl border border-border bg-white p-3 text-xs font-semibold leading-5 text-foreground shadow-lg group-focus-within:block group-hover:block">
        {text}
      </span>
    </span>
  );
}
