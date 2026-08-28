/**
 * Loading Skeleton Placeholders
 */

import React from "react";

export const SkeletonCard: React.FC<{ count?: number }> = ({ count = 3 }) => {
  return (
    <div className="space-y-3 p-4 animate-pulse">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="p-4 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-md w-1/3" />
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-md w-16" />
          </div>
          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-md w-3/4" />
          <div className="flex gap-2 pt-1">
            <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20" />
            <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-24" />
          </div>
        </div>
      ))}
    </div>
  );
};
