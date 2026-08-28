/**
 * AI Speech & Rally Address Generator
 * Integrates with /api/ai/speech-generator
 */

import React, { useState } from "react";
import {
  Mic,
  Sparkles,
  Copy,
  Check,
  Share2,
  Clock,
  MessageSquare,
  Globe,
  Loader2,
} from "lucide-react";
import { useAITools } from "../../hooks/useAITools";
import { SpeechResponse } from "../../types/ai";

export const SpeechGeneratorScreen: React.FC = () => {
  const { generateSpeech, isGeneratingSpeech } = useAITools();

  const [topic, setTopic] = useState("Varanasi Heritage & Youth Employment Corridor");
  const [targetAudience, setTargetAudience] = useState("Youth, Weavers & Small Traders");
  const [tone, setTone] = useState<any>("Inspiring");
  const [durationMinutes, setDurationMinutes] = useState(5);
  const [language, setLanguage] = useState("Hindi");
  const [localIssues, setLocalIssues] = useState("Smart loom subsidies, clean drinking water, tourism job boost");
  const [result, setResult] = useState<SpeechResponse["speech"] | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await generateSpeech({
      topic,
      targetAudience,
      tone,
      durationMinutes,
      language,
      localIssues: localIssues.split(",").map((s) => s.trim()),
    });
    if (res.speech) {
      setResult(res.speech);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    const text = `${result.title}\n\n[Opening]\n${result.opening}\n\n[Key Points]\n${result.keyPoints.join("\n")}\n\n[Local Issues]\n${result.localIssuesAddressed.join("\n")}\n\n[Conclusion & Call to Action]\n${result.closing}\n\n[Slogans]\n${result.slogans.join("\n")}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20 bg-slate-50 dark:bg-slate-950">
      {/* Header Info */}
      <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              AI Speech & Rally Generator
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Calibrated for Indian electoral rallies, nukkad sabhas & townhalls.
            </p>
          </div>
        </div>
      </div>

      {/* Form Input */}
      <form onSubmit={handleGenerate} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
            Speech Topic / Occasion
          </label>
          <input
            type="text"
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
              Target Audience
            </label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
              Tone
            </label>
            <select
              value={tone}
              onChange={(e: any) => setTone(e.target.value)}
              className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="Inspiring">Inspiring</option>
              <option value="Aggressive">Aggressive</option>
              <option value="Developmental">Developmental</option>
              <option value="Emotional">Emotional</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
              Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="Hindi">Hindi (हिंदी)</option>
              <option value="English">English</option>
              <option value="Bhojpuri">Bhojpuri (भोजपुरी)</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
              Duration (Minutes)
            </label>
            <input
              type="number"
              min={2}
              max={20}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
            Local Constituency Issues to Weave In
          </label>
          <input
            type="text"
            value={localIssues}
            onChange={(e) => setLocalIssues(e.target.value)}
            className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-600"
            placeholder="Comma separated local issues"
          />
        </div>

        <button
          type="submit"
          disabled={isGeneratingSpeech}
          className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all disabled:opacity-50"
        >
          {isGeneratingSpeech ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Synthesizing Rally Speech with AI...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Generate Rally Speech Script</span>
            </>
          )}
        </button>
      </form>

      {/* Result Card */}
      {result && (
        <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md space-y-3.5 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <div>
              <h3 className="text-xs font-black text-slate-900 dark:text-white">
                {result.title}
              </h3>
              <p className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">
                Est. Duration: {result.estimatedDurationMinutes} mins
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

          <div className="space-y-2 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Opening:</span>
              <p className="p-2.5 bg-blue-50/60 dark:bg-blue-950/30 rounded-xl mt-1 italic font-medium">
                "{result.opening}"
              </p>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Key Arguments:</span>
              <ul className="space-y-1 mt-1">
                {result.keyPoints?.map((pt, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Call to Action / Closing:</span>
              <p className="p-2.5 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-xl mt-1 italic font-medium">
                "{result.closing}"
              </p>
            </div>

            {result.slogans?.length > 0 && (
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Rally Slogans:</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {result.slogans.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-200 rounded-md text-[10px] font-bold">
                      📢 {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
