import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { SettingsForm } from "@/features/profile/profile-forms";
import Link from "next/link";

export default function SettingsPage() {
  return (
    <AppShell title="Pengaturan">
      <main className="space-y-6">
        <SettingsForm />
        <Card>
          <p className="text-sm font-bold text-primary">Bantuan istilah</p>
          <h2 className="mt-2 text-2xl font-extrabold">Glosarium ekonomi</h2>
          <p className="mt-3 max-w-2xl text-sm font-semibold leading-6 text-muted">
            Buka kamus kecil untuk memahami istilah seperti demand, margin, market mood,
            restock, promo effect, dan price sensitivity.
          </p>
          <Link
            className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-extrabold text-white"
            href="/glossary"
          >
            Buka Glosarium
          </Link>
        </Card>
      </main>
    </AppShell>
  );
}
