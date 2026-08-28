/**
 * Voter Profile Detail Modal with 1-Click AI Sentiment Analysis
 */

import React, { useState } from "react";
import {
  X,
  User,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Tag,
  ThumbsUp,
  HelpCircle,
  ThumbsDown,
  Loader2,
  Share2,
} from "lucide-react";
import { Voter } from "../../types/electoral";
import { VoterSentimentResponse } from "../../types/ai";
import { aiService } from "../../api/ai.service";

interface VoterDetailModalProps {
  voter: Voter;
  onClose: () => void;
  onUpdateVoter: (args: { id: string | number; updates: Partial<Voter> }) => Promise<any>;
}

export const VoterDetailModal: React.FC<VoterDetailModalProps> = ({
  voter,
  onClose,
  onUpdateVoter,
}) => {
  const [currentVoter, setCurrentVoter] = useState<Voter>(voter);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [sentimentResult, setSentimentResult] = useState<VoterSentimentResponse["analysis"] | null>(null);

  const handleSupportChange = async (newSupport: string) => {
    setIsUpdating(true);
    try {
      await onUpdateVoter({
        id: currentVoter.id,
        updates: { support_likelihood: newSupport, status_tag: newSupport },
      });
      setCurrentVoter((prev) => ({
        ...prev,
        support_likelihood: newSupport,
        status_tag: newSupport,
      }));
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRunAISentiment = async () => {
    setIsAnalyzing(true);
    try {
      const feedback = currentVoter.key_demands
        ? `${currentVoter.key_demands}. Likelihood: ${currentVoter.support_likelihood}`
        : `Voter from ${currentVoter.ward} interested in ${currentVoter.key_interests?.join(", ") || "development"}`;

      const res = await aiService.analyzeVoterSentiment({
        feedbackText: feedback,
        voterName: currentVoter.name,
        ward: currentVoter.ward,
        booth: String(currentVoter.booth_number),
      });

      if (res.analysis) {
        setSentimentResult(res.analysis);
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div
        id="voter-detail-modal-dialog"
        className="relative z-10 w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[88vh] animate-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-blue-700 to-indigo-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-white font-bold text-base">
              {currentVoter.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">{currentVoter.name}</h2>
              <p className="text-xs text-blue-100">
                {currentVoter.age} yrs • {currentVoter.gender} • {currentVoter.caste_community_tag || "General"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white rounded-full hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 space-y-3.5 overflow-y-auto flex-1">
          {/* EPIC & Location Bar */}
          <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/60 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-blue-500" />
                <span>EPIC Card No:</span>
              </span>
              <span className="font-bold text-slate-800 dark:text-slate-200 font-mono">
                {currentVoter.epic_no || currentVoter.epic_No || currentVoter.epic_card_no || "VN1000500"}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                <span>Polling Station:</span>
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[180px]">
                {currentVoter.ward} • Booth #{currentVoter.booth_number}
              </span>
            </div>

            {currentVoter.phone && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Phone:</span>
                </span>
                <a
                  href={`tel:${currentVoter.phone}`}
                  className="font-bold text-blue-600 dark:text-blue-400 font-mono hover:underline"
                >
                  {currentVoter.phone}
                </a>
              </div>
            )}
          </div>

          {/* Support Stance Selector */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
              Support Likelihood Assessment
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => handleSupportChange("Strong Supporter")}
                disabled={isUpdating}
                className={`py-2 px-1 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                  currentVoter.support_likelihood?.includes("Support")
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-emerald-50"
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>Supporter</span>
              </button>

              <button
                type="button"
                onClick={() => handleSupportChange("Undecided")}
                disabled={isUpdating}
                className={`py-2 px-1 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                  currentVoter.support_likelihood?.includes("Undecided") || !currentVoter.support_likelihood
                    ? "bg-amber-500 text-white shadow-xs"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-amber-50"
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Undecided</span>
              </button>

              <button
                type="button"
                onClick={() => handleSupportChange("Strong Opposition")}
                disabled={isUpdating}
                className={`py-2 px-1 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                  currentVoter.support_likelihood?.includes("Oppo")
                    ? "bg-rose-600 text-white shadow-xs"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-rose-50"
                }`}
              >
                <ThumbsDown className="w-3.5 h-3.5" />
                <span>Opposition</span>
              </button>
            </div>
          </div>

          {/* Key Demands & Interests */}
          {currentVoter.key_demands && (
            <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-2xl border border-amber-200/60 dark:border-amber-900/50">
              <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wider block mb-1">
                Recorded Ground Demands
              </span>
              <p className="text-xs text-amber-900 dark:text-amber-200 font-medium">
                {currentVoter.key_demands}
              </p>
            </div>
          )}

          {/* AI Intelligence Action */}
          <div className="pt-1">
            {!sentimentResult ? (
              <button
                id="run-ai-sentiment-btn"
                onClick={handleRunAISentiment}
                disabled={isAnalyzing}
                className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing Voter Sentiment with AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Run 1-Click AI Sentiment & Talking Points</span>
                  </>
                )}
              </button>
            ) : (
              <div className="p-3.5 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950/40 dark:to-blue-950/40 rounded-2xl border border-indigo-200 dark:border-indigo-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span className="text-xs font-bold text-indigo-900 dark:text-indigo-200">
                      AI Sentiment Analysis
                    </span>
                  </div>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                      sentimentResult.sentiment === "Supportive"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {sentimentResult.sentiment} ({sentimentResult.sentimentScore > 0 ? `+${sentimentResult.sentimentScore}` : sentimentResult.sentimentScore})
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                    Volunteer Action Guideline:
                  </span>
                  <p className="text-xs text-slate-800 dark:text-slate-200 font-medium">
                    {sentimentResult.recommendedAction}
                  </p>
                </div>

                {sentimentResult.talkingPointsForVolunteer?.length > 0 && (
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                      Door-to-Door Talking Points:
                    </span>
                    <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {sentimentResult.talkingPointsForVolunteer.map((pt, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-semibold active:scale-95"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
