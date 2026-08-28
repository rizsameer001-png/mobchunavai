/**
 * Navigation Store with Android Stack Back Navigation & Active Tab
 */

import { create } from "zustand";

export type BottomTab = "dashboard" | "constituency" | "voters" | "tasks" | "profile";

export type AppScreen =
  | "splash"
  | "login"
  | "main"
  | "voter-detail"
  | "booths"
  | "volunteers"
  | "surveys"
  | "campaign"
  | "issues"
  | "analytics"
  | "ai-hub"
  | "ai-speech"
  | "ai-manifesto"
  | "ai-social"
  | "ai-planner"
  | "ai-opposition"
  | "ai-sentiment"
  | "notifications";

interface NavigationState {
  currentTab: BottomTab;
  currentScreen: AppScreen;
  screenHistory: AppScreen[];
  screenParams: Record<string, any>;
  isDrawerOpen: boolean;
  
  // Actions
  setTab: (tab: BottomTab) => void;
  navigate: (screen: AppScreen, params?: Record<string, any>) => void;
  goBack: () => boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
}

export const useNavigationStore = create<NavigationState>((set, get) => ({
  currentTab: "dashboard",
  currentScreen: "main",
  screenHistory: ["main"],
  screenParams: {},
  isDrawerOpen: false,

  setTab: (tab: BottomTab) =>
    set({
      currentTab: tab,
      currentScreen: "main",
      screenHistory: ["main"],
      isDrawerOpen: false,
    }),

  navigate: (screen: AppScreen, params = {}) =>
    set((state) => ({
      currentScreen: screen,
      screenHistory: [...state.screenHistory, screen],
      screenParams: params,
      isDrawerOpen: false,
    })),

  goBack: () => {
    const history = get().screenHistory;
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      const prevScreen = newHistory[newHistory.length - 1];
      set({
        currentScreen: prevScreen,
        screenHistory: newHistory,
      });
      return true; // handled
    }
    return false; // at root
  },

  openDrawer: () => set({ isDrawerOpen: true }),
  closeDrawer: () => set({ isDrawerOpen: false }),
  toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),
}));
