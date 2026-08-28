/**
 * AI Campaign Tools Hub Screen
 * Direct launchpad for all 6 campaign AI copilot generators
 */

import React from "react";
import {
  Sparkles,
  Mic,
  FileText,
  Share2,
  Calendar,
  ShieldAlert,
  HeartHandshake,
  ChevronRight,
  Zap,
} from "lucide-react";
import { useNavigationStore, AppScreen } from "../../store/navigationStore";

interface AIToolItem {
  id: string;
  screen: AppScreen;
  title: string;
  description: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  accent: string;
}

export const AIToolsHubScreen: React.FC = () => {
  const { navigate } = useNavigationStore();

  const tools: AIToolItem[] = [
    {
      id: "speech",
      screen: "ai-speech",
      title: "Speech & Rally Address Generator",
      description: "Generates custom speech scripts in Hindi/English with punchlines & local issues.",
      badge: "Speechwriter",
      icon: Mic,
      color: "bg-blue-500",
      accent: "text-blue-600 dark:text-blue-400",
    },
    {
      id: "manifesto",
      screen: "ai-manifesto",
      title: "10-Point Constituency Manifesto",
      description: "Drafts structured local pledges on water, roads, jobs & weaver welfare.",
      badge: "Policy",
      icon: FileText,
      color: "bg-emerald-500",
      accent: "text-emerald-600 dark:text-emerald-400",
    },
    {
      id: "social",
      screen: "ai-social",
      title: "Social Media Campaign Generator",
      description: "Creates viral WhatsApp messages, Twitter/X threads & Instagram captions with hashtags.",
      badge: "Digital Cadre",
      icon: Share2,
      color: "bg-indigo-500",
      accent: "text-indigo-600 dark:text-indigo-400",
    },
    {
      id: "planner",
      screen: "ai-planner",
      title: "30-Day Campaign Strategy Planner",
      description: "Generates day-by-day voter outreach timeline, padayatras & booth war-room schedule.",
      badge: "Strategy",
      icon: Calendar,
      color: "bg-amber-500",
      accent: "text-amber-600 dark:text-amber-400",
    },
    {
      id: "opposition",
      screen: "ai-opposition",
      title: "Opposition Tracker & Instant Rebuttal",
      description: "Analyzes rival claims and formulates factual point-by-point counter arguments.",
      badge: "War Room",
      icon: ShieldAlert,
      color: "bg-rose-500",
      accent: "text-rose-600 dark:text-rose-400",
    },
    {
      id: "sentiment",
      screen: "ai-sentiment",
      title: "Voter Sentiment & Talking Points",
      description: "Evaluates citizen feedback and arms field volunteers with persuasion scripts.",
      badge: "Canvassing",
      icon: HeartHandshake,
      color: "bg-purple-500",
      accent: "text-purple-600 dark:text-purple-400",
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20 bg-slate-50 dark:bg-slate-950">
      {/* Hero Banner */}
      <div className="p-4 rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 text-white text-[11px] font-bold backdrop-blur-xs mb-2">
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span>AI Campaign Copilot</span>
          </div>
          <h1 className="text-lg font-black tracking-tight text-white">
            AI Election Strategy Suite
          </h1>
          <p className="text-xs text-blue-100/90 mt-1 leading-relaxed">
            Generate field-ready speeches, social broadcasts, manifestos, and real-time opposition counter-narratives.
          </p>
        </div>
      </div>

      {/* Tools List */}
      <div className="space-y-3">
        {tools.map((t) => {
          const Icon = t.icon;
          return (
            <div
              key={t.id}
              id={`ai-tool-card-${t.id}`}
              onClick={() => navigate(t.screen)}
              className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 cursor-pointer shadow-xs transition-all active:scale-98 flex items-center justify-between gap-3 group"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div
                  className={`p-3 rounded-2xl ${t.color} text-white shadow-md group-hover:scale-105 transition-transform shrink-0`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                      {t.title}
                    </h3>
                    <span className="px-1.5 py-0.2 text-[9px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded shrink-0">
                      {t.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-snug">
                    {t.description}
                  </p>
                </div>
              </div>

              <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
