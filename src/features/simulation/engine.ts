import { z } from "zod";

import type { MarketEventImpact } from "@/features/simulation/market-events";

export const simulationDecisionSchema = z.object({
  sellingPrice: z.number().int().nonnegative(),
  restockQuantity: z.number().int().nonnegative(),
  promoBudget: z.number().int().nonnegative(),
  discountPercent: z.number().min(0).max(100),
  productQuality: z.number().int().min(1).max(5),
  packagingQuality: z.number().int().min(1).max(5),
  serviceLevel: z.number().int().min(1).max(5),
});

export type SimulationDecision = z.infer<typeof simulationDecisionSchema>;

export type SimulationParameters = {
  baseDemand: number;
  priceSensitivity: number;
  promoEffect: number;
  baseCost: number;
  recommendedPrice: number;
};

export type SimulationResult = {
  demand: number;
  productsSold: number;
  revenue: number;
  cost: number;
  profit: number;
  remainingStock: number;
  customerRatingDelta: number;
  whatWentWell: string[];
  whatWentWrong: string[];
};

type CalculateRoundInput = {
  decision: SimulationDecision;
  eventImpact?: MarketEventImpact;
  parameters: SimulationParameters;
  availableStock: number;
};

export function calculateRoundResult({
  decision,
  eventImpact,
  parameters,
  availableStock,
}: CalculateRoundInput): SimulationResult {
  const validatedDecision = simulationDecisionSchema.parse(decision);
  const impact = eventImpact ?? {
    costMultiplier: 1,
    demandMultiplier: 1,
    priceSensitivityMultiplier: 1,
    promoEffectMultiplier: 1,
    ratingDelta: 0,
    restockFulfillmentMultiplier: 1,
  };
  const fulfilledRestock = Math.floor(
    validatedDecision.restockQuantity * impact.restockFulfillmentMultiplier,
  );
  const effectiveStock = availableStock + fulfilledRestock;
  const priceGap =
    (validatedDecision.sellingPrice - parameters.recommendedPrice) /
    parameters.recommendedPrice;
  const priceDemandImpact =
    1 - priceGap * parameters.priceSensitivity * impact.priceSensitivityMultiplier;
  const promoDemandImpact =
    1 +
    (validatedDecision.promoBudget / 100_000) *
      parameters.promoEffect *
      impact.promoEffectMultiplier;
  const qualityImpact =
    1 +
    (validatedDecision.productQuality +
      validatedDecision.packagingQuality +
      validatedDecision.serviceLevel -
      9) *
      0.05;
  const discountImpact = 1 + validatedDecision.discountPercent / 200;

  const demand = Math.max(
    0,
    Math.round(
      parameters.baseDemand *
        priceDemandImpact *
        promoDemandImpact *
        qualityImpact *
        discountImpact *
        impact.demandMultiplier,
    ),
  );
  const productsSold = Math.min(demand, effectiveStock);
  const discountedPrice = Math.round(
    validatedDecision.sellingPrice * (1 - validatedDecision.discountPercent / 100),
  );
  const revenue = productsSold * discountedPrice;
  const adjustedBaseCost = Math.round(parameters.baseCost * impact.costMultiplier);
  const restockCost = fulfilledRestock * adjustedBaseCost;
  const productCost = productsSold * adjustedBaseCost;
  const cost = restockCost + productCost + validatedDecision.promoBudget;
  const profit = revenue - cost;
  const remainingStock = effectiveStock - productsSold;
  const customerRatingDelta = Math.max(
    -0.5,
    Math.min(
      0.5,
      (validatedDecision.productQuality - 3) * 0.08 +
        (validatedDecision.serviceLevel - 3) * 0.07 -
        Math.max(0, priceGap) * 0.25 +
        impact.ratingDelta,
    ),
  );

  return {
    demand,
    productsSold,
    revenue,
    cost,
    profit,
    remainingStock,
    customerRatingDelta: Number(customerRatingDelta.toFixed(2)),
    whatWentWell: buildPositiveSignals(profit, demand, productsSold, effectiveStock),
    whatWentWrong: buildRiskSignals(
      profit,
      demand,
      productsSold,
      effectiveStock,
      priceGap,
      fulfilledRestock,
      validatedDecision.restockQuantity,
    ),
  };
}

function buildPositiveSignals(
  profit: number,
  demand: number,
  productsSold: number,
  stock: number,
) {
  const signals: string[] = [];

  if (profit > 0) signals.push("Keputusan hari ini menghasilkan profit positif.");
  if (demand > productsSold) signals.push("Permintaan pasar lebih tinggi dari stok tersedia.");
  if (productsSold >= stock * 0.8) signals.push("Mayoritas stok berhasil terjual.");

  return signals;
}

function buildRiskSignals(
  profit: number,
  demand: number,
  productsSold: number,
  stock: number,
  priceGap: number,
  fulfilledRestock: number,
  requestedRestock: number,
) {
  const signals: string[] = [];

  if (profit < 0) signals.push("Biaya hari ini lebih besar daripada pendapatan.");
  if (priceGap > 0.2) signals.push("Harga jauh di atas rekomendasi pasar.");
  if (productsSold < stock * 0.35) signals.push("Banyak stok belum bergerak.");
  if (demand > productsSold) signals.push("Ada potensi penjualan hilang karena stok terbatas.");
  if (fulfilledRestock < requestedRestock) signals.push("Restock tidak masuk penuh karena event pasar.");

  return signals;
}
