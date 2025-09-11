import { create } from "zustand";

export const useFieldInputStore = create((set) => ({
  // State
  formik: null,

  // Actions
  setFormik: (formik) => set({ formik }),

  // Reset field input state
  resetFieldInput: () => set({ formik: null }),
}));

