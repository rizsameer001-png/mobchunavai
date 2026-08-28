/**
 * Theme, Language and Scope Store
 */

import { create } from "zustand";

export type ThemeMode = "light" | "dark";
export type Language = "en" | "hi" | "hinglish";

interface ThemeState {
  theme: ThemeMode;
  language: Language;
  selectedState: string;
  selectedConstituency: string;
  selectedWard: string;
  selectedBooth: string;
  
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  setLanguage: (lang: Language) => void;
  setScope: (scope: { state?: string; constituency?: string; ward?: string; booth?: string }) => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: "light",
  language: "en",
  selectedState: "Uttar Pradesh",
  selectedConstituency: "Varanasi",
  selectedWard: "ALL",
  selectedBooth: "ALL",

  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "light" ? "dark" : "light",
    })),

  setTheme: (theme: ThemeMode) => set({ theme }),

  setLanguage: (language: Language) => set({ language }),

  setScope: (scope) =>
    set((state) => ({
      selectedState: scope.state ?? state.selectedState,
      selectedConstituency: scope.constituency ?? state.selectedConstituency,
      selectedWard: scope.ward ?? state.selectedWard,
      selectedBooth: scope.booth ?? state.selectedBooth,
    })),
}));
