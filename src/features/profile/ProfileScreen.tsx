/**
 * User Profile & System Configuration Screen
 */

import React, { useState } from "react";
import {
  User,
  Shield,
  MapPin,
  Moon,
  Sun,
  Database,
  Lock,
  LogOut,
  RefreshCw,
  Info,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { useThemeStore } from "../../store/themeStore";
import { useNavigationStore } from "../../store/navigationStore";
import { ROLE_LABELS, BASE_URL, APP_CONFIG } from "../../config/constants";
import { RoleSwitcherModal } from "../../components/common/RoleSwitcherModal";

export const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();
  const { navigate } = useNavigationStore();
  const [showRoleModal, setShowRoleModal] = useState(false);

  const roleConfig = user?.role ? ROLE_LABELS[user.role] : null;

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20 bg-slate-50 dark:bg-slate-950">
      {/* Profile Card */}
      <div className="p-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3.5">
        <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-md shrink-0">
          {user?.name?.slice(0, 2).toUpperCase() || "CA"}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50 truncate">
              {user?.name || "Dr. Ananya Verma"}
            </h2>
            <span
              className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${
                roleConfig?.badgeColor || "bg-blue-100 text-blue-800"
              }`}
            >
              {roleConfig?.label || user?.role}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
            {user?.email || "candidate@campaign.in"}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1 font-medium">
            <MapPin className="w-3 h-3 text-rose-500" />
            <span>{user?.constituencyName || "Varanasi"} ({user?.state || "UP"})</span>
          </p>
        </div>
      </div>

      {/* Role Management Card */}
      <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-600" />
            <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
              Assigned Campaign Role & Access
            </h3>
          </div>
          <button
            onClick={() => setShowRoleModal(true)}
            className="px-2.5 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 hover:bg-blue-100 rounded-lg text-xs font-bold transition-all active:scale-95"
          >
            Switch Role
          </button>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300">
          {roleConfig?.description || "Full operational access across constituency campaign modules."}
        </p>
      </div>

      {/* System & Database Status */}
      <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5">
        <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
          <Database className="w-4 h-4 text-emerald-600" />
          <span>Backend & Database Link</span>
        </h3>

        <div className="space-y-1.5 text-xs">
          <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-between">
            <span className="text-slate-500">Database Engine:</span>
            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
              Neon PostgreSQL
            </span>
          </div>

          <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-between">
            <span className="text-slate-500">Backend Server:</span>
            <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300 truncate max-w-[180px]">
              {BASE_URL}
            </span>
          </div>

          <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-between">
            <span className="text-slate-500">App Runtime:</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              React Native Expo v{APP_CONFIG.version}
            </span>
          </div>
        </div>
      </div>

      {/* Theme Settings */}
      <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {theme === "dark" ? <Moon className="w-4 h-4 text-amber-400" /> : <Sun className="w-4 h-4 text-slate-600" />}
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
              Dark Mode Appearance
            </h4>
            <p className="text-[11px] text-slate-500">
              Current: {theme === "dark" ? "Dark (Night Mode)" : "Light (Day Mode)"}
            </p>
          </div>
        </div>
        <button
          onClick={toggleTheme}
          className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold"
        >
          Toggle Theme
        </button>
      </div>

      {/* Sign Out Button */}
      <button
        onClick={async () => {
          await logout();
          navigate("login");
        }}
        className="w-full py-3 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/30 dark:hover:bg-rose-950/60 text-rose-600 dark:text-rose-400 rounded-2xl text-xs font-bold border border-rose-200 dark:border-rose-900/60 flex items-center justify-center gap-2 active:scale-98 transition-all"
      >
        <LogOut className="w-4 h-4" />
        <span>Sign Out & Disconnect Session</span>
      </button>

      {/* Role Switcher Modal */}
      <RoleSwitcherModal
        isOpen={showRoleModal}
        onClose={() => setShowRoleModal(false)}
      />
    </div>
  );
};
