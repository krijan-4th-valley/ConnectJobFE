import { create } from "zustand";

export const useHeaderStore = create((set) => ({
  // State
  visibleModalSignIn: false,
  visibleModalFPW: false,
  visibleModalSignUp: false,
  visibleModalResend: false,

  // Actions
  setVisibleModalSignIn: (value) => set({ visibleModalSignIn: value }),
  setVisibleModalFPW: (value) => set({ visibleModalFPW: value }),
  setVisibleModalSignUp: (value) => set({ visibleModalSignUp: value }),
  setVisibleModalResend: (value) => set({ visibleModalResend: value }),

  // Reset all modals
  resetAllModals: () =>
    set({
      visibleModalSignIn: false,
      visibleModalFPW: false,
      visibleModalSignUp: false,
      visibleModalResend: false,
    }),
}));

