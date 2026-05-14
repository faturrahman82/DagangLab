import { createHash } from "crypto";

import type { SimulationResult } from "@/features/simulation/engine";
import type { MarketEvent, MarketEventImpact } from "@/features/simulation/market-events";
import { formatCurrency } from "@/lib/format";

export type HiddenEffect = {
  id: string;
  title: string;
  description: string;
  nextDayImpact: string;
  modifiers: Partial<MarketEventImpact>;
};

export type OutcomeExplanation = {
  lesson: string;
  mainFactors: string[];
  nextSuggestion: string;
  summary: string;
};

type DecisionSnapshot = {
  discountPercent: number;
  productQuality: number;
  promoBudget: number;
  restockQuantity: number;
  sellingPrice: number;
  serviceLevel: number;
};

type RoundLearningInput = {
  decision: DecisionSnapshot;
  event: MarketEvent;
  nextRating: number;
  previousHiddenEffects: HiddenEffect[];
  recommendedPrice: number;
  result: SimulationResult;
};

export function explainRoundOutcome({
  decision,
  event,
  nextRating,
  recommendedPrice,
  result,
}: Omit<RoundLearningInput, "previousHiddenEffects">): OutcomeExplanation {
  const mainFactors = buildMainFactors({ decision, event, recommendedPrice, result });
  const profitLabel = result.profit >= 0 ? "untung" : "rugi";
  const summary =
    result.profit >= 0
      ? `Hari ini ${profitLabel} ${formatCurrency(result.profit)} karena omzet ${formatCurrency(result.revenue)} masih mampu menutup biaya ${formatCurrency(result.cost)}.`
      : `Hari ini ${profitLabel} ${formatCurrency(Math.abs(result.profit))} karena biaya ${formatCurrency(result.cost)} lebih besar daripada omzet ${formatCurrency(result.revenue)}.`;

  return {
    lesson:
      result.profit >= 0
        ? "Keputusan yang menghasilkan profit tetap perlu dibaca dengan tenang: cek apakah profit datang dari margin yang sehat atau hanya dari dorongan event hari ini."
        : "Ini bukan gagal, ini sinyal belajar. Yang penting kamu tahu faktor mana yang perlu diperbaiki sebelum mengambil keputusan berikutnya.",
    mainFactors,
    nextSuggestion: buildNextSuggestion({ decision, nextRating, result }),
    summary,
  };
}

export function evaluateHiddenEffectsAfterRunDay({
  decision,
  event,
  previousHiddenEffects,
  recommendedPrice,
  result,
}: RoundLearningInput): HiddenEffect[] {
  const priceGap = (decision.sellingPrice - recommendedPrice) / recommendedPrice;
  const effects: HiddenEffect[] = [];

  if (decision.promoBudget >= 70_000 || decision.discountPercent >= 15) {
    effects.push({
      description: "Promo atau diskon besar bisa membuat pelanggan menunggu potongan harga berikutnya.",
      id: "promo_dependency",
      modifiers: { promoEffectMultiplier: 0.94, priceSensitivityMultiplier: 1.04 },
      nextDayImpact: "Besok promo sedikit kurang efektif dan pelanggan lebih sensitif terhadap harga normal.",
      title: "Ketergantungan promo",
    });
  }

  if (result.remainingStock >= Math.max(15, decision.restockQuantity * 0.45)) {
    effects.push({
      description: "Stok tersisa cukup banyak, sehingga sebagian modal masih tertahan di barang.",
      id: "stock_pressure",
      modifiers: { costMultiplier: 1.03 },
      nextDayImpact: "Besok biaya terasa sedikit lebih berat karena modal kerja tertahan.",
      title: "Tekanan stok",
    });
  }

  if (result.demand >= 55 && decision.serviceLevel <= 3) {
    effects.push({
      description: "Demand tinggi dengan layanan biasa saja bisa membuat pengalaman pelanggan menurun.",
      id: "service_strain",
      modifiers: { ratingDelta: -0.06 },
      nextDayImpact: "Besok rating lebih rentan turun jika layanan tidak diperbaiki.",
      title: "Layanan tertekan",
    });
  }

  if (priceGap > 0.18 && event.impact.priceSensitivityMultiplier > 1) {
    effects.push({
      description: "Harga cukup tinggi saat pasar sensitif harga dapat mengurangi kepercayaan pelanggan.",
      id: "price_trust_drop",
      modifiers: { demandMultiplier: 0.96, priceSensitivityMultiplier: 1.05 },
      nextDayImpact: "Besok demand sedikit melemah dan harga tinggi lebih berisiko.",
      title: "Kepercayaan harga turun",
    });
  }

  if (event.mood.toLowerCase().includes("viral") && result.remainingStock <= 12) {
    effects.push({
      description: "Momentum viral tertangkap cukup baik karena stok tidak terlalu menumpuk.",
      id: "viral_momentum",
      modifiers: { demandMultiplier: 1.05, ratingDelta: 0.03 },
      nextDayImpact: "Besok demand dan persepsi pelanggan sedikit terbantu.",
      title: "Momentum viral",
    });
  }

  if (result.profit > 0 && decision.promoBudget <= 25_000 && decision.discountPercent <= 5) {
    effects.push({
      description: "Profit positif dengan promo rendah menunjukkan margin mulai disiplin.",
      id: "margin_discipline",
      modifiers: { priceSensitivityMultiplier: 0.97 },
      nextDayImpact: "Besok pelanggan sedikit lebih toleran karena strategi harga terasa stabil.",
      title: "Disiplin margin",
    });
  }

  const merged = [...effects, ...previousHiddenEffects.filter((effect) => !effects.some((item) => item.id === effect.id))];
  return merged.slice(0, 4);
}

