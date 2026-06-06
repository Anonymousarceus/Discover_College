import { create } from "zustand";
import { College } from "@/types/college";

interface AppState {
  compareList: College[];

  addToCompare: (college: College) => void;

  removeFromCompare: (id: string) => void;

  clearCompare: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  compareList: [],

  addToCompare: (college) =>
    set((state) => {
      const alreadyExists = state.compareList.some(
        (c) => c.id === college.id
      );

      if (alreadyExists || state.compareList.length >= 3) {
        return state;
      }

      return {
        compareList: [...state.compareList, college],
      };
    }),

  removeFromCompare: (id) =>
    set((state) => ({
      compareList: state.compareList.filter(
        (college) => college.id !== id
      ),
    })),

  clearCompare: () =>
    set({
      compareList: [],
    }),
}));