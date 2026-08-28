/**
 * Android Device Shell with Status Bar & System Navigation Bar
 * Delivers authentic Android mobile OS ergonomics with hardware back button support
 */

import React, { useState, useEffect } from "react";
import { Wifi, BatteryMedium, Signal, ChevronLeft, Circle, Square } from "lucide-react";
import { useNavigationStore } from "../../store/navigationStore";

interface AndroidFrameProps {
  children: React.ReactNode;
}

export const AndroidFrame: React.FC<AndroidFrameProps> = ({ children }) => {
  const { goBack, setTab, toggleDrawer } = useNavigationStore();
  const [currentTime, setCurrentTime] = useState("09:41");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen w-full bg-slate-950 flex flex-col items-center justify-center p-0 sm:p-4 md:p-6 transition-colors font-sans antialiased select-none">
      {/* Mobile Shell Frame */}
      <div
        id="android-device-container"
        className="w-full max-w-md h-screen sm:h-[860px] max-h-[100vh] sm:max-h-[92vh] bg-white dark:bg-slate-900 sm:rounded-[36px] sm:ring-8 sm:ring-slate-800/80 shadow-2xl flex flex-col overflow-hidden relative border-0 sm:border border-slate-700/50"
      >
        {/* Android Top Status Bar */}
        <div
          id="android-status-bar"
          className="w-full bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-4 py-1.5 flex items-center justify-between text-xs font-semibold select-none border-b border-slate-100 dark:border-slate-800/50 z-40 shrink-0"
        >
          {/* Time & App Indicator */}
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[12px] tracking-tight">{currentTime}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
          </div>

          {/* Camera Notch for Android */}
          <div className="hidden sm:flex w-16 h-3.5 bg-slate-950 rounded-full mx-auto items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-900 ring-1 ring-slate-800 flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-blue-500/40" />
            </div>
          </div>

          {/* System Indicators: 5G, Wi-Fi, Battery */}
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <span className="text-[10px] font-bold tracking-wider text-emerald-600 dark:text-emerald-400">5G</span>
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <div className="flex items-center gap-0.5">
              <span className="text-[10px] font-medium">98%</span>
              <BatteryMedium className="w-4 h-4 text-emerald-500 fill-emerald-500" />
            </div>
          </div>
        </div>

        {/* App Viewport Container */}
        <div
          id="android-app-viewport"
          className="flex-1 flex flex-col w-full overflow-hidden relative bg-slate-50 dark:bg-slate-900/90"
        >
          {children}
        </div>

        {/* Android 3-Button Bottom Navigation Bar */}
        <div
          id="android-system-nav-bar"
          className="w-full bg-slate-900 text-slate-400 px-8 py-2 flex items-center justify-around z-40 border-t border-slate-800 shrink-0"
        >
          {/* Back Button */}
          <button
            id="android-nav-back-button"
            onClick={() => goBack()}
            className="p-2 text-slate-400 hover:text-white active:text-blue-400 transition-colors active:scale-90"
            aria-label="Android Back"
            title="System Back Button"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          </button>

          {/* Home Button */}
          <button
            id="android-nav-home-button"
            onClick={() => setTab("dashboard")}
            className="p-2 text-slate-400 hover:text-white active:text-blue-400 transition-colors active:scale-90"
            aria-label="Android Home"
            title="System Home Button"
          >
            <Circle className="w-4 h-4 stroke-[2.5]" />
          </button>

          {/* Recents / Drawer Button */}
          <button
            id="android-nav-recents-button"
            onClick={() => toggleDrawer()}
            className="p-2 text-slate-400 hover:text-white active:text-blue-400 transition-colors active:scale-90"
            aria-label="Android Recents / Modules"
            title="System Recents & Module Switcher"
          >
            <Square className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
};
