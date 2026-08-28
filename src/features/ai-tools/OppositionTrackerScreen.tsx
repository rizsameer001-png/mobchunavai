/**
 * AI Opposition Tracker & Instant Rebuttal Generator
 * Integrates with /api/ai/opposition-tracker
 */

import React, { useState } from "react";
import {
  ShieldAlert,
  Sparkles,
  Copy,
  Check,
  CheckCircle2,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { useAITools } from "../../hooks/useAITools";
import { OppositionResponse } from "../../types/ai";

export const OppositionTrackerScreen: React.FC = () => {
  const { trackOpposition, isTrackingOpposition } = useAITools();

  const [rivalParty, setRivalParty] = useState("Rival Party Candidate");
  const [statementOrClaim, setStatementOrClaim] = useState(
    "Opponent claimed that our party will stop solar power subsidies for Varanasi silk weavers."
  );
  const [topic, setTopic] = useState("Weavers Subsidy & Electricity Policy");
  const [result, setResult] = useState<OppositionResponse["rebuttal"] | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await trackOpposition({
      rivalParty,
      statementOrClaim,
      topic,
      constituency: "Varanasi PC",
    });
    if (res.rebuttal) {
      setResult(res.rebuttal);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    const text = `FACT CHECK & REBUTTAL: ${result.summary}\n\n[Core Facts]\n${result.factualCounterPoints.join("\n")}\n\n[Official Press Response]\n${result.recommendedStatement}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20 bg-slate-50 dark:bg-slate-950">
      <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-600">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Opposition Tracker & Rapid Rebuttal
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Formulates fact-checked point-by-point counter narratives and media quotes.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleGenerate} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
            Opponent Party / Candidate Name
          </label>
          <input
            type="text"
            required
            value={rivalParty}
            onChange={(e) => setRivalParty(e.target.value)}
            className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
            Allegation or False Narrative to Rebut
          </label>
          <textarea
            rows={3}
            required
            value={statementOrClaim}
            onChange={(e) => setStatementOrClaim(e.target.value)}
            className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-rose-600"
          />
        </div>

        <button
          type="submit"
          disabled={isTrackingOpposition}
          className="w-full py-3 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all disabled:opacity-50"
        >
          {isTrackingOpposition ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Analyzing Claim & Fact-Checking...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Generate Rapid Fact-Check & Rebuttal</span>
            </>
          )}
        </button>
      </form>

      {/* Result */}
      {result && (
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-rose-300 dark:border-rose-800 shadow-md space-y-3.5 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <h3 className="text-xs font-black text-rose-700 dark:text-rose-400">
              Counter-Narrative & Fact Check
            </h3>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-semibold"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
            {result.summary}
          </p>

          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">
              Factual Counter-Points:
            </span>
            {result.factualCounterPoints?.map((pt, i) => (
              <div key={i} className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>{pt}</span>
              </div>
            ))}
          </div>

          <div className="p-3 bg-rose-50 dark:bg-rose-950/30 rounded-xl border border-rose-200 dark:border-rose-900/50">
            <span className="text-[10px] font-bold text-rose-700 uppercase block mb-1">
              Official Media Quote / Soundbite:
            </span>
            <p className="text-xs text-rose-900 dark:text-rose-200 font-medium italic">
              "{result.recommendedStatement}"
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
