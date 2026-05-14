"use client";

import { type ReactNode } from "react";
import { Toaster } from "sonner";

import { AuthGate } from "@/components/providers/auth-gate";
import { QueryProvider } from "@/components/providers/query-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <AuthGate>{children}</AuthGate>
      <Toaster richColors position="top-right" />
    </QueryProvider>
  );
}
