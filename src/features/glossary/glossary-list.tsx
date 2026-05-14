"use client";

import { useMemo, useState } from "react";

import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { glossaryTerms } from "@/data/glossary";

export function GlossaryList() {
  const [query, setQuery] = useState("");
  const filteredTerms = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    if (!normalized) return glossaryTerms;

    return glossaryTerms.filter((item) =>
      [item.term, item.meaning, item.example].some((value) =>
        value.toLowerCase().includes(normalized),
      ),
    );
  }, [query]);

  return (
    <main className="space-y-6">
      <Card>
        <p className="text-sm font-bold text-primary">Glosarium Ekonomi</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
          Kamus kecil untuk membaca simulasi bisnis.
        </h2>
        <p className="mt-3 max-w-3xl text-sm font-semibold leading-6 text-muted">
          Cari istilah yang muncul di DagangLab AI, lalu lihat arti singkat dan contoh
          penggunaannya di simulasi.
        </p>
        <Input
          className="mt-6 max-w-xl"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari demand, margin, restock, market mood..."
          value={query}
        />
      </Card>

      {!filteredTerms.length ? (
        <EmptyState
          description="Coba kata lain seperti profit, promo, stok, atau market mood."
          title="Istilah tidak ditemukan"
        />
      ) : null}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredTerms.map((item) => (
          <Card key={item.term}>
            <p className="text-xs font-extrabold uppercase text-primary">Istilah</p>
            <h3 className="mt-2 text-2xl font-extrabold">{item.term}</h3>
            <p className="mt-3 text-sm font-semibold leading-6 text-muted">{item.meaning}</p>
            <div className="mt-5 rounded-2xl bg-surface-soft p-4">
              <p className="text-xs font-extrabold text-muted">Contoh di DagangLab AI</p>
              <p className="mt-2 text-sm font-bold leading-6">{item.example}</p>
            </div>
          </Card>
        ))}
      </div>
    </main>
  );
}
