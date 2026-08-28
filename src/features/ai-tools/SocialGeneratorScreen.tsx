/**
 * AI Social Media & Viral Posts Generator
 * Integrates with /api/ai/social-media-generator
 */

import React, { useState } from "react";
import {
  Share2,
  Sparkles,
  Copy,
  Check,
  Twitter,
  Instagram,
  MessageCircle,
  Hash,
  Loader2,
} from "lucide-react";
import { useAITools } from "../../hooks/useAITools";
import { SocialMediaResponse } from "../../types/ai";

export const SocialGeneratorScreen: React.FC = () => {
  const { generateSocial, isGeneratingSocial } = useAITools();

  const [topic, setTopic] = useState("Launch of Clean Ganga Ghats & Smart Weavers Support Mission");
  const [platform, setPlatform] = useState<any>("All");
  const [tone, setTone] = useState<any>("Viral");
  const [targetAudience, setTargetAudience] = useState("Varanasi Youth, Artisans, Urban Citizens");
  const [result, setResult] = useState<SocialMediaResponse["posts"] | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await generateSocial({
      topic,
      platform,
      tone,
      targetAudience,
      includeHashtags: true,
    });
    if (res.posts) {
      setResult(res.posts);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20 bg-slate-50 dark:bg-slate-950">
      <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Social Media Campaign Generator
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Generates high-engagement posts formatted for WhatsApp, X (Twitter) & Instagram.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleGenerate} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
            Announcement or Campaign Theme
          </label>
          <input
            type="text"
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-indigo-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
              Target Channel
            </label>
            <select
              value={platform}
              onChange={(e: any) => setPlatform(e.target.value)}
              className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="All">All Platforms</option>
              <option value="WhatsApp">WhatsApp Broadcast</option>
              <option value="Twitter">X / Twitter Thread</option>
              <option value="Instagram">Instagram Caption</option>
            </select>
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
              <option value="Viral">Viral & Energetic</option>
              <option value="Formal">Official Statement</option>
              <option value="Urgent">Urgent Call to Action</option>
              <option value="Celebratory">Celebratory</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isGeneratingSocial}
          className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all disabled:opacity-50"
        >
          {isGeneratingSocial ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Generating Viral Social Copies with AI...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Generate Multi-Platform Social Posts</span>
            </>
          )}
        </button>
      </form>

      {/* Result cards */}
      {result && (
        <div className="space-y-3 animate-in fade-in duration-200">
          {/* WhatsApp Card */}
          {result.whatsapp && (
            <div className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-emerald-300 dark:border-emerald-800 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Broadcast Copy</span>
                </div>
                <button
                  onClick={() => handleCopy(result.whatsapp, "wa")}
                  className="p-1.5 text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-xs flex items-center gap-1"
                >
                  {copiedKey === "wa" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === "wa" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <p className="text-xs text-slate-800 dark:text-slate-200 whitespace-pre-line p-2.5 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-xl">
                {result.whatsapp}
              </p>
            </div>
          )}

          {/* Twitter Thread */}
          {result.twitter && (
            <div className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-sky-300 dark:border-sky-800 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-sky-600 dark:text-sky-400">
                  <Twitter className="w-4 h-4" />
                  <span>X / Twitter Thread</span>
                </div>
                <button
                  onClick={() => handleCopy(result.twitter, "tw")}
                  className="p-1.5 text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-xs flex items-center gap-1"
                >
                  {copiedKey === "tw" ? <Check className="w-3.5 h-3.5 text-sky-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === "tw" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <p className="text-xs text-slate-800 dark:text-slate-200 whitespace-pre-line p-2.5 bg-sky-50/50 dark:bg-sky-950/20 rounded-xl font-mono">
                {result.twitter}
              </p>
            </div>
          )}

          {/* Instagram */}
          {result.instagram && (
            <div className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-pink-300 dark:border-pink-800 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-pink-600 dark:text-pink-400">
                  <Instagram className="w-4 h-4" />
                  <span>Instagram Visual Caption</span>
                </div>
                <button
                  onClick={() => handleCopy(result.instagram, "ig")}
                  className="p-1.5 text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-xs flex items-center gap-1"
                >
                  {copiedKey === "ig" ? <Check className="w-3.5 h-3.5 text-pink-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === "ig" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <p className="text-xs text-slate-800 dark:text-slate-200 whitespace-pre-line p-2.5 bg-pink-50/50 dark:bg-pink-950/20 rounded-xl">
                {result.instagram}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
