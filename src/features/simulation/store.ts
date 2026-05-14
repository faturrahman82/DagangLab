import { create } from "zustand";

import type { SimulationDecision } from "@/features/simulation/engine";

type VisibleSimulationDecision = Omit<SimulationDecision, "packagingQuality">;

type SimulationDraftState = VisibleSimulationDecision & {
  strategyNotes: string;
  updateDecision: (decision: Partial<VisibleSimulationDecision & { strategyNotes: string }>) => void;
};

export const useSimulationDraftStore = create<SimulationDraftState>((set) => ({
  discountPercent: 0,
  productQuality: 3,
  promoBudget: 35000,
  restockQuantity: 20,
  sellingPrice: 14000,
  serviceLevel: 3,
  strategyNotes: "",
  updateDecision: (decision) => set((state) => ({ ...state, ...decision })),
}));
