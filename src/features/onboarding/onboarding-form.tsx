"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { apiFetch } from "@/lib/api-client";

export function OnboardingForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setLoading(true);
    try {
      await apiFetch("/api/onboarding", {
        json: {
          experienceLevel: formData.get("experienceLevel"),
          fullName: formData.get("fullName"),
          goal: formData.get("goal"),
          preferredBusinessType: formData.get("preferredBusinessType"),
          role: formData.get("role"),
        },
        method: "POST",
      });
      toast.success("Onboarding tersimpan.");
      router.push("/dashboard");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Onboarding gagal.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mx-auto max-w-3xl">
      <p className="text-sm font-bold text-primary">Onboarding</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">
        Atur pengalaman belajar bisnismu.
      </h1>
      <p className="mt-3 text-sm leading-6 text-muted">
        Pilihan ini membantu Mentor AI memberi saran yang lebih cocok dengan tujuanmu.
      </p>
      <form className="mt-8 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <Input name="fullName" placeholder="Nama lengkap" required />
        <Select name="role" required>
          <option value="pelajar">Pelajar</option>
          <option value="mahasiswa">Mahasiswa</option>
          <option value="umkm_pemula">UMKM Pemula</option>
          <option value="mentor_guru">Mentor/Guru</option>
          <option value="lainnya">Lainnya</option>
        </Select>
        <Select name="experienceLevel" required>
          <option value="pemula">Pemula</option>
          <option value="menengah">Menengah</option>
          <option value="lanjut">Lanjut</option>
        </Select>
        <Select name="preferredBusinessType" required>
          <option value="Warung kopi">Warung kopi</option>
          <option value="Makanan frozen">Makanan frozen</option>
          <option value="Fashion online">Fashion online</option>
          <option value="Camilan sekolah">Camilan sekolah</option>
          <option value="Kerajinan">Kerajinan</option>
        </Select>
        <Select className="md:col-span-2" name="goal" required>
          <option value="Belajar kewirausahaan">Belajar kewirausahaan</option>
          <option value="Latihan mengelola UMKM">Latihan mengelola UMKM</option>
          <option value="Persiapan lomba bisnis">Persiapan lomba bisnis</option>
          <option value="Mengajar siswa/komunitas">Mengajar siswa/komunitas</option>
        </Select>
        <Button className="md:col-span-2" disabled={loading} type="submit">
          {loading ? "Menyimpan..." : "Masuk ke Dashboard"}
        </Button>
      </form>
    </Card>
  );
}
