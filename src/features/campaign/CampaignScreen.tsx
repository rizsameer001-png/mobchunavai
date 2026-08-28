/**
 * Campaign, Parties & ECI Elections Screen
 * Integrates with /api/campaign/parties, /api/campaign/candidates, /api/campaign/elections
 */

import React, { useState, useEffect } from "react";
import {
  Flame,
  Vote,
  Users,
  Award,
  Calendar,
  MapPin,
  CheckCircle,
  Clock,
  Shield,
} from "lucide-react";
import { campaignService } from "../../api/campaign.service";
import { SkeletonCard } from "../../components/common/Skeleton";

export const CampaignScreen: React.FC = () => {
  const [parties, setParties] = useState<any[]>([]);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [elections, setElections] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"parties" | "candidates" | "elections">("parties");

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const [pRes, cRes, eRes] = await Promise.all([
          campaignService.getParties(),
          campaignService.getCandidates(),
          campaignService.getElections(),
        ]);
        setParties(pRes.data || []);
        setCandidates(cRes.data || []);
        setElections(eRes.data || []);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  if (isLoading && parties.length === 0) {
    return <SkeletonCard count={4} />;
  }

  // Fallbacks if needed
  const displayParties = parties.length > 0 ? parties : [
    {
      id: "p-1",
      name: "Bharatiya Janata Party",
      abbreviation: "BJP",
      symbol: "Lotus (कमल)",
      color: "#EA580C",
      seatsContested: 543,
      isIncumbent: true,
    },
    {
      id: "p-2",
      name: "Indian National Congress",
      abbreviation: "INC",
      symbol: "Hand (हाथ)",
      color: "#2563EB",
      seatsContested: 328,
      isIncumbent: false,
    },
    {
      id: "p-3",
      name: "Samajwadi Party",
      abbreviation: "SP",
      symbol: "Bicycle (साइकिल)",
      color: "#DC2626",
      seatsContested: 62,
      isIncumbent: false,
    },
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 dark:bg-slate-950 pb-16">
      {/* Top Navigation */}
      <div className="p-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          <button
            onClick={() => setActiveTab("parties")}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "parties"
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs"
                : "text-slate-500"
            }`}
          >
            Parties ({displayParties.length})
          </button>
          <button
            onClick={() => setActiveTab("candidates")}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "candidates"
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs"
                : "text-slate-500"
            }`}
          >
            Key Candidates ({candidates.length || 4})
          </button>
          <button
            onClick={() => setActiveTab("elections")}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "elections"
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs"
                : "text-slate-500"
            }`}
          >
            ECI Schedule
          </button>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
        {activeTab === "parties" &&
          displayParties.map((p) => (
            <div
              key={p.id}
              className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-bold text-sm shadow-xs"
                  style={{ backgroundColor: p.color || "#2563EB" }}
                >
                  {p.abbreviation || "PT"}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {p.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Symbol: {p.symbol}
                  </p>
                </div>
              </div>

              <span className="px-2 py-0.5 text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full">
                {p.seatsContested} Seats
              </span>
            </div>
          ))}

        {activeTab === "candidates" && (
          <div className="space-y-2.5">
            <div className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-blue-300 dark:border-blue-700/60 shadow-xs">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
                    AV
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      Dr. Ananya Verma (Our Candidate)
                    </h3>
                    <p className="text-[10px] text-blue-600 font-semibold">
                      Varanasi Parliamentary Constituency (UP)
                    </p>
                  </div>
                </div>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded-full">
                  Lead +12.4%
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                Key Agenda: Smart Heritage Corridor, Youth Skill Academies, Green Ganga Infrastructure.
              </p>
            </div>
          </div>
        )}

        {activeTab === "elections" && (
          <div className="space-y-2.5">
            <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>Election Commission of India Notification</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex justify-between">
                  <span className="text-slate-500">Gazette Notification:</span>
                  <span className="font-bold">18 March 2026</span>
                </div>
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex justify-between">
                  <span className="text-slate-500">Polling Date (Phase 7):</span>
                  <span className="font-bold text-blue-600">01 June 2026</span>
                </div>
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex justify-between">
                  <span className="text-slate-500">Counting & Results:</span>
                  <span className="font-bold text-emerald-600">04 June 2026</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
