/**
 * Ground Issues & Citizen Grievance Tracker Screen
 * Integrates with /api/campaign/issues
 */

import React, { useState, useEffect } from "react";
import {
  AlertTriangle,
  MapPin,
  Clock,
  CheckCircle,
  Plus,
  Filter,
  Search,
} from "lucide-react";
import { campaignService } from "../../api/campaign.service";
import { SkeletonCard } from "../../components/common/Skeleton";

export const IssuesScreen: React.FC = () => {
  const [issues, setIssues] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterSeverity, setFilterSeverity] = useState("ALL");

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const res = await campaignService.getIssues();
        setIssues(res.data || []);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  if (isLoading && issues.length === 0) {
    return <SkeletonCard count={4} />;
  }

  const displayIssues = issues.length > 0 ? issues : [
    {
      id: "i-1",
      title: "Clogged Drainage & Waterlogging near Chetganj Crossing",
      ward: "Ward #12 Chetganj",
      severity: "High",
      status: "Investigating",
      reportedBy: "Aarav Kumar (Volunteer)",
      impactScore: 88,
    },
    {
      id: "i-2",
      title: "Frequent Power Cuts during Silk Loom Working Hours",
      ward: "Ward #09 Luxa",
      severity: "Critical",
      status: "Action Initiated",
      reportedBy: "Kavita Mishra (Ward Captain)",
      impactScore: 95,
    },
    {
      id: "i-3",
      title: "Broken Streetlights on Lanka-Assi Road Stretch",
      ward: "Ward #22 Lanka",
      severity: "Medium",
      status: "Resolved",
      reportedBy: "Meera Gupta (Youth Wing)",
      impactScore: 45,
    },
  ];

  const filtered = displayIssues.filter(
    (i) => filterSeverity === "ALL" || i.severity === filterSeverity
  );

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 dark:bg-slate-950 pb-16">
      <div className="p-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Ground Grievance Intelligence
          </h2>
          <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
            {displayIssues.length} Reported Issues
          </span>
        </div>

        {/* Filter chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {["ALL", "Critical", "High", "Medium"].map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all shrink-0 ${
                filterSeverity === sev
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
              }`}
            >
              {sev === "ALL" ? "All Severities" : sev}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
        {filtered.map((issue) => {
          const isCritical = issue.severity === "Critical";
          const isResolved = issue.status === "Resolved";

          return (
            <div
              key={issue.id}
              className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <div
                    className={`p-2 rounded-xl shrink-0 ${
                      isCritical
                        ? "bg-rose-100 dark:bg-rose-950/60 text-rose-600"
                        : "bg-amber-100 dark:bg-amber-950/60 text-amber-600"
                    }`}
                  >
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {issue.title}
                    </h3>
                    <div className="flex items-center gap-1 mt-0.5 text-[11px] text-slate-500">
                      <MapPin className="w-3 h-3 text-rose-500" />
                      <span>{issue.ward}</span>
                    </div>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-full border shrink-0 ${
                    isCritical
                      ? "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950 dark:text-rose-300"
                      : "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-300"
                  }`}
                >
                  {issue.severity}
                </span>
              </div>

              <div className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-between text-[11px]">
                <span className="text-slate-600 dark:text-slate-300 truncate max-w-[180px]">
                  {issue.reportedBy}
                </span>
                <span
                  className={`font-semibold ${
                    isResolved ? "text-emerald-600" : "text-blue-600 dark:text-blue-400"
                  }`}
                >
                  {issue.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
