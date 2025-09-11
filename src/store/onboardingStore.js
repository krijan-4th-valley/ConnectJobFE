import { create } from "zustand";

export const useOnboardingStore = create((set) => ({
  // State
  memberInfo: {},
  step: 1,
  id: null,

  // Actions
  setMemberInfo: (info) => set({ memberInfo: info }),
  setStep: (step) => set({ step }),
  setId: (id) => set({ id }),

  // Update specific member info
  updateMemberInfo: (updates) =>
    set((state) => ({
      memberInfo: { ...state.memberInfo, ...updates },
    })),

  // Reset onboarding state
  resetOnboarding: () =>
    set({
      memberInfo: {},
      step: 1,
      id: null,
    }),
}));

