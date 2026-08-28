/**
 * AI 10-Point Constituency Manifesto Builder
 * Integrates with /api/ai/manifesto-builder
 */

import React, { useState } from "react";
import {
  FileText,
  Sparkles,
  Copy,
  Check,
  Award,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useAITools } from "../../hooks/useAITools";
import { ManifestoResponse } from "../../types/ai";

export const ManifestoBuilderScreen: React.FC = () => {
  const { generateManifesto, isGeneratingManifesto } = useAITools();

  const [constituency, setConstituency] = useState("Varanasi Parliamentary Constituency");
  const [candidateName, setCandidateName] = useState("Dr. Ananya Verma");
  const [partyName, setPartyName] = useState("Progressive Alliance");
  const [focusAreas, setFocusAreas] = useState("Jobs, Water, Health, Smart Weaving, Roads, Education");
  const [targetDemographics, setTargetDemographics] = useState("Youth, Women, Weavers, Farmers");
  const [result, setResult] = useState<ManifestoResponse["manifesto"] | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await generateManifesto({
      constituency,
      candidateName,
      partyName,
      focusAreas: focusAreas.split(",").map((s) => s.trim()),
      targetDemographics: targetDemographics.split(",").map((s) => s.trim()),
    });
    if (res.manifesto) {
      setResult(res.manifesto);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    const text = `${result.title}\nSlogan: ${result.slogan}\n\nVision:\n${result.vision}\n\nKey Promises:\n${result.points.map((p) => `${p.pointNumber}. [${p.category}] ${p.promise}: ${p.impact}`).join("\n\n")}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20 bg-slate-50 dark:bg-slate-950">
      <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              10-Point Constituency Manifesto Builder
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Generates localized, data-backed pledges for your constituency.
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
              Candidate Name
            </label>
            <input
              type="text"
              required
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
            Focus Development Pillars
          </label>
          <input
            type="text"
            value={focusAreas}
            onChange={(e) => setFocusAreas(e.target.value)}
            className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-600"
            placeholder="Comma separated topics"
          />
        </div>

        <button
          type="submit"
          disabled={isGeneratingManifesto}
          className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all disabled:opacity-50"
        >
          {isGeneratingManifesto ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Drafting 10-Point Manifesto with AI...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Generate 10-Point Local Manifesto</span>
            </>
          )}
        </button>
      </form>

      {/* Result */}
      {result && (
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md space-y-3 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <div>
              <h3 className="text-xs font-black text-slate-900 dark:text-white">
                {result.title}
              </h3>
              <p className="text-[11px] text-emerald-600 font-bold">
                "{result.slogan}"
              </p>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-semibold"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 italic">
            {result.vision}
          </p>

          <div className="space-y-2 pt-2">
            {result.points?.map((item) => (
              <div
                key={item.pointNumber}
                className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/60 dark:border-slate-800 space-y-1"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                    {item.pointNumber}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 uppercase">
                    {item.category}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 pl-7">
                  {item.promise}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 pl-7">
                  Impact: {item.impact}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
