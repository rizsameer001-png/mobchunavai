/**
 * Voters Management Screen
 * Server-Side Paginated PostgreSQL Database Access with Debounced Search & Quick Filters
 */

import React, { useState } from "react";
import {
  Search,
  Filter,
  Users,
  UserCheck,
  Phone,
  MapPin,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  SlidersHorizontal,
  X,
  CreditCard,
} from "lucide-react";
import { useVoters } from "../../hooks/useVoters";
import { Voter } from "../../types/electoral";
import { SkeletonCard } from "../../components/common/Skeleton";
import { EmptyState } from "../../components/common/EmptyState";
import { ErrorState } from "../../components/common/ErrorState";
import { VoterDetailModal } from "./VoterDetailModal";

export const VotersScreen: React.FC = () => {
  const {
    voters,
    pagination,
    stats,
    isLoading,
    isFetching,
    error,
    params,
    setPage,
    setSearch,
    setFilter,
    resetFilters,
    refetch,
    updateVoter,
  } = useVoters({ limit: 15 });

  const [selectedVoter, setSelectedVoter] = useState<Voter | null>(null);
  const [showFilterSheet, setShowFilterSheet] = useState(false);

  const supportFilterOptions = [
    { key: "ALL", label: "All Voters" },
    { key: "Strong Supporter", label: "Supporters" },
    { key: "Undecided", label: "Undecided" },
    { key: "Strong Opposition", label: "Opposition" },
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 dark:bg-slate-950 pb-16">
      {/* Search & Top Action Bar */}
      <div className="p-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
        <div className="flex items-center gap-2">
          {/* Debounced Search Bar */}
          <div className="relative flex-1 flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3" />
            <input
              id="voter-search-input"
              type="text"
              value={params.search || ""}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Voter name, EPIC card or mobile..."
              className="w-full pl-9 pr-8 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
            />
            {params.search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-2.5 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Modal Trigger */}
          <button
            id="voter-filter-btn"
            onClick={() => setShowFilterSheet(!showFilterSheet)}
            className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
              params.ward !== "ALL" || params.support_likelihood !== "ALL" || params.gender !== "ALL"
                ? "bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border-blue-300 dark:border-blue-700"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent hover:border-slate-300"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          {/* Refresh button */}
          <button
            id="voters-refresh-btn"
            onClick={() => refetch()}
            disabled={isFetching}
            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-slate-600 dark:text-slate-300 transition-colors"
            title="Refresh from Neon PostgreSQL"
          >
            <RefreshCw className={`w-4 h-4 ${isFetching ? "animate-spin text-blue-600" : ""}`} />
          </button>
        </div>

        {/* Quick Filter Horizontal Scroll Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
          {supportFilterOptions.map((opt) => {
            const isSelected = (params.support_likelihood || "ALL") === opt.key;
            return (
              <button
                key={opt.key}
                onClick={() => setFilter("support_likelihood", opt.key)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold tracking-tight transition-all shrink-0 ${
                  isSelected
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Live Total Records Bar */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium px-1">
          <span>
            Showing {voters.length} of {pagination?.totalRecords || 1065} Voters (Server Paginated)
          </span>
          {isFetching && <span className="text-blue-600 dark:text-blue-400 animate-pulse">Syncing...</span>}
        </div>
      </div>

      {/* Filter Bottom Sheet / Sub-panel */}
      {showFilterSheet && (
        <div className="p-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 space-y-3 animate-in slide-in-from-top-2 duration-150">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Advanced Filters
            </span>
            <button
              onClick={resetFilters}
              className="text-[11px] text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              Reset All
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                Gender
              </label>
              <select
                value={params.gender || "ALL"}
                onChange={(e) => setFilter("gender", e.target.value)}
                className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200 border-0 focus:ring-2 focus:ring-blue-600"
              >
                <option value="ALL">All Genders</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                Ward
              </label>
              <select
                value={params.ward || "ALL"}
                onChange={(e) => setFilter("ward", e.target.value)}
                className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200 border-0 focus:ring-2 focus:ring-blue-600"
              >
                <option value="ALL">All Wards</option>
                <option value="Ward #09 Luxa">Ward #09 Luxa</option>
                <option value="Ward #12 Chetganj">Ward #12 Chetganj</option>
                <option value="Ward #14 Dashaswamedh">Ward #14 Dashaswamedh</option>
                <option value="Ward #15 Nadesar">Ward #15 Nadesar</option>
                <option value="Ward #22 Lanka">Ward #22 Lanka</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Voters List / Results Container */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {isLoading && voters.length === 0 ? (
          <SkeletonCard count={5} />
        ) : error ? (
          <ErrorState message={error.message} onRetry={refetch} />
        ) : voters.length === 0 ? (
          <EmptyState
            title="No Voters Found"
            description="Try changing your search query or reset the applied filters."
            actionLabel="Reset Search & Filters"
            onAction={resetFilters}
          />
        ) : (
          voters.map((voter) => {
            const isSupporter =
              voter.support_likelihood?.toLowerCase().includes("support") ||
              voter.status_tag?.toLowerCase().includes("supporter");
            const isOpposition =
              voter.support_likelihood?.toLowerCase().includes("oppo") ||
              voter.status_tag?.toLowerCase().includes("opposition");

            return (
              <div
                key={voter.id}
                id={`voter-card-${voter.id}`}
                onClick={() => setSelectedVoter(voter)}
                className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 cursor-pointer shadow-xs transition-all active:scale-98 flex flex-col gap-2"
              >
                {/* Top row: Name, Demographics, Support Pill */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-xs font-bold text-slate-900 dark:text-slate-50">
                        {voter.name}
                      </h3>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                        ({voter.age}y • {voter.gender})
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5 text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                      <CreditCard className="w-3 h-3 text-slate-400" />
                      <span>EPIC: {voter.epic_no || voter.epic_No || voter.epic_card_no || "UP/54/218"}</span>
                    </div>
                  </div>

                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold rounded-full border shrink-0 ${
                      isSupporter
                        ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                        : isOpposition
                        ? "bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800"
                        : "bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                    }`}
                  >
                    {voter.support_likelihood || voter.status_tag || "Undecided"}
                  </span>
                </div>

                {/* Middle row: Ward, Booth, Phone */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-blue-500" />
                    <span>{voter.ward || "Ward 12"} • Booth #{voter.booth_number || 1}</span>
                  </div>
                  {voter.phone && (
                    <div className="flex items-center gap-1 text-slate-500 font-mono">
                      <Phone className="w-3 h-3" />
                      <span>{voter.phone}</span>
                    </div>
                  )}
                </div>

                {/* Bottom row: Demand preview + AI Quick Sentiment trigger */}
                <div className="flex items-center justify-between pt-1.5 border-t border-slate-100 dark:border-slate-800/80">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[200px]">
                    {voter.key_demands ? `Demands: ${voter.key_demands}` : (voter.caste_community_tag || "General Voter")}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedVoter(voter);
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 hover:bg-blue-100 rounded-md text-[10px] font-semibold transition-colors"
                  >
                    <Sparkles className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                    <span>Profile & Intel</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Pagination Footer */}
      {pagination && pagination.totalPages > 1 && (
        <div className="p-2.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between px-4">
          <button
            onClick={() => setPage(Math.max(1, (pagination.page || 1) - 1))}
            disabled={!pagination.hasPrevPage}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold disabled:opacity-30 active:scale-95 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>

          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 font-mono">
            Page {pagination.page} of {pagination.totalPages}
          </span>

          <button
            onClick={() => setPage((pagination.page || 1) + 1)}
            disabled={!pagination.hasNextPage}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold disabled:opacity-30 active:scale-95 transition-all"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Voter Detail Modal Sheet */}
      {selectedVoter && (
        <VoterDetailModal
          voter={selectedVoter}
          onClose={() => setSelectedVoter(null)}
          onUpdateVoter={updateVoter}
        />
      )}
    </div>
  );
};
