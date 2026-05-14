export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Difficulty = "mudah" | "sedang" | "sulit";
export type SimulationStatus = "active" | "completed" | "abandoned";
export type SimulationMode = "santai" | "tantangan";
export type MentorIntensity = "ringkas" | "normal" | "detail";

export type Scenario = {
  id: string;
  slug: string;
  title: string;
  business_type: string;
  description: string;
  difficulty: Difficulty;
  starting_capital: number;
  target_market: string;
  estimated_days: number;
  main_challenge: string | null;
  market_condition: string | null;
  competitor_condition: string | null;
  win_condition: string | null;
  risk_factors: Json;
  initial_stock: Json;
  parameters: Json;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type Profile = {
  avatar_url: string | null;
  created_at: string;
  experience_level: "pemula" | "menengah" | "lanjut";
  full_name: string | null;
  goal: string | null;
  id: string;
  level: number;
  preferred_business_type: string | null;
  role: "pelajar" | "mahasiswa" | "umkm_pemula" | "mentor_guru" | "lainnya";
  settings: Json;
  updated_at: string;
  xp: number;
};

export type Simulation = {
  cash_balance: number;
  completed_at: string | null;
  created_at: string;
  current_day: number;
  customer_rating: number;
  decision_score: number;
  difficulty: Difficulty;
  final_rank: string | null;
  final_score: number | null;
  id: string;
  mentor_intensity: MentorIntensity;
  mode: SimulationMode;
  name: string;
  scenario_id: string | null;
  settings: Json;
  started_at: string;
  starting_capital: number;
  status: SimulationStatus;
  summary: Json;
  total_days: number;
  total_profit: number;
  total_revenue: number;
  updated_at: string;
  user_id: string;
};

export type SimulationDay = {
  cost: number;
  created_at: string;
  customer_rating: number;
  customers_count: number;
  day_number: number;
  ending_cash: number;
  event_description: string | null;
  event_impact: Json;
  event_title: string | null;
  id: string;
  market_mood: string | null;
  products_sold: number;
  profit: number;
  result_summary: Json;
  revenue: number;
  simulation_id: string;
  starting_cash: number;
  stock_snapshot: Json;
};

export type RoundResult = {
  cash_delta: number;
  computed_factors: Json;
  cost: number;
  created_at: string;
  customer_rating_delta: number;
  day_number: number;
  decision_id: string;
  demand: number;
  id: string;
  products_sold: number;
  profit: number;
  remaining_stock: number;
  revenue: number;
  simulation_day_id: string;
  simulation_id: string;
  what_went_well: string[];
  what_went_wrong: string[];
};

export type MentorMessage = {
  ai_model: string | null;
  content: string;
  context_type: "chat" | "daily_feedback" | "market_event" | "final_report" | "lesson_recommendation";
  created_at: string;
  day_number: number | null;
  id: string;
  metadata: Json;
  role: "user" | "assistant" | "system";
  simulation_id: string | null;
  user_id: string;
};

export type Achievement = {
  category: string;
  created_at: string;
  criteria: Json;
  description: string;
  icon: string | null;
  id: string;
  slug: string;
  title: string;
  xp_reward: number;
};

export type LeaderboardEntry = {
  created_at: string;
  customer_rating: number;
  days_survived: number;
  difficulty: Difficulty;
  id: string;
  scenario_id: string | null;
  score: number;
  simulation_id: string;
  total_profit: number;
  user_id: string;
};

export type LeaderboardEntryWithProfile = LeaderboardEntry & {
  display_name: string;
  scenario_title: string | null;
};

export type AchievementWithUnlock = Achievement & {
  earned_at: string | null;
  unlocked: boolean;
};

export type UserAnalytics = {
  active_count: number;
  average_rating: number;
  best_score: number;
  chart: Array<{
    customer_rating: number;
    day: string;
    profit: number;
    revenue: number;
  }>;
  simulations_count: number;
  total_profit: number;
  total_revenue: number;
};
