"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, LineChart, LogOut, Plus, Search } from "lucide-react";
import { toast } from "sonner";

import { appNavigation } from "@/data/navigation";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export function AppShell({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createBrowserSupabaseClient();
    await supabase.auth.signOut();
    toast.success("Kamu sudah keluar.");
    router.replace("/login");
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto grid max-w-[1500px] gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="sticky top-6 hidden h-[calc(100vh-48px)] rounded-[1.5rem] border border-border bg-white p-5 shadow-sm lg:block">
          <Link className="flex items-center gap-3" href="/dashboard">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-primary text-white">
              <LineChart size={22} />
            </div>
            <div>
              <p className="font-extrabold">DagangLab AI</p>
              <p className="text-xs font-semibold text-muted">SimulasiBisnis AI</p>
            </div>
          </Link>

          <nav className="mt-8 space-y-1 text-sm font-bold">
            {appNavigation.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/dashboard"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

              return (
                <Link
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 transition",
                    active
                      ? "bg-soft-blue text-primary"
                      : "text-muted hover:bg-surface-soft hover:text-foreground",
                  )}
                  href={item.href}
                  key={item.href}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            className="absolute bottom-5 left-5 right-5 flex items-center justify-center gap-2 rounded-2xl border border-border bg-white px-4 py-3 text-sm font-extrabold text-muted transition hover:bg-soft-coral hover:text-risk"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            Keluar
          </button>
        </aside>

        <section className="min-w-0 space-y-6">
          <header className="flex flex-col justify-between gap-4 rounded-[1.5rem] border border-border bg-white p-5 shadow-sm xl:flex-row xl:items-center">
            <div>
              <p className="text-sm font-bold text-primary">DagangLab AI</p>
              <h1 className="mt-1 text-3xl font-extrabold tracking-tight">{title}</h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex h-11 min-w-[280px] items-center gap-3 rounded-full border border-border bg-surface-soft px-4 text-sm font-semibold text-muted">
                <Search size={17} />
                Cari skenario, simulasi, atau materi...
              </div>
              <Link
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-extrabold text-white shadow-sm"
                href="/simulations/new"
              >
                <Plus size={17} />
                Simulasi Baru
              </Link>
              <button className="flex size-11 items-center justify-center rounded-full border border-border bg-white text-muted">
                <Bell size={18} />
              </button>
            </div>
          </header>
          {children}
        </section>
      </div>
    </div>
  );
}
