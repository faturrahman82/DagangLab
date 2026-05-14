"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { apiFetch } from "@/lib/api-client";
import { formatCurrency } from "@/lib/format";
import type { Scenario } from "@/lib/supabase/types";

export function SimulationSetupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedSlug = searchParams.get("scenario");
  const [loading, setLoading] = useState(false);
  const { data: scenarios, isError, isLoading } = useQuery({
    queryFn: () => apiFetch<Scenario[]>("/api/scenarios"),
    queryKey: ["scenarios"],
  });
  const selectedScenario =
    scenarios?.find((scenario) => scenario.slug === selectedSlug) ?? scenarios?.[0] ?? null;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setLoading(true);
    try {
      const simulation = await apiFetch<{ id: string }>("/api/simulations", {
        json: {
          difficulty: formData.get("difficulty"),
          mentorIntensity: formData.get("mentorIntensity"),
          mode: formData.get("mode"),
          name: formData.get("name"),
          scenarioId: formData.get("scenarioId"),
          scenarioSlug: formData.get("scenarioSlug"),
          startingCapital: parseNumberId(String(formData.get("startingCapital") ?? "")),
          totalDays: formData.get("totalDays"),
        },
        method: "POST",
      });
      toast.success("Simulasi dibuat.");
      router.push(`/simulations/${simulation.id}/command-center`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Gagal membuat simulasi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <p className="text-sm font-bold text-primary">Pengaturan Simulasi Baru</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
        Siapkan arena bisnis pertamamu.
      </h2>
      {isLoading ? (
        <p className="mt-6 rounded-2xl bg-soft-blue p-4 text-sm font-bold text-primary">
          Memuat skenario dari Supabase...
        </p>
      ) : null}
      {isError ? (
        <p className="mt-6 rounded-2xl bg-soft-coral p-4 text-sm font-bold text-risk">
          Skenario belum bisa dimuat. Coba refresh setelah koneksi Supabase siap.
        </p>
      ) : null}
      {!selectedScenario && !isLoading && !isError ? (
        <p className="mt-6 rounded-2xl bg-soft-yellow p-4 text-sm font-bold text-warning">
          Belum ada skenario aktif untuk dijadikan simulasi.
        </p>
      ) : null}
      {selectedScenario ? (
        <div className="mt-6 rounded-2xl border border-border bg-surface-soft p-5">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>{selectedScenario.business_type}</Badge>
            <p className="text-sm font-extrabold text-primary">
              Modal rekomendasi {formatCurrency(selectedScenario.starting_capital)}
            </p>
          </div>
          <h3 className="mt-3 text-xl font-extrabold">{selectedScenario.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{selectedScenario.description}</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <ScenarioInfo label="Target pasar" value={selectedScenario.target_market} />
            <ScenarioInfo
              label="Tantangan utama"
              value={selectedScenario.main_challenge ?? "Kelola harga, stok, dan promo dengan seimbang."}
            />
          </div>
        </div>
      ) : null}
      <form className="mt-8 grid gap-5 md:grid-cols-2" onSubmit={handleSubmit}>
        <input name="scenarioId" type="hidden" value={selectedScenario?.id ?? ""} />
        <input name="scenarioSlug" type="hidden" value={selectedScenario?.slug ?? ""} />
        <FieldHint
          description="Nama ini muncul di dashboard dan riwayat agar kamu mudah membedakan tiap percobaan strategi."
          label="Nama simulasi"
        >
          <Input
            defaultValue={selectedScenario?.title ?? ""}
            name="name"
            placeholder="Contoh: Warung Kopi Percobaan Harga"
            required
          />
        </FieldHint>
        <FieldHint
          description="Kesulitan memengaruhi tekanan pasar, sensitivitas harga, dan seberapa ketat keputusanmu dinilai."
          label="Tingkat kesulitan"
        >
          <Select defaultValue={selectedScenario?.difficulty ?? "mudah"} name="difficulty">
            <option value="mudah">Mudah</option>
            <option value="sedang">Sedang</option>
            <option value="sulit">Sulit</option>
          </Select>
        </FieldHint>
        <FieldHint
          description="Kas awal untuk membeli stok, menjalankan promo, dan menahan rugi di ronde awal."
          label="Modal awal"
        >
          <Input
            defaultValue={selectedScenario ? formatNumberId(selectedScenario.starting_capital) : ""}
            inputMode="numeric"
            key={selectedScenario?.id ?? "starting-capital"}
            min={100000}
            name="startingCapital"
            onChange={(event) => {
              event.currentTarget.value = formatNumberId(event.currentTarget.value);
            }}
            placeholder="Contoh: 500.000"
            required
            type="text"
          />
        </FieldHint>
        <FieldHint
          description="Durasi adalah jumlah hari/ronde simulasi. Lebih panjang berarti strategi harus lebih konsisten."
          label="Durasi simulasi"
        >
          <Select defaultValue={selectedScenario?.estimated_days ?? 7} name="totalDays">
            <option value="7">7 hari</option>
            <option value="14">14 hari</option>
            <option value="30">30 hari</option>
          </Select>
        </FieldHint>
        <FieldHint
          description="Mode tantangan lebih cocok untuk lomba/demo; mode santai cocok untuk eksplorasi strategi."
          label="Mode permainan"
        >
          <Select name="mode">
            <option value="tantangan">Tantangan</option>
            <option value="santai">Santai</option>
          </Select>
        </FieldHint>
        <FieldHint
          description="Atur seberapa detail Mentor AI memberi arahan setelah kamu mengambil keputusan."
          label="Intensitas mentor"
        >
          <Select name="mentorIntensity">
            <option value="ringkas">Mentor ringkas</option>
            <option value="normal">Mentor normal</option>
            <option value="detail">Mentor detail</option>
          </Select>
        </FieldHint>
        <Button className="md:col-span-2" disabled={loading || !selectedScenario} type="submit">
          {loading ? "Membuat simulasi..." : "Buat Simulasi"}
        </Button>
      </form>
    </Card>
  );
}

function formatNumberId(value: number | string) {
  const digits = String(value).replace(/\D/g, "");
  if (!digits) return "";

  return new Intl.NumberFormat("id-ID").format(Number(digits));
}

function parseNumberId(value: string) {
  return Number(value.replace(/\D/g, ""));
}

function FieldHint({
  children,
  description,
  label,
}: {
  children: React.ReactNode;
  description: string;
  label: string;
}) {
  return (
    <label className="space-y-2">
      <span className="block text-sm font-extrabold text-foreground">{label}</span>
      {children}
      <span className="block text-xs font-semibold leading-5 text-muted">{description}</span>
    </label>
  );
}

function ScenarioInfo({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white p-3">
      <p className="text-xs font-extrabold text-muted">{label}</p>
      <p className="mt-1 text-sm font-bold leading-5">{value}</p>
    </div>
  );
}
