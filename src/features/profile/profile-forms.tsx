"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { apiFetch } from "@/lib/api-client";
import type { Profile } from "@/lib/supabase/types";

type ProfileSettings = {
  mentorIntensity?: "ringkas" | "normal" | "detail";
  notificationEnabled?: boolean;
  themePreference?: "cerah" | "fokus";
};

export function ProfileForm() {
  const [loading, setLoading] = useState(false);
  const { data: profile, isError, isLoading } = useQuery({
    queryFn: () => apiFetch<Profile | null>("/api/profile"),
    queryKey: ["profile"],
  });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setLoading(true);
    try {
      await apiFetch("/api/profile", {
        json: {
          experienceLevel: formData.get("experienceLevel"),
          fullName: formData.get("fullName"),
          goal: formData.get("goal"),
          preferredBusinessType: formData.get("preferredBusinessType"),
          role: formData.get("role"),
        },
        method: "PATCH",
      });
      toast.success("Profil tersimpan.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Profil gagal disimpan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <h2 className="text-2xl font-extrabold">Profil Belajar</h2>
      {isLoading ? (
        <p className="mt-5 rounded-2xl bg-soft-blue p-4 text-sm font-bold text-primary">
          Memuat profil...
        </p>
      ) : null}
      {isError ? (
        <p className="mt-5 rounded-2xl bg-soft-coral p-4 text-sm font-bold text-risk">
          Profil belum bisa dimuat dari Supabase.
        </p>
      ) : null}
      <form className="mt-6 grid gap-4 md:grid-cols-2" key={profile?.updated_at ?? "empty-profile"} onSubmit={handleSubmit}>
        <Input defaultValue={profile?.full_name ?? ""} name="fullName" placeholder="Nama lengkap" required />
        <Select defaultValue={profile?.role ?? "pelajar"} name="role">
          <option value="pelajar">Pelajar</option>
          <option value="mahasiswa">Mahasiswa</option>
          <option value="umkm_pemula">UMKM Pemula</option>
          <option value="mentor_guru">Mentor/Guru</option>
          <option value="lainnya">Lainnya</option>
        </Select>
        <Select defaultValue={profile?.experience_level ?? "pemula"} name="experienceLevel">
          <option value="pemula">Pemula</option>
          <option value="menengah">Menengah</option>
          <option value="lanjut">Lanjut</option>
        </Select>
        <Input
          defaultValue={profile?.preferred_business_type ?? ""}
          name="preferredBusinessType"
          placeholder="Jenis bisnis favorit"
          required
        />
        <Input
          className="md:col-span-2"
          defaultValue={profile?.goal ?? ""}
          name="goal"
          placeholder="Target belajarmu"
          required
        />
        <Button className="md:col-span-2" disabled={loading} type="submit">
          {loading ? "Menyimpan..." : "Simpan Profil"}
        </Button>
      </form>
    </Card>
  );
}

export function SettingsForm() {
  const [loading, setLoading] = useState(false);
  const { data: settings, isError, isLoading } = useQuery({
    queryFn: () => apiFetch<ProfileSettings>("/api/settings"),
    queryKey: ["settings"],
  });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setLoading(true);
    try {
      await apiFetch("/api/settings", {
        json: {
          mentorIntensity: formData.get("mentorIntensity"),
          notificationEnabled: formData.get("notificationEnabled") === "on",
          themePreference: formData.get("themePreference"),
        },
        method: "PATCH",
      });
      toast.success("Pengaturan tersimpan.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Pengaturan gagal disimpan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <h2 className="text-2xl font-extrabold">Preferensi Aplikasi</h2>
      {isLoading ? (
        <p className="mt-5 rounded-2xl bg-soft-blue p-4 text-sm font-bold text-primary">
          Memuat pengaturan...
        </p>
      ) : null}
      {isError ? (
        <p className="mt-5 rounded-2xl bg-soft-coral p-4 text-sm font-bold text-risk">
          Pengaturan belum bisa dimuat dari Supabase.
        </p>
      ) : null}
      <form className="mt-6 grid gap-4 md:grid-cols-2" key={JSON.stringify(settings ?? {})} onSubmit={handleSubmit}>
        <Select defaultValue={settings?.mentorIntensity ?? "normal"} name="mentorIntensity">
          <option value="ringkas">Mentor ringkas</option>
          <option value="normal">Mentor normal</option>
          <option value="detail">Mentor detail</option>
        </Select>
        <Select defaultValue={settings?.themePreference ?? "cerah"} name="themePreference">
          <option value="cerah">Cerah</option>
          <option value="fokus">Fokus</option>
        </Select>
        <label className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm font-bold">
          <input defaultChecked={settings?.notificationEnabled ?? true} name="notificationEnabled" type="checkbox" />
          Aktifkan notifikasi simulasi
        </label>
        <Button className="md:col-span-2" disabled={loading} type="submit">
          {loading ? "Menyimpan..." : "Simpan Pengaturan"}
        </Button>
      </form>
    </Card>
  );
}
