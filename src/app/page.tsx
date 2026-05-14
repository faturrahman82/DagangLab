import {
  BarChart3,
  Bot,
  ChevronRight,
  LineChart,
  Play,
  Sparkles,
  Trophy,
} from "lucide-react";

import { scenarioPreviews } from "@/data/scenario-preview";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
            <LineChart size={22} />
          </div>
          <div>
            <p className="text-lg font-extrabold tracking-tight">DagangLab AI</p>
            <p className="text-xs font-semibold text-muted">SimulasiBisnis AI</p>
          </div>
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-border bg-white px-2 py-2 shadow-sm md:flex">
          <a className="rounded-full px-4 py-2 text-sm font-semibold text-muted" href="#skenario">
            Skenario
          </a>
          <a className="rounded-full px-4 py-2 text-sm font-semibold text-muted" href="#mentor">
            Mentor AI
          </a>
          <a className="rounded-full px-4 py-2 text-sm font-semibold text-muted" href="#demo">
            Demo
          </a>
        </div>
        <a
          className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-white shadow-sm transition hover:bg-primary-dark"
          href="/dashboard"
        >
          Mulai
          <ChevronRight size={16} />
        </a>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 pt-10 lg:grid-cols-[1fr_0.9fr] lg:pt-16">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-bold text-primary shadow-sm">
            <Sparkles size={16} />
            Belajar bisnis lewat keputusan, bukan cuma teori
          </div>
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-foreground md:text-7xl">
            Jalankan warung virtual. Lihat dampaknya. Belajar dari Mentor AI.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            DagangLab AI membantu pelajar, mahasiswa, dan UMKM pemula memahami
            harga, stok, promo, profit, dan kepuasan pelanggan lewat simulasi
            bisnis yang interaktif.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white shadow-sm transition hover:bg-primary-dark"
              href="/dashboard"
            >
              <Play size={18} />
              Mulai Simulasi
            </a>
            <a
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-white px-6 text-sm font-bold text-foreground shadow-sm transition hover:border-primary/40"
              href="#skenario"
            >
              Lihat Skenario
            </a>
          </div>
        </div>

        <div className="rounded-[2rem] border border-border bg-white p-5 shadow-[0_24px_80px_rgba(37,99,235,0.12)]">
          <div className="rounded-[1.5rem] bg-surface-soft p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-muted">Command Center</p>
                <h2 className="mt-1 text-2xl font-extrabold">Hari 3 dari 14</h2>
              </div>
              <span className="rounded-full bg-soft-yellow px-3 py-1 text-xs font-bold text-warning">
                Event Pasar
              </span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <StatCard label="Kas" value="Rp742rb" tone="blue" />
              <StatCard label="Profit" value="+Rp118rb" tone="green" />
              <StatCard label="Rating" value="4.6/5" tone="yellow" />
              <StatCard label="Stok" value="26 cup" tone="coral" />
            </div>
            <div className="mt-5 rounded-2xl border border-border bg-white p-4">
              <p className="text-sm font-bold text-foreground">Keputusan Hari Ini</p>
              <div className="mt-4 space-y-3">
                <DecisionBar label="Harga jual" value="Rp14.000" width="68%" />
                <DecisionBar label="Budget promo" value="Rp45.000" width="45%" />
                <DecisionBar label="Kualitas layanan" value="4/5" width="80%" />
              </div>
            </div>
            <div className="mt-5 rounded-2xl bg-primary p-4 text-white">
              <div className="flex items-start gap-3">
                <Bot className="mt-1 shrink-0" size={22} />
                <p className="text-sm font-semibold leading-6">
                  Harga sedikit tinggi untuk mahasiswa. Coba bundling kopi +
                  camilan agar nilai transaksi naik tanpa menurunkan rating.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skenario" className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-primary">
              Skenario Bisnis
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight">
              Pilih arena bisnis, ambil keputusan, lihat konsekuensinya.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-muted">
            Setiap skenario punya modal, target pasar, risiko, dan kondisi pasar
            berbeda agar user belajar strategi yang tidak satu resep.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {scenarioPreviews.map((scenario) => (
            <article
              className="rounded-3xl border border-border bg-white p-5 shadow-sm"
              key={scenario.title}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-soft-blue px-3 py-1 text-xs font-bold text-primary">
                  {scenario.difficulty}
                </span>
                <Trophy className="text-warning" size={20} />
              </div>
              <h3 className="mt-5 text-xl font-extrabold">{scenario.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {scenario.description}
              </p>
              <div className="mt-5 space-y-2 text-sm">
                <p>
                  <span className="font-bold">Modal:</span> {scenario.capital}
                </p>
                <p>
                  <span className="font-bold">Target:</span>{" "}
                  {scenario.targetMarket}
                </p>
              </div>
              <div className="mt-5 rounded-2xl bg-soft-yellow p-4 text-sm font-semibold leading-6 text-foreground">
                {scenario.challenge}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="mentor" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-5 lg:grid-cols-3">
          <FeatureCard
            icon={<Bot size={22} />}
            title="Mentor AI"
            description="Gemini menjelaskan hasil keputusan, memberi saran strategi, dan menjawab pertanyaan user berdasarkan data simulasi."
          />
          <FeatureCard
            icon={<BarChart3 size={22} />}
            title="Analitik Bisnis"
            description="User melihat profit, demand, stok, rating pelanggan, dan skor keputusan dalam dashboard yang mudah dibaca."
          />
          <FeatureCard
            icon={<Sparkles size={22} />}
            title="Event Pasar Dinamis"
            description="Skenario dapat menghadirkan hujan, kompetitor diskon, bahan naik, atau konten viral sebagai tantangan."
          />
        </div>
      </section>
    </main>
  );
}

function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "blue" | "green" | "yellow" | "coral";
}) {
  const toneClass = {
    blue: "bg-soft-blue text-primary",
    green: "bg-soft-green text-growth",
    yellow: "bg-soft-yellow text-warning",
    coral: "bg-soft-coral text-risk",
  }[tone];

  return (
    <div className="rounded-2xl border border-border bg-white p-4">
      <p className="text-xs font-bold text-muted">{label}</p>
      <p className={`mt-2 rounded-full px-3 py-1 text-lg font-extrabold ${toneClass}`}>
        {value}
      </p>
    </div>
  );
}

function DecisionBar({
  label,
  value,
  width,
}: {
  label: string;
  value: string;
  width: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs font-bold">
        <span className="text-muted">{label}</span>
        <span>{value}</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-soft-blue">
        <div className="h-full rounded-full bg-primary" style={{ width }} />
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <article className="rounded-3xl border border-border bg-white p-6 shadow-sm">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-soft-blue text-primary">
        {icon}
      </div>
      <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
    </article>
  );
}
