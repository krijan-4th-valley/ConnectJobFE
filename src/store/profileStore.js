import { create } from 'zustand';

export const useProfileStore = create((set) => ({
  // State
  visibleModal: false,
  visibleModalUploaded: false,

  // Actions
  setVisibleModal: (value) => set({ visibleModal: value }),
  setVisibleModalUploaded: (value) => set({ visibleModalUploaded: value }),
}));
