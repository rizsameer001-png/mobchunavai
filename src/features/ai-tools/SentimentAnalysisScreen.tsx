/**
 * AI Voter Sentiment & Field Talking Points Screen
 * Integrates with /api/ai/voter-sentiment
 */

import React, { useState } from "react";
import {
  HeartHandshake,
  Sparkles,
  Copy,
  Check,
  CheckCircle2,
  ThumbsUp,
  HelpCircle,
  ThumbsDown,
  Loader2,
} from "lucide-react";
import { useAITools } from "../../hooks/useAITools";
import { VoterSentimentResponse } from "../../types/ai";

export const SentimentAnalysisScreen: React.FC = () => {
  const { analyzeSentiment, isAnalyzingSentiment } = useAITools();

  const [feedbackText, setFeedbackText] = useState(
    "Voters in Chetganj express satisfaction with recent highway connectivity but are anxious about high power tariffs and lack of subsidized thread for handlooms."
  );
  const [voterName, setVoterName] = useState("Voters of Ward 12");
  const [ward, setWard] = useState("Ward #12 Chetganj");
  const [result, setResult] = useState<VoterSentimentResponse["analysis"] | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await analyzeSentiment({
      feedbackText,
      voterName,
      ward,
      booth: "1",
    });
    if (res.analysis) {
      setResult(res.analysis);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20 bg-slate-50 dark:bg-slate-950">
      <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Voter Sentiment & Persuasion Copilot
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Evaluates raw feedback and generates actionable canvasser persuasion scripts.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleAnalyze} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
            Raw Voter Feedback / Door-to-Door Notes
          </label>
          <textarea
            rows={3}
            required
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-purple-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
              Voter / Group Name
            </label>
            <input
              type="text"
              value={voterName}
              onChange={(e) => setVoterName(e.target.value)}
              className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
              Ward / Locality
            </label>
            <input
              type="text"
              value={ward}
              onChange={(e) => setWard(e.target.value)}
              className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isAnalyzingSentiment}
          className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all disabled:opacity-50"
        >
          {isAnalyzingSentiment ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Analyzing Sentiment Scores...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Run AI Sentiment Evaluation</span>
            </>
          )}
        </button>
      </form>

      {/* Result */}
      {result && (
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-purple-300 dark:border-purple-800 shadow-md space-y-3 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white">
              Sentiment Classification
            </h3>
            <span
              className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                result.sentiment === "Supportive"
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
              }`}
            >
              {result.sentiment} ({result.sentimentScore > 0 ? `+${result.sentimentScore}` : result.sentimentScore})
            </span>
          </div>

          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
              Field Strategy & Recommendation:
            </span>
            <p className="text-xs text-slate-800 dark:text-slate-200 font-medium">
              {result.recommendedAction}
            </p>
          </div>

          <div className="space-y-1.5 pt-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">
              Persuasion Talking Points for Canvassers:
            </span>
            {result.talkingPointsForVolunteer?.map((pt, i) => (
              <div key={i} className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-purple-500 shrink-0 mt-0.5" />
                <span>{pt}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
