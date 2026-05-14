"use client";

import { Sparkles } from "lucide-react";
import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { apiFetch } from "@/lib/api-client";

export function AiRecommendationPanel({
  prompt,
  title = "Rekomendasi AI",
}: {
  prompt: string;
  title?: string;
}) {
  const mutation = useMutation({
    mutationFn: () =>
      apiFetch<{ message: string; model: string }>("/api/simulations/demo/mentor", {
        json: { message: prompt },
        method: "POST",
      }),
  });

  return (
    <Card className="bg-primary text-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex size-12 items-center justify-center rounded-2xl bg-white/15">
            <Sparkles size={24} />
          </div>
          <h2 className="mt-5 text-2xl font-extrabold">{title}</h2>
          <p className="mt-3 text-sm font-semibold leading-6 text-white/75">
            Minta Gemini membaca konteks halaman ini dan memberi saran yang bisa langsung dipakai.
          </p>
        </div>
        {mutation.data?.model ? (
          <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-primary">
            {mutation.data.model}
          </span>
        ) : null}
      </div>

      {mutation.data?.message ? (
        <p className="mt-5 rounded-2xl bg-white/10 p-4 text-sm font-semibold leading-6">
          {mutation.data.message}
        </p>
      ) : null}
      {mutation.isError ? (
        <p className="mt-5 rounded-2xl bg-white/10 p-4 text-sm font-semibold leading-6">
          AI belum bisa menjawab. Coba lagi setelah login/session aktif.
        </p>
      ) : null}

      <Button
        className="mt-6 bg-white text-primary hover:bg-white/90"
        disabled={mutation.isPending}
        onClick={() => mutation.mutate()}
      >
        {mutation.isPending ? "Meminta saran..." : "Minta Saran AI"}
      </Button>
    </Card>
  );
}