export function applyHiddenEffectsToEventImpact(
  eventImpact: MarketEventImpact,
  hiddenEffects: HiddenEffect[],
): MarketEventImpact {
  return hiddenEffects.reduce(
    (impact, effect) => ({
      costMultiplier: impact.costMultiplier * (effect.modifiers.costMultiplier ?? 1),
      demandMultiplier: impact.demandMultiplier * (effect.modifiers.demandMultiplier ?? 1),
      priceSensitivityMultiplier:
        impact.priceSensitivityMultiplier * (effect.modifiers.priceSensitivityMultiplier ?? 1),
      promoEffectMultiplier:
        impact.promoEffectMultiplier * (effect.modifiers.promoEffectMultiplier ?? 1),
      ratingDelta: impact.ratingDelta + (effect.modifiers.ratingDelta ?? 0),
      restockFulfillmentMultiplier:
        impact.restockFulfillmentMultiplier *
        (effect.modifiers.restockFulfillmentMultiplier ?? 1),
    }),
    eventImpact,
  );
}

export function buildDailyFeedbackContext(input: {
  dayNumber: number;
  decision: DecisionSnapshot;
  event: MarketEvent;
  hiddenEffects: HiddenEffect[];
  outcome: OutcomeExplanation;
  result: SimulationResult;
  scenarioTitle: string;
  simulationId: string;
}) {
  return {
    dayNumber: input.dayNumber,
    decision: input.decision,
    event: {
      impact: input.event.impact,
      mood: input.event.mood,
      title: input.event.title,
    },
    hiddenEffects: input.hiddenEffects,
    outcome: input.outcome,
    result: input.result,
    scenarioTitle: input.scenarioTitle,
    simulationId: input.simulationId,
  };
}

export function createContextHash(context: unknown) {
  return createHash("sha256").update(stableStringify(context)).digest("hex");
}

function buildMainFactors({
  decision,
  event,
  recommendedPrice,
  result,
}: {
  decision: DecisionSnapshot;
  event: MarketEvent;
  recommendedPrice: number;
  result: SimulationResult;
}) {
  const factors: string[] = [];
  const priceGap = (decision.sellingPrice - recommendedPrice) / recommendedPrice;

  if (result.revenue > result.cost) factors.push("Omzet masih lebih besar daripada total biaya.");
  if (result.cost >= result.revenue * 0.9) factors.push("Biaya sudah sangat dekat dengan omzet, jadi profit tipis.");
  if (decision.promoBudget > 50_000) factors.push("Budget promo cukup besar dan ikut menekan margin.");
  if (decision.discountPercent > 10) factors.push("Diskon tinggi menurunkan pendapatan per produk.");
  if (result.remainingStock > 15) factors.push("Stok tersisa cukup banyak, sehingga modal belum berputar penuh.");
  if (result.demand > result.productsSold) factors.push("Demand lebih tinggi dari produk terjual, ada peluang penjualan yang belum tertangkap.");
  if (priceGap > 0.15) factors.push("Harga berada cukup jauh di atas rekomendasi pasar.");
  if (event.impact.costMultiplier > 1) factors.push("Event hari ini menaikkan biaya produksi.");
  if (event.impact.demandMultiplier > 1) factors.push("Event hari ini membantu menaikkan demand.");
  if (event.impact.demandMultiplier < 1) factors.push("Event hari ini menekan demand.");

  return factors.length ? factors.slice(0, 4) : ["Hasil terutama dipengaruhi kombinasi harga, stok, promo, dan kondisi pasar hari ini."];
}

function buildNextSuggestion({
  decision,
  nextRating,
  result,
}: {
  decision: DecisionSnapshot;
  nextRating: number;
  result: SimulationResult;
}) {
  if (result.profit < 0) {
    return "Besok kurangi biaya yang paling berat: promo, diskon, atau restock. Mulai dari perubahan kecil agar dampaknya mudah dibaca.";
  }
  if (result.remainingStock > 15) {
    return "Besok restock lebih hati-hati. Fokus menghabiskan stok yang ada sebelum menambah barang terlalu banyak.";
  }
  if (decision.promoBudget > 50_000 && result.profit < 50_000) {
    return "Besok uji promo lebih kecil agar terlihat apakah demand tetap cukup kuat tanpa biaya besar.";
  }
  if (nextRating < 4) {
    return "Besok prioritaskan kualitas produk dan layanan agar rating kembali sehat.";
  }

  return "Besok pertahankan strategi inti, lalu ubah satu variabel saja agar kamu tahu keputusan mana yang benar-benar berdampak.";
}

function stableStringify(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.entries(value as Record<string, unknown>)
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([key, entry]) => `${JSON.stringify(key)}:${stableStringify(entry)}`)
      .join(",")}}`;
  }

  return JSON.stringify(value);
}
