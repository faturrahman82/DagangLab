import { Suspense } from "react";

import { LoginForm } from "@/features/auth/auth-forms";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-background p-6">
      <Suspense fallback={<div className="rounded-3xl bg-white p-8 font-bold">Memuat login...</div>}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
