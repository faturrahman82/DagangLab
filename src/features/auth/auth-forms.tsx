"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

type AuthState = {
  error: string | null;
  loading: boolean;
};

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [state, setState] = useState<AuthState>({ error: null, loading: false });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));
    const supabase = createBrowserSupabaseClient();

    setState({ error: null, loading: true });
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setState({ error: error.message, loading: false });
      return;
    }

    toast.success("Berhasil masuk. Selamat datang kembali.");
    router.push(searchParams.get("next") ?? "/dashboard");
  }

  async function handleGoogleLogin() {
    const supabase = createBrowserSupabaseClient();
    await supabase.auth.signInWithOAuth({
      options: { redirectTo: `${window.location.origin}/dashboard` },
      provider: "google",
    });
  }

  return (
    <AuthCard
      description="Masuk untuk melanjutkan simulasi bisnis, melihat progres, dan bertanya ke Mentor AI."
      footer={
        <p>
          Belum punya akun?{" "}
          <Link className="font-extrabold text-primary" href="/register">
            Daftar
          </Link>
        </p>
      }
      title="Masuk dan lanjutkan bisnismu."
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input name="email" placeholder="Email" required type="email" />
        <Input name="password" placeholder="Password" required type="password" />
        {state.error ? <p className="text-sm font-semibold text-risk">{state.error}</p> : null}
        <Button className="w-full" disabled={state.loading} type="submit">
          {state.loading ? "Memproses..." : "Masuk"}
        </Button>
      </form>
      <Button className="mt-3 w-full" onClick={handleGoogleLogin} variant="secondary">
        Masuk dengan Google
      </Button>
      <Link className="mt-4 block text-center text-sm font-bold text-primary" href="/forgot-password">
        Lupa kata sandi?
      </Link>
    </AuthCard>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [state, setState] = useState<AuthState>({ error: null, loading: false });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get("fullName"));
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));
    const role = String(formData.get("role"));
    const supabase = createBrowserSupabaseClient();

    setState({ error: null, loading: true });
    const { error } = await supabase.auth.signUp({
      email,
      options: { data: { full_name: fullName, role } },
      password,
    });

    if (error) {
      setState({ error: error.message, loading: false });
      return;
    }

    toast.success("Akun dibuat. Lengkapi onboarding untuk mulai simulasi.");
    router.push("/onboarding");
  }

  return (
    <AuthCard
      description="Buat akun untuk menyimpan simulasi, skor, badge, dan riwayat belajar bisnis."
      footer={
        <p>
          Sudah punya akun?{" "}
          <Link className="font-extrabold text-primary" href="/login">
            Masuk
          </Link>
        </p>
      }
      title="Buat akun DagangLab AI."
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input name="fullName" placeholder="Nama lengkap" required />
        <Input name="email" placeholder="Email" required type="email" />
        <Input name="password" placeholder="Password" required type="password" />
        <Select name="role" required>
          <option value="pelajar">Pelajar</option>
          <option value="mahasiswa">Mahasiswa</option>
          <option value="umkm_pemula">UMKM Pemula</option>
          <option value="mentor_guru">Mentor/Guru</option>
          <option value="lainnya">Lainnya</option>
        </Select>
        {state.error ? <p className="text-sm font-semibold text-risk">{state.error}</p> : null}
        <Button className="w-full" disabled={state.loading} type="submit">
          {state.loading ? "Membuat akun..." : "Daftar"}
        </Button>
      </form>
    </AuthCard>
  );
}

export function ForgotPasswordForm() {
  const [state, setState] = useState<AuthState & { sent: boolean }>({
    error: null,
    loading: false,
    sent: false,
  });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));
    const supabase = createBrowserSupabaseClient();

    setState({ error: null, loading: true, sent: false });
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });

    if (error) {
      setState({ error: error.message, loading: false, sent: false });
      return;
    }

    setState({ error: null, loading: false, sent: true });
  }

  return (
    <AuthCard
      description="Masukkan email akunmu. Kami akan mengirim tautan reset kata sandi lewat Supabase Auth."
      footer={
        <Link className="font-extrabold text-primary" href="/login">
          Kembali ke login
        </Link>
      }
      title="Pulihkan akses akun."
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input name="email" placeholder="Email" required type="email" />
        {state.error ? <p className="text-sm font-semibold text-risk">{state.error}</p> : null}
        {state.sent ? (
          <p className="rounded-2xl bg-soft-green p-4 text-sm font-bold text-growth">
            Link reset sudah dikirim jika email terdaftar.
          </p>
        ) : null}
        <Button className="w-full" disabled={state.loading} type="submit">
          {state.loading ? "Mengirim..." : "Kirim reset password"}
        </Button>
      </form>
    </AuthCard>
  );
}

function AuthCard({
  children,
  description,
  footer,
  title,
}: {
  children: React.ReactNode;
  description: string;
  footer: React.ReactNode;
  title: string;
}) {
  return (
    <Card className="mx-auto w-full max-w-md">
      <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
      <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
      <div className="mt-6">{children}</div>
      <div className="mt-6 text-center text-sm font-semibold text-muted">{footer}</div>
    </Card>
  );
}
