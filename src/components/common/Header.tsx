/**
 * Material Top App Bar Header
 */

import React from "react";
import {
  Menu,
  ArrowLeft,
  Sun,
  Moon,
  Bell,
  Shield,
  Layers,
  Sparkles,
} from "lucide-react";
import { useNavigationStore } from "../../store/navigationStore";
import { useAuthStore } from "../../store/authStore";
import { useThemeStore } from "../../store/themeStore";
import { ROLE_LABELS } from "../../config/constants";

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  onOpenRoleSwitcher?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  onBack,
  onOpenRoleSwitcher,
}) => {
  const { currentScreen, screenHistory, goBack, openDrawer, navigate } = useNavigationStore();
  const { user } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();

  const isDark = theme === "dark";
  const roleConfig = user?.role ? ROLE_LABELS[user.role] : null;

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      goBack();
    }
  };

  const displayTitle = title || (currentScreen === "main" ? "ChunavAi OS" : currentScreen.replace(/-/g, " "));

  return (
    <header
      id="app-header"
      className="sticky top-0 z-30 flex flex-col w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors shadow-xs"
    >
      <div className="flex items-center justify-between px-3.5 py-2.5">
        {/* Left Action: Back or Drawer Menu */}
        <div className="flex items-center gap-2">
          {showBack || (screenHistory.length > 1 && currentScreen !== "main") ? (
            <button
              id="header-back-btn"
              onClick={handleBack}
              className="p-2 -ml-1 text-slate-700 dark:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 transition-all"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <button
              id="header-drawer-toggle"
              onClick={openDrawer}
              className="p-2 -ml-1 text-slate-700 dark:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 transition-all"
              aria-label="Open menu drawer"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          {/* Title and Branding */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-base tracking-tight text-slate-900 dark:text-slate-50 capitalize">
                {displayTitle}
              </span>
              {currentScreen === "main" && (
                <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold bg-blue-600 text-white rounded-md tracking-wider uppercase">
                  ECI OS
                </span>
              )}
            </div>
            {subtitle ? (
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium truncate max-w-[200px]">
                {subtitle}
              </span>
            ) : user ? (
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                {user.constituencyName || "Varanasi"} • {user.state || "Uttar Pradesh"}
              </span>
            ) : null}
          </div>
        </div>

        {/* Right Actions: AI quick button, Role badge button, Notification, Theme */}
        <div className="flex items-center gap-1">
          {/* AI Tools Hub Shortcut */}
          <button
            id="header-ai-hub-btn"
            onClick={() => navigate("ai-hub")}
            className="p-1.5 text-blue-600 dark:text-blue-400 rounded-full hover:bg-blue-50 dark:hover:bg-blue-950/40 active:scale-95 transition-all"
            title="AI Campaign Tools Hub"
          >
            <Sparkles className="w-4.5 h-4.5" />
          </button>

          {/* Role Pill Switcher */}
          {user && (
            <button
              id="header-role-badge-btn"
              onClick={onOpenRoleSwitcher}
              className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full border transition-all active:scale-95 ${
                roleConfig?.badgeColor || "bg-blue-50 text-blue-700 border-blue-200"
              }`}
              title="Click to switch role"
            >
              <Shield className="w-3 h-3 shrink-0" />
              <span className="truncate max-w-[70px] sm:max-w-[100px] text-[11px]">
                {roleConfig?.label || user.role}
              </span>
            </button>
          )}

          {/* Notifications */}
          <button
            id="header-notifications-btn"
            onClick={() => navigate("notifications")}
            className="relative p-1.5 text-slate-600 dark:text-slate-300 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 transition-all"
            aria-label="Notifications"
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
          </button>

          {/* Theme Toggle */}
          <button
            id="header-theme-toggle"
            onClick={toggleTheme}
            className="p-1.5 text-slate-600 dark:text-slate-300 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-95 transition-all"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5 text-slate-600" />}
          </button>
        </div>
      </div>
    </header>
  );
};
