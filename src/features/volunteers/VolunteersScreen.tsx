/**
 * Volunteer Cadre Management Screen
 * Integrates with /api/volunteers & /api/volunteers/applications
 */

import React, { useState } from "react";
import {
  Users,
  UserCheck,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Clock,
  Shield,
  Search,
  Plus,
  Filter,
} from "lucide-react";
import { useVolunteersAndTasks } from "../../hooks/useVolunteersAndTasks";
import { SkeletonCard } from "../../components/common/Skeleton";
import { Volunteer } from "../../types/volunteer";

export const VolunteersScreen: React.FC = () => {
  const { volunteers, pendingApps, isLoading, approveApp } = useVolunteersAndTasks();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"cadre" | "applications">("cadre");

  if (isLoading && volunteers.length === 0) {
    return <SkeletonCard count={4} />;
  }

  // Sample data fallback if needed
  const displayVolunteers: Volunteer[] = volunteers.length > 0 ? volunteers : [
    {
      id: "v-1",
      name: "Aarav Kumar",
      phone: "+91 98765 43210",
      email: "aarav.vns@volunteers.in",
      role: "Booth Volunteer",
      ward: "Ward #12 Chetganj",
      boothAssigned: "Booth #1",
      tasksCompleted: 14,
      status: "Active",
      rating: 4.9,
    },
    {
      id: "v-2",
      name: "Kavita Mishra",
      phone: "+91 98123 45678",
      email: "kavita.m@volunteers.in",
      role: "Ward Captain",
      ward: "Ward #09 Luxa",
      boothAssigned: "Booth #2",
      tasksCompleted: 22,
      status: "Active",
      rating: 5.0,
    },
    {
      id: "v-3",
      name: "Rohit Tripathi",
      phone: "+91 98234 56789",
      email: "rohit.t@volunteers.in",
      role: "Survey & Canvasser",
      ward: "Ward #14 Dashaswamedh",
      boothAssigned: "Booth #3",
      tasksCompleted: 8,
      status: "Active",
      rating: 4.7,
    },
    {
      id: "v-4",
      name: "Meera Gupta",
      phone: "+91 98345 67890",
      email: "meera.g@volunteers.in",
      role: "Youth Wing Lead",
      ward: "Ward #22 Lanka",
      boothAssigned: "Booth #4",
      tasksCompleted: 19,
      status: "Active",
      rating: 4.9,
    },
  ];

  const filteredVolunteers = displayVolunteers.filter(
    (v) =>
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.ward?.toLowerCase().includes(search.toLowerCase()) ||
      v.role?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 dark:bg-slate-950 pb-16">
      {/* Top Segmented Header */}
      <div className="p-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 space-y-2.5">
        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          <button
            onClick={() => setActiveTab("cadre")}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "cadre"
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs"
                : "text-slate-500"
            }`}
          >
            Active Cadre ({displayVolunteers.length})
          </button>
          <button
            onClick={() => setActiveTab("applications")}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "applications"
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs"
                : "text-slate-500"
            }`}
          >
            Pending Apps ({pendingApps.length})
          </button>
        </div>

        {/* Search */}
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search volunteer by name, ward, role..."
            className="w-full pl-9 pr-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Cadre List */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
        {activeTab === "cadre" ? (
          filteredVolunteers.map((vol) => (
            <div
              key={vol.id}
              className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-sm">
                    {vol.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {vol.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {vol.role} • {vol.ward}
                    </p>
                  </div>
                </div>

                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  ★ {vol.rating || "4.8"}
                </span>
              </div>

              {/* Contact & Tasks Completed */}
              <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                  <span>{vol.tasksCompleted || 12} Tasks Done</span>
                </div>

                <a
                  href={`tel:${vol.phone}`}
                  className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-mono font-semibold"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{vol.phone}</span>
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="space-y-2.5">
            {pendingApps.length === 0 ? (
              <div className="text-center p-8 text-xs text-slate-500">
                No pending volunteer applications right now.
              </div>
            ) : (
              pendingApps.map((app) => (
                <div
                  key={app.id}
                  className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        {app.name}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        {app.phone} • {app.ward}
                      </p>
                    </div>
                    <button
                      onClick={() => approveApp(app.id)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-xs active:scale-95"
                    >
                      Approve Cadre
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
