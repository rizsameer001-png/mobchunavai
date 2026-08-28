/**
 * AI 30-Day Campaign Strategy Planner
 * Integrates with /api/ai/campaign-planner
 */

import React, { useState } from "react";
import {
  Calendar,
  Sparkles,
  Copy,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Loader2,
} from "lucide-react";
import { useAITools } from "../../hooks/useAITools";
import { CampaignPlanResponse } from "../../types/ai";

export const CampaignPlannerScreen: React.FC = () => {
  const { generateCampaignPlan, isGeneratingCampaignPlan } = useAITools();

  const [constituency, setConstituency] = useState("Varanasi PC");
  const [candidateName, setCandidateName] = useState("Dr. Ananya Verma");
  const [targetVoteShare, setTargetVoteShare] = useState("58%");
  const [budgetTier, setBudgetTier] = useState<any>("Standard");
  const [keyCompetitor, setKeyCompetitor] = useState("Incumbent MP");
  const [result, setResult] = useState<CampaignPlanResponse["plan"] | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await generateCampaignPlan({
      constituency,
      candidateName,
      daysToElection: 30,
      targetVoteShare,
      budgetTier,
      keyCompetitor,
    });
    if (res.plan) {
      setResult(res.plan);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20 bg-slate-50 dark:bg-slate-950">
      <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              30-Day Campaign Strategy Planner
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Structured multi-phase ground strategy, padayatras, and booth mobilization.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleGenerate} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
              Constituency
            </label>
            <input
              type="text"
              required
              value={constituency}
              onChange={(e) => setConstituency(e.target.value)}
              className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
              Target Vote Share
            </label>
            <input
              type="text"
              value={targetVoteShare}
              onChange={(e) => setTargetVoteShare(e.target.value)}
              className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isGeneratingCampaignPlan}
          className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 text-white rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all disabled:opacity-50"
        >
          {isGeneratingCampaignPlan ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Building 30-Day Master Plan...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-white" />
              <span>Generate 30-Day Ground Strategy Plan</span>
            </>
          )}
        </button>
      </form>

      {/* Result */}
      {result && (
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md space-y-3 animate-in fade-in duration-200">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
            <h3 className="text-xs font-black text-slate-900 dark:text-white">
              {result.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 font-medium">
              Strategy: {result.overallStrategy}
            </p>
          </div>

          <div className="space-y-3">
            {result.phases?.map((phase, idx) => (
              <div
                key={idx}
                className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/60 dark:border-slate-800 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-400">
                    Phase {idx + 1}: {phase.phaseName}
                  </span>
                  <span className="text-[10px] font-semibold bg-amber-100 dark:bg-amber-950 px-2 py-0.5 rounded text-amber-800 dark:text-amber-300">
                    Days {phase.daysRange}
                  </span>
                </div>
                <p className="text-[11px] text-slate-700 dark:text-slate-300 font-medium">
                  Objective: {phase.objective}
                </p>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    Field Action Milestones:
                  </span>
                  {phase.milestones?.map((m, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
