/**
 * Material Navigation Drawer Component
 * Full module index + Role Switcher & Live Database Status
 */

import React from "react";
import {
  X,
  LayoutDashboard,
  MapPin,
  Users,
  Building2,
  UserCheck,
  CheckSquare,
  ClipboardList,
  Flame,
  AlertTriangle,
  BarChart3,
  Sparkles,
  Bell,
  Settings,
  LogOut,
  Shield,
  Radio,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { useNavigationStore, AppScreen, BottomTab } from "../../store/navigationStore";
import { useAuthStore } from "../../store/authStore";
import { ROLE_LABELS, BASE_URL } from "../../config/constants";

interface DrawerProps {
  onOpenRoleSwitcher: () => void;
}

interface DrawerMenuItem {
  id: string;
  label: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  highlight?: boolean;
}

export const Drawer: React.FC<DrawerProps> = ({ onOpenRoleSwitcher }) => {
  const { isDrawerOpen, closeDrawer, navigate, setTab } = useNavigationStore();
  const { user, logout } = useAuthStore();

  if (!isDrawerOpen) return null;

  const roleConfig = user?.role ? ROLE_LABELS[user.role] : null;

  const menuItems: DrawerMenuItem[] = [
    {
      id: "dashboard",
      label: "Live Dashboard",
      icon: LayoutDashboard,
      action: () => {
        setTab("dashboard");
        closeDrawer();
      },
    },
    {
      id: "constituency",
      label: "Constituency (PC → AC → Ward → Booth)",
      icon: MapPin,
      badge: "Hierarchy",
      action: () => {
        setTab("constituency");
        closeDrawer();
      },
    },
    {
      id: "voters",
      label: "Voters Management",
      icon: Users,
      badge: "Neon SQL",
      action: () => {
        setTab("voters");
        closeDrawer();
      },
    },
    {
      id: "booths",
      label: "Polling Booths & Vulnerability",
      icon: Building2,
      action: () => {
        navigate("booths");
        closeDrawer();
      },
    },
    {
      id: "volunteers",
      label: "Volunteer Cadre Management",
      icon: UserCheck,
      badge: "1,000+",
      action: () => {
        navigate("volunteers");
        closeDrawer();
      },
    },
    {
      id: "tasks",
      label: "Field Tasks Board",
      icon: CheckSquare,
      action: () => {
        setTab("tasks");
        closeDrawer();
      },
    },
    {
      id: "surveys",
      label: "Ground Surveys & Demands",
      icon: ClipboardList,
      action: () => {
        navigate("surveys");
        closeDrawer();
      },
    },
    {
      id: "campaign",
      label: "Parties & ECI Elections",
      icon: Flame,
      action: () => {
        navigate("campaign");
        closeDrawer();
      },
    },
    {
      id: "issues",
      label: "Ground Issues & Grievances",
      icon: AlertTriangle,
      action: () => {
        navigate("issues");
        closeDrawer();
      },
    },
    {
      id: "analytics",
      label: "Demographics & Analytics",
      icon: BarChart3,
      action: () => {
        navigate("analytics");
        closeDrawer();
      },
    },
    {
      id: "ai-hub",
      label: "AI Tools Hub",
      icon: Sparkles,
      badge: "AI Studio",
      highlight: true,
      action: () => {
        navigate("ai-hub");
        closeDrawer();
      },
    },
    {
      id: "notifications",
      label: "Campaign Notifications",
      icon: Bell,
      action: () => {
        navigate("notifications");
        closeDrawer();
      },
    },
    {
      id: "profile",
      label: "My Profile & Security",
      icon: Settings,
      action: () => {
        setTab("profile");
        closeDrawer();
      },
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true">
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={closeDrawer}
      />

      {/* Drawer surface */}
      <div
        id="navigation-drawer-panel"
        className="relative z-10 w-4/5 max-w-xs h-full bg-white dark:bg-slate-900 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-left duration-200"
      >
        {/* Drawer Header */}
        <div className="p-4 bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 text-white relative">
          <button
            id="drawer-close-btn"
            onClick={closeDrawer}
            className="absolute top-3.5 right-3.5 p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 active:scale-95 transition-all"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mt-1">
            <div className="w-12 h-12 rounded-full ring-2 ring-white/30 overflow-hidden bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-md shrink-0">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                user?.name?.slice(0, 2).toUpperCase() || "CA"
              )}
            </div>

            <div className="flex-1 min-w-0 pr-6">
              <h2 className="text-sm font-bold truncate text-white leading-snug">
                {user?.name || "Dr. Ananya Verma"}
              </h2>
              <p className="text-xs text-blue-100/80 truncate">
                {user?.email || "candidate@campaign.in"}
              </p>
              <div className="flex items-center gap-1 mt-1 text-[11px] text-blue-200">
                <MapPin className="w-3 h-3 shrink-0" />
                <span className="truncate">{user?.constituencyName || "Varanasi"} ({user?.state || "UP"})</span>
              </div>
            </div>
          </div>

          {/* Quick Role Switcher Banner inside Drawer */}
          <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center justify-between">
            <button
              onClick={() => {
                closeDrawer();
                onOpenRoleSwitcher();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/15 hover:bg-white/25 text-white text-xs font-semibold tracking-wide transition-all active:scale-95 w-full justify-between"
            >
              <div className="flex items-center gap-1.5 truncate">
                <Shield className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="truncate">{roleConfig?.label || user?.role}</span>
              </div>
              <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded text-white/90 shrink-0">
                Switch Role
              </span>
            </button>
          </div>
        </div>

        {/* Navigation Items List */}
        <div className="flex-1 px-2.5 py-3 space-y-1 overflow-y-auto">
          <div className="px-2 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Campaign Modules
          </div>

          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                id={`drawer-menu-item-${item.id}`}
                onClick={item.action}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                  item.highlight
                    ? "bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/60 font-semibold"
                    : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 active:bg-slate-200 dark:active:bg-slate-700"
                }`}
              >
                <div className="flex items-center gap-3 truncate">
                  <div
                    className={`p-1.5 rounded-lg ${
                      item.highlight
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="truncate">{item.label}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {item.badge && (
                    <span
                      className={`px-1.5 py-0.5 text-[10px] font-bold rounded ${
                        item.highlight
                          ? "bg-blue-600 text-white"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Backend & ECI Connection Status in Drawer Footer */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
          <div className="flex items-center justify-between mb-2 px-1">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Neon SQL Connected</span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">v2.4.0</span>
          </div>

          <button
            id="drawer-logout-btn"
            onClick={async () => {
              await logout();
              closeDrawer();
              navigate("login");
            }}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out / Switch User</span>
          </button>
        </div>
      </div>
    </div>
  );
};
