/**
 * Demographic Analytics & Swing Polling Screen
 */

import React from "react";
import {
  BarChart3,
  PieChart,
  Users,
  TrendingUp,
  Activity,
  Award,
  MapPin,
  CheckCircle,
} from "lucide-react";
import { useDashboardData } from "../../hooks/useDashboard";

export const AnalyticsScreen: React.FC = () => {
  const { metrics } = useDashboardData();

  const ageGroups = [
    { label: "18-25 (Youth Voters)", count: "24%", color: "bg-blue-500" },
    { label: "26-40 (Working Age)", count: "38%", color: "bg-indigo-500" },
    { label: "41-60 (Middle Age)", count: "26%", color: "bg-purple-500" },
    { label: "60+ (Senior Citizens)", count: "12%", color: "bg-slate-400" },
  ];

  const communityBands = [
    { label: "OBC / Artisan Weavers", pct: 36, color: "bg-amber-500" },
    { label: "General / Business / Trade", pct: 32, color: "bg-blue-600" },
    { label: "Minority Communities", pct: 18, color: "bg-emerald-500" },
    { label: "SC / ST Groups", pct: 14, color: "bg-rose-500" },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20 bg-slate-50 dark:bg-slate-950">
      {/* Top Banner */}
      <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
              Varanasi Electorate Demographics
            </h2>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
            Neon SQL Roll
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Demographic and voting pattern modeling calibrated for AC-387 / AC-388.
        </p>
      </div>

      {/* Age Cohorts */}
      <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
          <Users className="w-4 h-4 text-indigo-600" />
          <span>Age Distribution of Electors</span>
        </h3>

        <div className="space-y-2">
          {ageGroups.map((grp) => (
            <div key={grp.label} className="space-y-1">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                <span>{grp.label}</span>
                <span className="font-bold">{grp.count}</span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${grp.color} rounded-full`}
                  style={{ width: grp.count }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Community & Caste Distribution */}
      <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
          <PieChart className="w-4 h-4 text-emerald-600" />
          <span>Socio-Demographic Composition</span>
        </h3>

        <div className="space-y-2.5">
          {communityBands.map((comm) => (
            <div key={comm.label} className="space-y-1">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300">
                <span>{comm.label}</span>
                <span className="font-bold">{comm.pct}%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${comm.color} rounded-full`}
                  style={{ width: `${comm.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Projected Turnout & Swing Index */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Projected Turnout</span>
          <div className="text-xl font-black text-blue-600 dark:text-blue-400">68.4%</div>
          <span className="text-[10px] text-emerald-600 font-semibold">+3.2% vs 2019</span>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Swing Electorate</span>
          <div className="text-xl font-black text-amber-500">38,200</div>
          <span className="text-[10px] text-amber-600 font-semibold">Priority Targets</span>
        </div>
      </div>
    </div>
  );
};
