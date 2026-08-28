/**
 * Material 3 Style Bottom Navigation Bar
 * Tabs: Dashboard | Constituency | Voters | Tasks | Profile
 */

import React from "react";
import { LayoutDashboard, MapPin, Users, CheckSquare, UserCheck } from "lucide-react";
import { useNavigationStore, BottomTab } from "../../store/navigationStore";

interface NavItem {
  key: BottomTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "constituency", label: "Constituency", icon: MapPin },
  { key: "voters", label: "Voters", icon: Users },
  { key: "tasks", label: "Tasks", icon: CheckSquare },
  { key: "profile", label: "Profile", icon: UserCheck },
];

export const BottomNav: React.FC = () => {
  const { currentTab, setTab, currentScreen } = useNavigationStore();

  // If in full-page sub-flow, we keep navigation visible but highlight tab
  return (
    <nav
      id="bottom-navigation-bar"
      className="sticky bottom-0 z-30 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 transition-colors shadow-lg"
      aria-label="Main Navigation"
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.key && currentScreen === "main";

          return (
            <button
              key={item.key}
              id={`bottom-nav-tab-${item.key}`}
              onClick={() => setTab(item.key)}
              className="group relative flex flex-col items-center justify-center py-1 select-none transition-all"
            >
              {/* Active Indicator Pill */}
              <div
                className={`flex items-center justify-center px-4 py-1 rounded-full transition-all duration-200 ${
                  isActive
                    ? "bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 scale-105"
                    : "text-slate-500 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200"
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform ${isActive ? "stroke-[2.5]" : "stroke-[1.8]"}`} />
              </div>

              {/* Tab Label */}
              <span
                className={`text-[11px] font-medium tracking-tight mt-0.5 transition-colors ${
                  isActive
                    ? "text-blue-700 dark:text-blue-300 font-semibold"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
