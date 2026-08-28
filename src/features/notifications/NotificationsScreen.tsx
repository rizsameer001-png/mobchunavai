/**
 * Campaign Notifications & Real-Time Alerts Screen
 */

import React from "react";
import {
  Bell,
  CheckCircle,
  AlertTriangle,
  Flame,
  UserCheck,
  Sparkles,
  Clock,
} from "lucide-react";

export const NotificationsScreen: React.FC = () => {
  const notifications = [
    {
      id: "n-1",
      title: "VVPAT & Polling Station Ready",
      description: "ECI sector officer completed mock polling verification for Booths 1-4.",
      time: "10 mins ago",
      type: "success",
      icon: CheckCircle,
    },
    {
      id: "n-2",
      title: "New Volunteer Cadre Joined",
      description: "5 new booth volunteers registered in Ward #09 Luxa.",
      time: "1 hour ago",
      type: "info",
      icon: UserCheck,
    },
    {
      id: "n-3",
      title: "Ground Grievance Flagged",
      description: "Urgent issue logged regarding water supply in Ward #14 Dashaswamedh.",
      time: "3 hours ago",
      type: "alert",
      icon: AlertTriangle,
    },
    {
      id: "n-4",
      title: "AI Campaign Copilot Update",
      description: "New opposition rebuttal generated for weaver solar subsidy claim.",
      time: "5 hours ago",
      type: "ai",
      icon: Sparkles,
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20 bg-slate-50 dark:bg-slate-950">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Campaign Alerts & Push Dispatch
        </h2>
        <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400">
          Mark all read
        </span>
      </div>

      <div className="space-y-2.5">
        {notifications.map((n) => {
          const Icon = n.icon;
          return (
            <div
              key={n.id}
              className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-start gap-3"
            >
              <div
                className={`p-2 rounded-xl shrink-0 ${
                  n.type === "alert"
                    ? "bg-rose-100 text-rose-600 dark:bg-rose-950/60"
                    : n.type === "success"
                    ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60"
                    : n.type === "ai"
                    ? "bg-purple-100 text-purple-600 dark:bg-purple-950/60"
                    : "bg-blue-100 text-blue-600 dark:bg-blue-950/60"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {n.title}
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono">{n.time}</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {n.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
