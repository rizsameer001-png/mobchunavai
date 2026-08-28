/**
 * ChunavAi Android Mobile App Entry Component
 * React Native + Expo + TypeScript Architecture
 */

import React, { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Stores
import { useNavigationStore } from "./store/navigationStore";
import { useAuthStore } from "./store/authStore";
import { useThemeStore } from "./store/themeStore";

// Shell & Navigation UI
import { AndroidFrame } from "./components/common/AndroidFrame";
import { Header } from "./components/common/Header";
import { BottomNav } from "./components/common/BottomNav";
import { Drawer } from "./components/common/Drawer";
import { RoleSwitcherModal } from "./components/common/RoleSwitcherModal";

// Screens
import { SplashScreen } from "./features/auth/SplashScreen";
import { LoginScreen } from "./features/auth/LoginScreen";
import { DashboardScreen } from "./features/dashboard/DashboardScreen";
import { ConstituencyScreen } from "./features/constituency/ConstituencyScreen";
import { VotersScreen } from "./features/voters/VotersScreen";
import { BoothsScreen } from "./features/booths/BoothsScreen";
import { VolunteersScreen } from "./features/volunteers/VolunteersScreen";
import { TasksScreen } from "./features/tasks/TasksScreen";
import { SurveysScreen } from "./features/surveys/SurveysScreen";
import { CampaignScreen } from "./features/campaign/CampaignScreen";
import { IssuesScreen } from "./features/issues/IssuesScreen";
import { AnalyticsScreen } from "./features/analytics/AnalyticsScreen";
import { NotificationsScreen } from "./features/notifications/NotificationsScreen";
import { ProfileScreen } from "./features/profile/ProfileScreen";

// AI Tool Screens
import { AIToolsHubScreen } from "./features/ai-tools/AIToolsHubScreen";
import { SpeechGeneratorScreen } from "./features/ai-tools/SpeechGeneratorScreen";
import { ManifestoBuilderScreen } from "./features/ai-tools/ManifestoBuilderScreen";
import { SocialGeneratorScreen } from "./features/ai-tools/SocialGeneratorScreen";
import { CampaignPlannerScreen } from "./features/ai-tools/CampaignPlannerScreen";
import { OppositionTrackerScreen } from "./features/ai-tools/OppositionTrackerScreen";
import { SentimentAnalysisScreen } from "./features/ai-tools/SentimentAnalysisScreen";

// Query client instance
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 30000,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

function AppContent() {
  const { currentScreen, currentTab, screenHistory, goBack, navigate } = useNavigationStore();
  const { isAuthenticated, restoreSession } = useAuthStore();
  const { theme } = useThemeStore();
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);

  // Sync theme to root class
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  // Initial session restoration
  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  // Render sub-screen content based on currentScreen & currentTab
  const renderScreenContent = () => {
    // Top-level entry screens
    if (currentScreen === "splash") {
      return <SplashScreen />;
    }

    if (currentScreen === "login") {
      return <LoginScreen />;
    }

    // Main 5-tab application view
    if (currentScreen === "main") {
      switch (currentTab) {
        case "dashboard":
          return <DashboardScreen />;
        case "constituency":
          return <ConstituencyScreen />;
        case "voters":
          return <VotersScreen />;
        case "tasks":
          return <TasksScreen />;
        case "profile":
          return <ProfileScreen />;
        default:
          return <DashboardScreen />;
      }
    }

    // Full-page sub-modules
    switch (currentScreen) {
      case "booths":
        return <BoothsScreen />;
      case "volunteers":
        return <VolunteersScreen />;
      case "surveys":
        return <SurveysScreen />;
      case "campaign":
        return <CampaignScreen />;
      case "issues":
        return <IssuesScreen />;
      case "analytics":
        return <AnalyticsScreen />;
      case "notifications":
        return <NotificationsScreen />;
      case "ai-hub":
        return <AIToolsHubScreen />;
      case "ai-speech":
        return <SpeechGeneratorScreen />;
      case "ai-manifesto":
        return <ManifestoBuilderScreen />;
      case "ai-social":
        return <SocialGeneratorScreen />;
      case "ai-planner":
        return <CampaignPlannerScreen />;
      case "ai-opposition":
        return <OppositionTrackerScreen />;
      case "ai-sentiment":
        return <SentimentAnalysisScreen />;
      default:
        return <DashboardScreen />;
    }
  };

  // Check if header and bottom nav should be displayed
  const isAuthScreen = currentScreen === "splash" || currentScreen === "login";

  return (
    <AndroidFrame>
      {!isAuthScreen && (
        <Header
          onOpenRoleSwitcher={() => setShowRoleSwitcher(true)}
          showBack={currentScreen !== "main"}
          onBack={goBack}
        />
      )}

      {/* Main Screen Content */}
      <main className="flex-1 flex flex-col w-full h-full overflow-hidden relative">
        {renderScreenContent()}
      </main>

      {/* Bottom Navigation for Main Tabs */}
      {!isAuthScreen && currentScreen === "main" && <BottomNav />}

      {/* Persistent Navigation Drawer */}
      <Drawer onOpenRoleSwitcher={() => setShowRoleSwitcher(true)} />

      {/* Quick Role Switcher Modal */}
      <RoleSwitcherModal
        isOpen={showRoleSwitcher}
        onClose={() => setShowRoleSwitcher(false)}
      />
    </AndroidFrame>
  );
}
