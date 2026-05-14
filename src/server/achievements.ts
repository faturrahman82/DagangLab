import type { SupabaseClient } from "@supabase/supabase-js";

import type { SimulationResult } from "@/features/simulation/engine";
import type { Difficulty, MentorIntensity, SimulationMode } from "@/lib/supabase/types";

type SimulationSnapshot = {
  customer_rating: number | string;
  difficulty: Difficulty;
  mentor_intensity: MentorIntensity;
  mode: SimulationMode;
  status: string;
  total_days: number;
};

type AchievementEvaluationInput = {
  baseDemand: number;
  dayNumber: number;
  decision: {
    promoBudget: number;
    sellingPrice: number;
  };
  nextRating: number;
  recommendedPrice: number;
  result: SimulationResult;
  simulation: SimulationSnapshot;
  simulationId: string;
  supabase: SupabaseClient;
  userId: string;
};

type AchievementRule = {
  matched: boolean;
  slug: string;
};

export async function evaluateAchievementsAfterRunDay({
  baseDemand,
  decision,
  nextRating,
  recommendedPrice,
  result,
  simulationId,
  supabase,
  userId,
}: AchievementEvaluationInput) {
  const recentProfits = await getRecentProfits(supabase, simulationId);
  const priceGap = Math.abs(decision.sellingPrice - recommendedPrice) / recommendedPrice;
  const rules: AchievementRule[] = [
    {
      matched: result.profit > 0,
      slug: "profit-pertama",
    },
    {
      matched: [result.profit, ...recentProfits].slice(0, 3).every((profit) => profit > 0),
      slug: "anti-rugi-3-hari",
    },
    {
      matched: result.remainingStock > 0 && result.remainingStock <= 12,
      slug: "master-restock",
    },
    {
      matched: decision.promoBudget > 0 && result.demand >= baseDemand,
      slug: "raja-promo",
    },
    {
      matched: priceGap <= 0.1 && nextRating >= 4,
      slug: "harga-tepat",
    },
  ];
  const matchedSlugs = rules.filter((rule) => rule.matched).map((rule) => rule.slug);

  if (!matchedSlugs.length) return [];

  const { data: achievements, error: achievementError } = await supabase
    .from("achievements")
    .select("id, slug, title")
    .in("slug", matchedSlugs);

  if (achievementError || !achievements?.length) return [];

  const achievementIds = achievements.map((achievement) => achievement.id);
  const { data: existing } = await supabase
    .from("user_achievements")
    .select("achievement_id")
    .eq("user_id", userId)
    .in("achievement_id", achievementIds);
  const existingIds = new Set((existing ?? []).map((row) => row.achievement_id));
  const newAchievements = achievements.filter((achievement) => !existingIds.has(achievement.id));

  if (!newAchievements.length) return [];

  const { error: insertError } = await supabase.from("user_achievements").insert(
    newAchievements.map((achievement) => ({
      achievement_id: achievement.id,
      simulation_id: simulationId,
      user_id: userId,
    })),
  );

  if (insertError) return [];

  return newAchievements.map((achievement) => ({
    slug: achievement.slug,
    title: achievement.title,
  }));
}

async function getRecentProfits(supabase: SupabaseClient, simulationId: string) {
  const { data } = await supabase
    .from("round_results")
    .select("profit")
    .eq("simulation_id", simulationId)
    .order("day_number", { ascending: false })
    .limit(2);

  return (data ?? []).map((row) => Number(row.profit));
}
