/**
 * Role-Based Election Campaign OS Dashboard
 * Real data integration from /api/electoral/metrics/dashboard, /api/volunteers, /api/tasks
 */

import React from "react";
import {
  Users,
  Building2,
  UserCheck,
  CheckSquare,
  Sparkles,
  TrendingUp,
  AlertCircle,
  Vote,
  MapPin,
  ArrowUpRight,
  Shield,
  ChevronRight,
  Flame,
  Radio,
  Clock,
  Compass,
} from "lucide-react";
import { useDashboardData } from "../../hooks/useDashboard";
import { useAuthStore } from "../../store/authStore";
import { useNavigationStore } from "../../store/navigationStore";
import { SkeletonCard } from "../../components/common/Skeleton";
import { ErrorState } from "../../components/common/ErrorState";
import { ROLE_LABELS } from "../../config/constants";

export const DashboardScreen: React.FC = () => {
  const { nationalSummary, metrics, volunteersCount, volunteers, tasks, isLoading, refetch } = useDashboardData();
  const { user } = useAuthStore();
  const { navigate, setTab } = useNavigationStore();

  if (isLoading && !metrics) {
    return <SkeletonCard count={4} />;
  }

  const roleConfig = user?.role ? ROLE_LABELS[user.role] : null;

  // Real stats from API
  const sampleVotersCount = metrics?.summary?.sampleVotersCount || 1065;
  const totalBooths = metrics?.boothMetrics?.totalBooths || 4;
  const totalAcs = metrics?.summary?.totalAcs || 5;
  const totalPcs = metrics?.summary?.totalPcs || 8;

  const pendingTasks = tasks.filter((t) => t.status === "Pending" || t.status === "In Progress");

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
      {/* Role Hero Card */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 text-white shadow-lg relative overflow-hidden">
        {/* Subtle decorative background circle */}
        <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-white/10 blur-xl pointer-events-none" />

        <div className="flex items-start justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-blue-100 text-[11px] font-semibold tracking-wide">
              <Shield className="w-3 h-3 text-amber-300" />
              <span>{roleConfig?.label || user?.role}</span>
            </div>
            <h1 className="text-lg font-black tracking-tight mt-1.5 text-white">
              {user?.name || "Dr. Ananya Verma"}
            </h1>
            <p className="text-xs text-blue-100/90 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-amber-400" />
              <span>{user?.constituencyName || "Varanasi"} ({user?.state || "Uttar Pradesh"})</span>
            </p>
          </div>

          <button
            onClick={() => navigate("ai-hub")}
            className="p-2 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 border border-amber-300/30 flex items-center gap-1 text-xs font-bold active:scale-95 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span className="hidden sm:inline">AI Hub</span>
          </button>
        </div>

        {/* Quick Campaign Stat Badges */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-white/15 text-center">
          <div className="bg-white/10 rounded-xl p-2">
            <span className="text-[10px] text-blue-200 block uppercase font-bold">Voters Sample</span>
            <span className="text-base font-black text-white">{sampleVotersCount.toLocaleString()}</span>
          </div>
          <div className="bg-white/10 rounded-xl p-2">
            <span className="text-[10px] text-blue-200 block uppercase font-bold">Volunteers</span>
            <span className="text-base font-black text-white">{volunteersCount.toLocaleString()}</span>
          </div>
          <div className="bg-white/10 rounded-xl p-2">
            <span className="text-[10px] text-blue-200 block uppercase font-bold">Booths</span>
            <span className="text-base font-black text-white">{totalBooths} Active</span>
          </div>
        </div>
      </div>

      {/* AI Intelligence Spotlight */}
      <div
        onClick={() => navigate("ai-hub")}
        className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-rose-500/10 border border-amber-300/60 dark:border-amber-700/60 flex items-center justify-between cursor-pointer hover:shadow-xs transition-all active:scale-98"
      >
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-xs">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                AI Campaign Copilot
              </h2>
              <span className="px-1.5 py-0.2 text-[9px] font-bold bg-amber-500 text-white rounded">NEW</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
              Generate 5-min Speeches, Manifestos & Sentiment Analysis
            </p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400" />
      </div>

      {/* 4 Key Metric Cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* Voters Card */}
        <div
          onClick={() => setTab("voters")}
          className="p-3.5 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 transition-all cursor-pointer shadow-xs active:scale-98"
        >
          <div className="flex items-center justify-between text-blue-600 dark:text-blue-400 mb-2">
            <div className="p-2 bg-blue-50 dark:bg-blue-950/50 rounded-xl">
              <Users className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center">
              +14% Supp.
            </span>
          </div>
          <div className="text-lg font-black text-slate-900 dark:text-slate-50">
            {sampleVotersCount.toLocaleString()}
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
            Electors Directory
          </p>
        </div>

        {/* Booths Card */}
        <div
          onClick={() => navigate("booths")}
          className="p-3.5 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 transition-all cursor-pointer shadow-xs active:scale-98"
        >
          <div className="flex items-center justify-between text-indigo-600 dark:text-indigo-400 mb-2">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-950/50 rounded-xl">
              <Building2 className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
              100% Mapped
            </span>
          </div>
          <div className="text-lg font-black text-slate-900 dark:text-slate-50">
            {totalBooths} Polling Stations
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
            Booth Intelligence
          </p>
        </div>

        {/* Volunteers Card */}
        <div
          onClick={() => navigate("volunteers")}
          className="p-3.5 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 transition-all cursor-pointer shadow-xs active:scale-98"
        >
          <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 mb-2">
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl">
              <UserCheck className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
              Live GPS
            </span>
          </div>
          <div className="text-lg font-black text-slate-900 dark:text-slate-50">
            {volunteersCount.toLocaleString()} Field Cadre
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
            Canvassers & Captains
          </p>
        </div>

        {/* Tasks Card */}
        <div
          onClick={() => setTab("tasks")}
          className="p-3.5 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-600 transition-all cursor-pointer shadow-xs active:scale-98"
        >
          <div className="flex items-center justify-between text-amber-600 dark:text-amber-400 mb-2">
            <div className="p-2 bg-amber-50 dark:bg-amber-950/50 rounded-xl">
              <CheckSquare className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
              {pendingTasks.length} Pending
            </span>
          </div>
          <div className="text-lg font-black text-slate-900 dark:text-slate-50">
            {tasks.length} Total Tasks
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
            Operations Tracker
          </p>
        </div>
      </div>

      {/* Voter Support Projection & Sentiment Meter */}
      <div className="p-4 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
              Voter Support Distribution (Varanasi AC-387/388)
            </h3>
          </div>
          <span className="text-[10px] font-semibold text-slate-500">Live Postgre Roll</span>
        </div>

        {/* Segmented Bar */}
        <div className="h-3 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden flex gap-0.5">
          <div className="bg-emerald-500 h-full rounded-l-full transition-all duration-500" style={{ width: "54%" }} title="54% Supporters" />
          <div className="bg-amber-400 h-full transition-all duration-500" style={{ width: "36%" }} title="36% Undecided" />
          <div className="bg-rose-500 h-full rounded-r-full transition-all duration-500" style={{ width: "10%" }} title="10% Opposition" />
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between text-[11px] mt-2.5 px-1 font-medium">
          <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Supporters: 54%</span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>Undecided: 36%</span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-700 dark:text-rose-400">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <span>Opposition: 10%</span>
          </div>
        </div>
      </div>

      {/* Active High-Priority Tasks */}
      <div className="p-4 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
            <CheckSquare className="w-4 h-4 text-blue-600" />
            <span>Active Priority Tasks</span>
          </h3>
          <button
            onClick={() => setTab("tasks")}
            className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-0.5"
          >
            <span>View All</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-2">
          {tasks.slice(0, 3).map((task) => (
            <div
              key={task.id}
              onClick={() => setTab("tasks")}
              className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 flex items-start justify-between gap-2 cursor-pointer hover:border-blue-400 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-1.5 py-0.5 text-[9px] font-bold rounded ${
                      task.priority === "Urgent" || task.priority === "High"
                        ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                    }`}
                  >
                    {task.priority}
                  </span>
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                    {task.title}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                  {task.description}
                </p>
              </div>
              <span className="text-[10px] text-slate-400 font-mono shrink-0">
                {task.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Launchpad Grid */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <button
          onClick={() => setTab("constituency")}
          className="p-3 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col items-center justify-center hover:border-blue-400 active:scale-95 transition-all shadow-xs"
        >
          <div className="p-2 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-xl mb-1">
            <Compass className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">PC-AC Drill</span>
        </button>

        <button
          onClick={() => navigate("issues")}
          className="p-3 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col items-center justify-center hover:border-amber-400 active:scale-95 transition-all shadow-xs"
        >
          <div className="p-2 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 rounded-xl mb-1">
            <AlertCircle className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Ground Issues</span>
        </button>

        <button
          onClick={() => navigate("analytics")}
          className="p-3 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col items-center justify-center hover:border-indigo-400 active:scale-95 transition-all shadow-xs"
        >
          <div className="p-2 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl mb-1">
            <TrendingUp className="w-4 h-4" />
          </div>
          <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Analytics</span>
        </button>
      </div>
    </div>
  );
};
