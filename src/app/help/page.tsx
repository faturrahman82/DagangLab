import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";

const faqs = [
  ["Cara menjalankan simulasi", "Pilih skenario, atur modal, lalu masuk ke Command Center."],
  ["Cara membaca profit", "Profit adalah omzet dikurangi biaya produk, restock, dan promo."],
  ["Cara kerja Mentor AI", "Mentor membaca data simulasi dan menjelaskan dampak keputusan."],
  ["Apa itu skor keputusan", "Skor gabungan dari profit, rating, stok, dan konsistensi strategi."],
];

export default function HelpPage() {
  return (
    <AppShell title="Bantuan">
      <Card>
        <p className="text-sm font-bold text-primary">FAQ</p>
        <h2 className="mt-2 text-3xl font-extrabold">Butuh bantuan memahami simulator?</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {faqs.map(([question, answer]) => (
            <div className="rounded-2xl bg-surface-soft p-5" key={question}>
              <p className="font-extrabold">{question}</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-muted">{answer}</p>
            </div>
          ))}
        </div>
      </Card>
    </AppShell>
  );
}
