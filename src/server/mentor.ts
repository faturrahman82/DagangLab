import type { SimulationResult } from "@/features/simulation/engine";
import { formatCurrency } from "@/lib/format";
import { generateMentorText } from "@/server/gemini";
import type { HiddenEffect, OutcomeExplanation } from "@/server/round-learning";

export function buildMentorFallback({
  message,
  result,
}: {
  message?: string;
  result?: SimulationResult;
}) {
  if (result) {
    return `Mentor AI: keputusan hari ini menghasilkan profit ${formatCurrency(result.profit)} dengan ${result.remainingStock} stok tersisa. ${
      result.profit >= 0
        ? "Strategimu sudah cukup sehat, tetapi tetap cek apakah promo terlalu mahal dibanding tambahan demand."
        : "Biaya masih terlalu tinggi. Coba turunkan promo, sesuaikan restock, atau naikkan harga secara bertahap."
    }`;
  }

  const normalizedMessage = message?.toLowerCase() ?? "";

  if (normalizedMessage.includes("mulai") || normalizedMessage.includes("dari mana")) {
    return [
      "Mulai dari sini: buka halaman Skenario, pilih bisnis yang paling mudah kamu pahami, lalu buat simulasi baru.",
      "Keputusan pertama: pakai harga dekat rekomendasi skenario, restock secukupnya, dan promo kecil dulu agar biaya tidak membengkak.",
      "Hindari ini: jangan langsung menaikkan harga terlalu tinggi atau menghabiskan modal untuk promo sebelum melihat demand.",
      "Langkah berikutnya: jalankan ronde pertama, lihat profit, stok tersisa, dan rating, lalu tanyakan lagi hasilnya ke Mentor AI.",
    ].join("\n\n");
  }

  return [
    "Mulai dari sini: cek hubungan antara harga, stok, promo, dan rating pelanggan.",
    `Keputusan pertama: untuk pertanyaan "${message ?? "strategi bisnis"}", bandingkan dulu apakah omzet tambahan menutup biaya promo dan restock.`,
    "Hindari ini: jangan mengambil keputusan dari satu angka saja; profit bisa turun walau omzet naik jika biaya ikut naik terlalu besar.",
    "Langkah berikutnya: jalankan satu ronde kecil, lalu evaluasi produk terjual, sisa stok, profit, dan rating.",
  ].join("\n\n");
}

export async function buildMentorFeedback(input: {
  decision?: Record<string, unknown>;
  hiddenEffects?: HiddenEffect[];
  message?: string;
  outcome?: OutcomeExplanation;
  result?: SimulationResult;
  simulationContext?: Record<string, unknown>;
  scenarioTitle?: string;
}) {
  const fallback = buildMentorFallback({ message: input.message, result: input.result });
  const prompt = input.result
    ? [
        `Skenario: ${input.scenarioTitle ?? "Simulasi bisnis"}`,
        `Hasil: omzet ${formatCurrency(input.result.revenue)}, biaya ${formatCurrency(input.result.cost)}, profit ${formatCurrency(input.result.profit)}, demand ${input.result.demand}, terjual ${input.result.productsSold}, stok tersisa ${input.result.remainingStock}.`,
        `Keputusan user: ${JSON.stringify(input.decision ?? {})}`,
        `Penjelasan sistem: ${JSON.stringify(input.outcome ?? {})}`,
        `Efek tersembunyi: ${JSON.stringify(input.hiddenEffects ?? [])}`,
        "Beri feedback mentor yang natural, edukatif, dan tidak menghakimi. Jelaskan kenapa untung/rugi, pelajaran real-life, dan saran hari berikutnya.",
      ].join("\n")
    : [
        `Pertanyaan user: ${input.message ?? "Minta saran strategi bisnis."}`,
        `Konteks simulasi/user: ${JSON.stringify(input.simulationContext ?? {})}`,
        "Jawab sebagai mentor bisnis untuk simulator UMKM. Beri saran yang bisa langsung dipakai.",
        "Jika konteks simulasi kosong, arahkan user memulai dari memilih skenario dan menjalankan ronde pertama.",
      ].join("\n");

  return generateMentorText({ fallback, prompt });
}
