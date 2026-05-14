"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

import { createBrowserSupabaseClient } from "@/lib/supabase/client";

const publicPaths = new Set(["/", "/login", "/register", "/forgot-password"]);

export function AuthGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [checking, setChecking] = useState(!publicPaths.has(pathname));

  useEffect(() => {
    let active = true;

    async function checkSession() {
      if (publicPaths.has(pathname)) {
        setChecking(false);
        return;
      }

      const supabase = createBrowserSupabaseClient();
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!active) return;

      if (!session) {
        router.replace(`/login?next=${encodeURIComponent(pathname)}`);
        return;
      }

      setChecking(false);
    }

    checkSession();

    return () => {
      active = false;
    };
  }, [pathname, router]);

  if (checking) {
    return (
      <main className="grid min-h-screen place-items-center bg-background p-6">
        <div className="rounded-[2rem] border border-border bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-extrabold text-primary">DagangLab AI</p>
          <h1 className="mt-3 text-2xl font-extrabold">Memeriksa sesi...</h1>
          <p className="mt-2 text-sm font-semibold text-muted">
            Sebentar, kita pastikan akunmu sudah siap.
          </p>
        </div>
      </main>
    );
  }

  return children;
}
