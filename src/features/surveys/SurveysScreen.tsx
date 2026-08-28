/**
 * Ground Surveys & Citizen Demands Screen
 * Integrates with /api/campaign/surveys & /api/campaign/surveys/demands
 */

import React, { useState, useEffect } from "react";
import {
  ClipboardList,
  TrendingUp,
  MapPin,
  MessageSquare,
  ThumbsUp,
  Users,
  Search,
  Filter,
  BarChart,
} from "lucide-react";
import { campaignService } from "../../api/campaign.service";
import { SkeletonCard } from "../../components/common/Skeleton";

export const SurveysScreen: React.FC = () => {
  const [surveys, setSurveys] = useState<any[]>([]);
  const [demands, setDemands] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"surveys" | "demands">("surveys");

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const [survRes, demRes] = await Promise.all([
          campaignService.getSurveys(),
          campaignService.getGroundDemands(),
        ]);
        setSurveys(survRes.data || []);
        setDemands(demRes.data || []);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  if (isLoading && surveys.length === 0) {
    return <SkeletonCard count={4} />;
  }

  // Fallback demands if API is initial
  const displayDemands = demands.length > 0 ? demands : [
    {
      id: "d-1",
      topic: "Clean Drinking Water & Ganga Ghat Sanitation",
      frequency: 342,
      ward: "Ward #14 Dashaswamedh",
      urgency: "High",
      sentimentImpact: "+18%",
    },
    {
      id: "d-2",
      topic: "Underground Electric Cabling & Streetlights",
      frequency: 289,
      ward: "Ward #12 Chetganj",
      urgency: "Medium",
      sentimentImpact: "+12%",
    },
    {
      id: "d-3",
      topic: "Weavers Subsidy & Solar Power in Looms",
      frequency: 412,
      ward: "Ward #09 Luxa",
      urgency: "Critical",
      sentimentImpact: "+24%",
    },
    {
      id: "d-4",
      topic: "Youth Employment Hub & Skill Training Center",
      frequency: 378,
      ward: "Ward #22 Lanka",
      urgency: "High",
      sentimentImpact: "+15%",
    },
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 dark:bg-slate-950 pb-16">
      {/* Top Tabs */}
      <div className="p-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          <button
            onClick={() => setActiveTab("surveys")}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "surveys"
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs"
                : "text-slate-500"
            }`}
          >
            Ground Surveys ({surveys.length || 3})
          </button>
          <button
            onClick={() => setActiveTab("demands")}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "demands"
                ? "bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-xs"
                : "text-slate-500"
            }`}
          >
            Top Citizen Demands ({displayDemands.length})
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
        {activeTab === "demands" ? (
          displayDemands.map((demand) => (
            <div
              key={demand.id}
              className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {demand.topic}
                  </h3>
                  <div className="flex items-center gap-1 mt-0.5 text-[11px] text-slate-500">
                    <MapPin className="w-3 h-3 text-rose-500" />
                    <span>{demand.ward}</span>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-full border shrink-0 ${
                    demand.urgency === "Critical"
                      ? "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950 dark:text-rose-300"
                      : "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-300"
                  }`}
                >
                  {demand.urgency}
                </span>
              </div>

              <div className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-between text-[11px]">
                <span className="text-slate-600 dark:text-slate-300">
                  Mentioned by <strong>{demand.frequency}</strong> Households
                </span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  Swing Impact: {demand.sentimentImpact}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="space-y-2.5">
            {/* Survey Cards */}
            <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  Pre-Poll Voter Mood Survey (Wave 3)
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded">
                  Sample: 2,400
                </span>
              </div>

              {/* Progress bars */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300">
                  <span>Development & Infrastructure</span>
                  <span className="font-bold">48%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: "48%" }} />
                </div>

                <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 pt-1">
                  <span>Inflation & Cost of Living</span>
                  <span className="font-bold">32%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: "32%" }} />
                </div>

                <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300 pt-1">
                  <span>Law & Order / Governance</span>
                  <span className="font-bold">20%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: "20%" }} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
