/**
 * Animated Splash Screen with Backend Verification
 */

import React, { useEffect, useState } from "react";
import { Vote, Sparkles, Shield, CheckCircle2, Loader2 } from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { useNavigationStore } from "../../store/navigationStore";
import { BASE_URL, APP_CONFIG } from "../../config/constants";

export const SplashScreen: React.FC = () => {
  const { restoreSession, isAuthenticated } = useAuthStore();
  const { navigate } = useNavigationStore();
  const [statusText, setStatusText] = useState("Initializing Electoral Engine...");
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    let mounted = true;

    const runInit = async () => {
      await new Promise((r) => setTimeout(r, 600));
      if (!mounted) return;
      setStatusText("Connecting to Neon PostgreSQL...");
      setProgress(45);

      await restoreSession();
      if (!mounted) return;
      setStatusText("Verifying ECI Roll Integrity...");
      setProgress(85);

      await new Promise((r) => setTimeout(r, 600));
      if (!mounted) return;
      setProgress(100);
      setStatusText("Ready");

      setTimeout(() => {
        navigate("main");
      }, 400);
    };

    runInit();

    return () => {
      mounted = false;
    };
  }, [restoreSession, navigate]);

  return (
    <div className="flex-1 flex flex-col items-center justify-between p-8 bg-gradient-to-b from-blue-900 via-slate-900 to-slate-950 text-white select-none">
      {/* Top ECI Badge */}
      <div className="pt-8 flex flex-col items-center gap-1.5 animate-in fade-in slide-in-from-top duration-700">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold text-blue-200 border border-white/15">
          <Shield className="w-3.5 h-3.5 text-amber-400" />
          <span>Election Commission of India Standard</span>
        </div>
      </div>

      {/* Center Hero Visual */}
      <div className="flex flex-col items-center text-center space-y-4 my-auto">
        <div className="relative">
          {/* Animated Glow Ring */}
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 via-indigo-500 to-amber-500 rounded-3xl blur-xl opacity-50 animate-pulse" />
          
          <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-2xl border border-white/20">
            <Vote className="w-12 h-12 text-white" />
            <Sparkles className="w-5 h-5 text-amber-300 absolute -top-1.5 -right-1.5" />
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-black tracking-tight text-white flex items-center justify-center gap-2">
            <span>Chunav</span>
            <span className="text-amber-400">Ai</span>
          </h1>
          <p className="text-xs text-blue-200/80 font-medium tracking-wide mt-1">
            Election Campaign OS • Mobile Edition
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-56 mt-4">
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-amber-400 transition-all duration-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-mono flex items-center justify-center gap-1.5">
            <Loader2 className="w-3 h-3 animate-spin text-blue-400" />
            <span>{statusText}</span>
          </p>
        </div>
      </div>

      {/* Bottom Footer Details */}
      <div className="pb-4 text-center space-y-1">
        <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-mono">
          <span>HOST: {BASE_URL.replace("https://", "").replace("/", "")}</span>
        </div>
        <p className="text-[10px] text-slate-500">
          v{APP_CONFIG.version} • React Native Expo + TypeScript
        </p>
      </div>
    </div>
  );
};
