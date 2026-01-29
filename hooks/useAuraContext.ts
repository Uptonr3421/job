
import { create } from 'zustand';

interface AuraContextState {
  insights: Record<string, any>;
  addInsight: (key: string, value: any) => void;
}

export const useAuraContext = create<AuraContextState>((set) => ({
  insights: {},
  addInsight: (key, value) =>
    set((state) => ({ insights: { ...state.insights, [key]: value } })),
}));
