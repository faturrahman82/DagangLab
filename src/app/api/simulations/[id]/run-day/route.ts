import { calculateRoundResult } from "@/features/simulation/engine";
import { getMarketEventForDay } from "@/features/simulation/market-events";
import { fail, ok, parseJson } from "@/lib/api-response";
import { dailyDecisionSchema } from "@/lib/schemas";
import { requireUser } from "@/lib/supabase/server";
import { evaluateAchievementsAfterRunDay } from "@/server/achievements";
import { buildMentorFeedback } from "@/server/mentor";
import {
  applyHiddenEffectsToEventImpact,
  buildDailyFeedbackContext,
  createContextHash,
  evaluateHiddenEffectsAfterRunDay,
  explainRoundOutcome,
  type HiddenEffect,
} from "@/server/round-learning";

type ScenarioParameters = {
  baseCost?: number;
  baseDemand?: number;
  priceSensitivity?: number;
  promoEffect?: number;
  recommendedPrice?: number;
};

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const parsed = await parseJson(request, dailyDecisionSchema);
  if (!parsed.success) {
    return fail("Keputusan harian tidak valid.", 422, parsed.error.flatten());
  }

  const { error: authError, supabase, user } = await requireUser(request);
  if (authError || !user) return fail(authError ?? "Unauthorized", 401);

  const { data: simulation, error: simulationError } = await supabase
    .from("simulations")
    .select("*, scenarios(*)")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (simulationError || !simulation) return fail("Simulasi tidak ditemukan.", 404);
  if (simulation.current_day > simulation.total_days) {
    return fail("Simulasi ini sudah melewati durasi yang dipilih.", 409);
  }

  const parameters = (simulation.scenarios?.parameters ?? {}) as ScenarioParameters;
  const marketEvent = getMarketEventForDay(
    simulation.current_day,
    simulation.scenarios?.business_type,
  );
  const summary = (simulation.summary ?? {}) as { hiddenEffects?: HiddenEffect[] };
  const previousHiddenEffects = summary.hiddenEffects ?? [];
  const effectiveEventImpact = applyHiddenEffectsToEventImpact(
    marketEvent.impact,
    previousHiddenEffects,
  );
  const result = calculateRoundResult({
    availableStock: 40,
    decision: parsed.data,
    eventImpact: effectiveEventImpact,
    parameters: {
      baseCost: parameters.baseCost ?? 6500,
      baseDemand: parameters.baseDemand ?? 45,
      priceSensitivity: parameters.priceSensitivity ?? 0.75,
      promoEffect: parameters.promoEffect ?? 0.55,
      recommendedPrice: parameters.recommendedPrice ?? 12000,
    },
  });

  const dayNumber = simulation.current_day;
  const nextCash = Math.max(0, simulation.cash_balance + result.profit);
  const nextRating = Math.max(
      0,
    Math.min(5, Number(simulation.customer_rating) + result.customerRatingDelta),
  );
  const decisionSnapshot = {
    discountPercent: parsed.data.discountPercent,
    productQuality: parsed.data.productQuality,
    promoBudget: parsed.data.promoBudget,
    restockQuantity: parsed.data.restockQuantity,
    sellingPrice: parsed.data.sellingPrice,
    serviceLevel: parsed.data.serviceLevel,
  };
  const recommendedPrice = parameters.recommendedPrice ?? 12000;
  const outcome = explainRoundOutcome({
    decision: decisionSnapshot,
    event: { ...marketEvent, impact: effectiveEventImpact },
    nextRating,
    recommendedPrice,
    result,
  });
  const hiddenEffects = evaluateHiddenEffectsAfterRunDay({
    decision: decisionSnapshot,
    event: { ...marketEvent, impact: effectiveEventImpact },
    nextRating,
    previousHiddenEffects,
    recommendedPrice,
    result,
  });
  const feedbackContext = buildDailyFeedbackContext({
    dayNumber,
    decision: decisionSnapshot,
    event: { ...marketEvent, impact: effectiveEventImpact },
    hiddenEffects,
    outcome,
    result,
    scenarioTitle: simulation.scenarios?.title ?? "Simulasi bisnis",
    simulationId: id,
  });
  const contextHash = createContextHash(feedbackContext);

  const { data: cachedMentor } = await supabase
    .from("mentor_messages")
    .select("*")
    .eq("simulation_id", id)
    .eq("day_number", dayNumber)
    .eq("context_type", "daily_feedback")
    .eq("metadata->>context_hash", contextHash)
    .maybeSingle();

  const mentor = cachedMentor
    ? { model: cachedMentor.ai_model ?? "cached", text: cachedMentor.content }
    : await buildMentorFeedback({
        decision: parsed.data,
        hiddenEffects,
        outcome,
        result,
        scenarioTitle: simulation.scenarios?.title,
      });

  const { data: day, error: dayError } = await supabase
    .from("simulation_days")
    .insert({
      cost: result.cost,
      customer_rating: nextRating,
      customers_count: result.demand,
      day_number: dayNumber,
      ending_cash: nextCash,
      event_description: marketEvent.description,
      event_impact: effectiveEventImpact,
      event_title: marketEvent.title,
      market_mood: marketEvent.mood,
      products_sold: result.productsSold,
      profit: result.profit,
      result_summary: {
        contextHash,
        hiddenEffects,
        mentor: mentor.text,
        mentorModel: mentor.model,
        outcome,
        previousHiddenEffects,
      },
      revenue: result.revenue,
      simulation_id: id,
      starting_cash: simulation.cash_balance,
      stock_snapshot: { remainingStock: result.remainingStock },
    })
    .select("*")
    .single();

  if (dayError || !day) return fail(dayError?.message ?? "Gagal menyimpan hari.", 500);

  const { data: decision, error: decisionError } = await supabase
    .from("decisions")
    .insert({
      day_number: dayNumber,
      discount_percent: parsed.data.discountPercent,
      metadata: {},
      packaging_quality: parsed.data.packagingQuality,
      product_quality: parsed.data.productQuality,
      promo_budget: parsed.data.promoBudget,
      restock_quantity: parsed.data.restockQuantity,
      selling_price: parsed.data.sellingPrice,
      service_level: parsed.data.serviceLevel,
      simulation_day_id: day.id,
      simulation_id: id,
      strategy_notes: parsed.data.strategyNotes,
    })
    .select("*")
    .single();

  if (decisionError || !decision) {
    return fail(decisionError?.message ?? "Gagal menyimpan keputusan.", 500);
  }

  const { error: resultError } = await supabase.from("round_results").insert({
    cash_delta: result.profit,
    computed_factors: result,
    cost: result.cost,
    customer_rating_delta: result.customerRatingDelta,
    day_number: dayNumber,
    decision_id: decision.id,
    demand: result.demand,
    products_sold: result.productsSold,
    profit: result.profit,
    remaining_stock: result.remainingStock,
    revenue: result.revenue,
    simulation_day_id: day.id,
    simulation_id: id,
    what_went_well: result.whatWentWell,
    what_went_wrong: result.whatWentWrong,
  });

  if (resultError) return fail(resultError.message, 500);

  const { error: updateError } = await supabase
    .from("simulations")
    .update({
      cash_balance: nextCash,
      current_day: dayNumber + 1,
      customer_rating: nextRating,
      status: dayNumber >= simulation.total_days ? "completed" : simulation.status,
      summary: {
        ...summary,
        hiddenEffects,
        lastContextHash: contextHash,
        lastOutcome: outcome,
      },
      total_profit: simulation.total_profit + result.profit,
      total_revenue: simulation.total_revenue + result.revenue,
    })
    .eq("id", id);

  if (updateError) return fail(updateError.message, 500);

  if (!cachedMentor) {
    await supabase.from("mentor_messages").insert({
      ai_model: mentor.model,
      content: mentor.text,
      context_type: "daily_feedback",
      day_number: dayNumber,
      metadata: {
        context: feedbackContext,
        context_hash: contextHash,
        hiddenEffects,
        outcome,
      },
      role: "assistant",
      simulation_id: id,
      user_id: user.id,
    });
  }

  const unlockedAchievements = await evaluateAchievementsAfterRunDay({
    baseDemand: parameters.baseDemand ?? 45,
    dayNumber,
    decision: {
      promoBudget: parsed.data.promoBudget,
      sellingPrice: parsed.data.sellingPrice,
    },
    nextRating,
    recommendedPrice: parameters.recommendedPrice ?? 12000,
    result,
    simulation,
    simulationId: id,
    supabase,
    userId: user.id,
  });

  return ok({ day, mentor, result, unlockedAchievements });
}
