import { create } from "zustand";

export const useFilePickerStore = create((set) => ({
  // State
  cvFiles: [],
  formData: {},
  status: "idle",

  // Actions
  setCVFiles: (files) => set({ cvFiles: files }),
  setFormData: (data) => set({ formData: data }),
  setStatus: (status) => set({ status }),

  // Add CV file
  addCVFile: (file) =>
    set((state) => ({
      cvFiles: [...state.cvFiles, file],
    })),

  // Remove CV file
  removeCVFile: (fileId) =>
    set((state) => ({
      cvFiles: state.cvFiles.filter((file) => file.id !== fileId),
    })),

  // Update form data
  updateFormData: (updates) =>
    set((state) => ({
      formData: { ...state.formData, ...updates },
    })),

  // Reset file picker state
  resetFilePicker: () =>
    set({
      cvFiles: [],
      formData: {},
      status: "idle",
    }),
}));

