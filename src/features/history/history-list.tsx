"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { apiFetch } from "@/lib/api-client";
import { formatCurrency } from "@/lib/format";
import type { Simulation } from "@/lib/supabase/types";

export function HistoryList() {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryFn: () => apiFetch<Simulation[]>("/api/simulations"),
    queryKey: ["simulations"],
  });
  const deleteMutation = useMutation({
    mutationFn: (simulationId: string) =>
      apiFetch<{ deleted: boolean }>(`/api/simulations/${simulationId}`, {
        method: "DELETE",
      }),
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "Simulasi gagal dihapus.");
    },
    onSuccess: async () => {
      toast.success("Simulasi dihapus.");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["simulations"] }),
        queryClient.invalidateQueries({ queryKey: ["analytics"] }),
        queryClient.invalidateQueries({ queryKey: ["leaderboard"] }),
        queryClient.invalidateQueries({ queryKey: ["achievements"] }),
      ]);
    },
  });

  function handleDelete(simulation: Simulation) {
    const confirmed = window.confirm(
      `Hapus simulasi "${simulation.name}" beserta riwayat keputusan dan hasil rondenya?`,
    );

    if (confirmed) {
      deleteMutation.mutate(simulation.id);
    }
  }

  if (isLoading) {
    return <p className="mt-6 rounded-2xl bg-soft-blue p-4 text-sm font-bold text-primary">Memuat riwayat simulasi...</p>;
  }

  if (isError) {
    return <p className="mt-6 rounded-2xl bg-soft-coral p-4 text-sm font-bold text-risk">Riwayat belum bisa dimuat. Pastikan kamu sudah login.</p>;
  }

  if (!data?.length) {
    return (
      <div className="mt-6 rounded-3xl bg-surface-soft p-8 text-center">
        <p className="text-lg font-extrabold">Belum ada riwayat simulasi.</p>
        <Link className="mt-5 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-extrabold text-white" href="/simulations/new">
          Buat Simulasi
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-border">
      {data.map((simulation) => (
        <div className="grid gap-3 border-b border-border p-4 last:border-b-0 md:grid-cols-[1fr_120px_140px_100px_150px]" key={simulation.id}>
          <p className="font-extrabold">{simulation.name}</p>
          <Badge tone={simulation.status === "active" ? "blue" : "green"}>{simulation.status}</Badge>
          <p className="font-bold">{formatCurrency(simulation.total_profit)}</p>
          <p className="font-bold text-muted">Hari {simulation.current_day}</p>
          <div className="flex flex-wrap gap-3">
            <Link className="font-extrabold text-primary" href={`/simulations/${simulation.id}/command-center`}>
              Buka
            </Link>
            <button
              className="inline-flex items-center gap-1 font-extrabold text-risk disabled:opacity-50"
              disabled={deleteMutation.isPending}
              onClick={() => handleDelete(simulation)}
              type="button"
            >
              <Trash2 size={16} />
              Hapus
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
