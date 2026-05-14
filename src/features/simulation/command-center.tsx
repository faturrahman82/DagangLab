"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CircleHelp } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  buildMarketEventAdvice,
  describeMarketEventImpact,
  EVENT_HELP_TEXT,
  getMarketEventForDay,
  getImpactHelpText,
  MARKET_MOOD_HELP_TEXT,
} from "@/features/simulation/market-events";
import { useSimulationDraftStore } from "@/features/simulation/store";
import { apiFetch } from "@/lib/api-client";
import { formatCurrency } from "@/lib/format";
import type { Scenario, Simulation } from "@/lib/supabase/types";

type SimulationWithScenario = Simulation & {
  scenarios: Scenario | null;
};

export function CommandCenter({ simulationId }: { simulationId: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const draft = useSimulationDraftStore();
  const [eventOpen, setEventOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { data: simulation, isError, isLoading } = useQuery({
    queryFn: () => apiFetch<SimulationWithScenario>(`/api/simulations/${simulationId}`),
    queryKey: ["simulation", simulationId],
  });
  const marketEvent = getMarketEventForDay(
    simulation?.current_day ?? 1,
    simulation?.scenarios?.business_type,
  );
  const impactDescriptions = describeMarketEventImpact(marketEvent.impact);
  const eventAdvice = buildMarketEventAdvice(marketEvent.impact);
  const completed = Boolean(
    simulation && (simulation.status === "completed" || simulation.current_day > simulation.total_days),
  );

  async function runDay() {
    setLoading(true);
    try {
      const response = await apiFetch<{
        mentor?: { model: string; text: string };
        unlockedAchievements?: Array<{ slug: string; title: string }>;
      }>(
        `/api/simulations/${simulationId}/run-day`,
        {
        json: {
          discountPercent: draft.discountPercent,
          productQuality: draft.productQuality,
          promoBudget: draft.promoBudget,
          restockQuantity: draft.restockQuantity,
          sellingPrice: draft.sellingPrice,
          serviceLevel: draft.serviceLevel,
          strategyNotes: draft.strategyNotes,
        },
        method: "POST",
        },
      );
      toast.success(
        response.mentor?.model
          ? `Hari simulasi selesai. Mentor memakai ${response.mentor.model}.`
          : "Hari simulasi berhasil dijalankan.",
      );
      if (response.unlockedAchievements?.length) {
        toast.success(
          `Pencapaian terbuka: ${response.unlockedAchievements.map((item) => item.title).join(", ")}`,
        );
        await queryClient.invalidateQueries({ queryKey: ["achievements"] });
      }
      router.push(`/simulations/${simulationId}/result`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Simulasi gagal dijalankan.");
    } finally {
      setLoading(false);
      setEventOpen(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <Card>
        {isLoading ? (
          <p className="mb-5 rounded-2xl bg-soft-blue p-4 text-sm font-bold text-primary">
            Memuat data simulasi...
          </p>
        ) : null}
        {isError ? (
          <p className="mb-5 rounded-2xl bg-soft-coral p-4 text-sm font-bold text-risk">
            Data simulasi belum bisa dimuat. Coba kembali ke riwayat atau buat simulasi baru.
          </p>
        ) : null}
        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge>
              Hari {simulation?.current_day ?? "-"} dari {simulation?.total_days ?? "-"}
            </Badge>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight">
              {simulation?.scenarios?.title ?? simulation?.name ?? "Simulasi bisnis"}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Atur keputusan harian. Mentor AI akan menjelaskan dampaknya setelah ronde selesai.
            </p>
          </div>
          <Badge tone="yellow">Market mood: {marketEvent.mood}</Badge>
        </div>

        {completed ? (
          <div className="mt-6 rounded-2xl bg-soft-green p-6">
            <p className="text-sm font-bold text-growth">Simulasi sudah selesai</p>
            <h3 className="mt-2 text-2xl font-extrabold">
              Semua hari dalam simulasi ini sudah dijalankan.
            </h3>
            <p className="mt-3 max-w-2xl text-sm font-semibold leading-6 text-muted">
              Tidak ada keputusan harian baru yang perlu diisi. Buka hasil atau laporan akhir
              untuk melihat rekap performa dan pembelajaran dari seluruh hari simulasi.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button onClick={() => router.push(`/simulations/${simulationId}/result`)}>
                Lihat Rekap Hasil
              </Button>
              <Button onClick={() => router.push(`/simulations/${simulationId}/report`)} variant="secondary">
                Lihat Laporan
              </Button>
            </div>
          </div>
        ) : null}

        {!completed ? (
        <>
        <section className="mt-6 rounded-2xl border border-border bg-soft-blue p-5">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold text-warning">
                Event hari ini
                <InfoTooltip text={EVENT_HELP_TEXT} />
              </div>
              <h3 className="mt-2 text-2xl font-extrabold">{marketEvent.title}</h3>
            </div>
            <div className="rounded-2xl bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold text-primary">
                Market mood
                <InfoTooltip text={MARKET_MOOD_HELP_TEXT} />
              </div>
              <p className="mt-2 text-2xl font-extrabold">{marketEvent.mood}</p>
            </div>
          </div>
          <p className="mt-2 max-w-3xl text-sm font-semibold leading-6 text-muted">
            {marketEvent.description}
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm font-extrabold text-primary">
            Dampak ke simulasi
            <InfoTooltip text="Dampak ini masuk ke perhitungan hasil, seperti demand, biaya, efektivitas promo, restock, sensitivitas harga, dan rating." />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {impactDescriptions.map((description) => (
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-primary" key={description}>
                {description}
                <InfoTooltip text={getImpactHelpText(description)} />
              </span>
            ))}
          </div>
          <div className="mt-4 rounded-2xl bg-white p-4">
            <p className="text-sm font-extrabold text-primary">Saran cepat sebelum mengambil keputusan</p>
            <ul className="mt-3 space-y-2 text-sm font-semibold leading-6 text-muted">
              {eventAdvice.map((advice) => (
                <li className="flex gap-2" key={advice}>
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{advice}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <DecisionControl
            description="Harga per item yang dibayar pelanggan. Harga terlalu tinggi bisa menurunkan demand, tapi harga terlalu rendah bisa menekan margin."
            label="Harga jual"
            max={25000}
            min={5000}
            onChange={(value) => draft.updateDecision({ sellingPrice: value })}
            prefix="Rp"
            step={500}
            value={draft.sellingPrice}
          />
          <DecisionControl
            description="Jumlah stok tambahan yang kamu beli sebelum hari berjalan. Restock membantu memenuhi demand, tapi stok berlebih menahan modal."
            label="Jumlah restock"
            max={100}
            min={0}
            onChange={(value) => draft.updateDecision({ restockQuantity: value })}
            step={1}
            value={draft.restockQuantity}
          />
          <DecisionControl
            description="Biaya promosi untuk menarik pembeli. Promo bisa menaikkan demand, tapi profit turun kalau biaya promo lebih besar dari tambahan omzet."
            label="Budget promo"
            max={200000}
            min={0}
            onChange={(value) => draft.updateDecision({ promoBudget: value })}
            prefix="Rp"
            step={5000}
            value={draft.promoBudget}
          />
          <DecisionControl
            description="Potongan harga untuk pelanggan. Diskon bisa menaikkan minat beli, tetapi setiap persen diskon mengurangi margin per item."
            label="Diskon"
            max={50}
            min={0}
            onChange={(value) => draft.updateDecision({ discountPercent: value })}
            suffix="%"
            step={1}
            value={draft.discountPercent}
          />
          <DecisionControl
            description="Kualitas produk memengaruhi kepuasan, rating, dan potensi demand berikutnya. Nilai tinggi biasanya butuh biaya lebih besar secara strategi."
            label="Kualitas produk"
            max={5}
            min={1}
            onChange={(value) => draft.updateDecision({ productQuality: value })}
            step={1}
            value={draft.productQuality}
          />
          <DecisionControl
            description="Level layanan pelanggan memengaruhi rating dan pengalaman pembeli. Layanan baik membantu menjaga kepuasan meski pasar sedang kompetitif."
            label="Layanan pelanggan"
            max={5}
            min={1}
            onChange={(value) => draft.updateDecision({ serviceLevel: value })}
            step={1}
            value={draft.serviceLevel}
          />
        </div>

        <div className="mt-6">
          <label className="flex items-center gap-2 text-sm font-bold text-muted" htmlFor="notes">
            Catatan strategi
            <InfoTooltip text="Tulis alasan keputusanmu. Catatan ini membantu kamu mengevaluasi strategi dan bisa dipakai Mentor AI untuk memberi feedback lebih nyambung." />
          </label>
          <Input
            id="notes"
            onChange={(event) => draft.updateDecision({ strategyNotes: event.target.value })}
            placeholder="Contoh: tambah promo bundling kopi + camilan"
            value={draft.strategyNotes}
          />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button onClick={() => setEventOpen(true)}>Jalankan Hari Ini</Button>
          <Button onClick={() => router.push(`/simulations/${simulationId}/event`)} variant="secondary">
            Lihat Event Pasar
          </Button>
        </div>
        </>
        ) : null}
      </Card>

      {!completed ? (
      <aside className="space-y-6">
        <Card className="bg-primary text-white">
          <p className="text-sm font-bold text-white/70">Prediksi Mentor AI</p>
          <h3 className="mt-2 text-2xl font-extrabold">Risiko sedang</h3>
          <p className="mt-3 text-sm font-semibold leading-6 text-white/80">
            Harga {formatCurrency(draft.sellingPrice)} masih aman, tapi promo perlu cukup kuat
            untuk target mahasiswa.
          </p>
        </Card>
        <Card>
          <p className="text-sm font-bold text-muted">Ringkasan keputusan</p>
          <div className="mt-4 space-y-3 text-sm font-semibold">
            <p>Harga: {formatCurrency(draft.sellingPrice)}</p>
            <p>Restock: {draft.restockQuantity} item</p>
            <p>Promo: {formatCurrency(draft.promoBudget)}</p>
            <p>Diskon: {draft.discountPercent}%</p>
          </div>
        </Card>
      </aside>
      ) : null}

      {eventOpen && !completed ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/30 p-6">
          <Card className="max-w-lg">
            <Badge tone="yellow">{marketEvent.badge}</Badge>
            <h3 className="mt-3 text-2xl font-extrabold">{marketEvent.title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted">{marketEvent.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {impactDescriptions.map((description) => (
                <Badge key={description}>{description}</Badge>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <Button disabled={loading} onClick={runDay}>
                {loading ? "Menjalankan..." : "Hadapi Tantangan"}
              </Button>
              <Button onClick={() => setEventOpen(false)} variant="secondary">
                Ubah Keputusan
              </Button>
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  );
}

function DecisionControl({
  description,
  label,
  max,
  min,
  onChange,
  prefix = "",
  step,
  suffix = "",
  value,
}: {
  description: string;
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  prefix?: string;
  step: number;
  suffix?: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface-soft p-4">
      <div className="flex items-center justify-between text-sm font-bold">
        <span className="flex items-center gap-2 text-muted">
          {label}
          <InfoTooltip text={description} />
        </span>
        <span>
          {prefix}
          {value.toLocaleString("id-ID")}
          {suffix}
        </span>
      </div>
      <input
        className="mt-4 w-full accent-primary"
        max={max}
        min={min}
        onChange={(event) => onChange(Number(event.target.value))}
        step={step}
        type="range"
        value={value}
      />
    </div>
  );
}

function InfoTooltip({ text }: { text: string }) {
  return (
    <span className="group relative inline-flex">
      <button
        aria-label="Lihat penjelasan"
        className="inline-flex size-5 items-center justify-center rounded-full text-muted transition hover:bg-white hover:text-primary focus:bg-white focus:text-primary focus:outline-none"
        type="button"
      >
        <CircleHelp size={15} />
      </button>
      <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden w-72 -translate-x-1/2 rounded-xl border border-border bg-white p-3 text-xs font-semibold leading-5 text-foreground shadow-lg group-focus-within:block group-hover:block">
        {text}
      </span>
    </span>
  );
}
