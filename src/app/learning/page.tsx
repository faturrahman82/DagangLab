import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AiRecommendationPanel } from "@/features/mentor/ai-recommendation-panel";

const lessons = ["Margin Profit", "Strategi Restock", "Promo Bundling", "Cash Flow", "Customer Rating"];

export default function LearningPage() {
  return (
    <AppShell title="Materi Belajar">
      <main className="space-y-6">
        <AiRecommendationPanel
          prompt="Pilihkan materi belajar bisnis paling penting untuk user simulator DagangLab AI yang masih pemula. Jelaskan urutan belajarnya secara singkat."
          title="Rekomendasi Materi dari AI"
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {lessons.map((lesson, index) => (
            <Card key={lesson}>
              <Badge tone={index === 0 ? "yellow" : "blue"}>{index === 0 ? "Rekomendasi AI" : "Materi"}</Badge>
              <h2 className="mt-4 text-2xl font-extrabold">{lesson}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                Materi singkat untuk membantu user memahami dampak keputusan bisnis dalam simulasi.
              </p>
            </Card>
          ))}
        </div>
      </main>
    </AppShell>
  );
}
