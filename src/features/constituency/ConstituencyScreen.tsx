/**
 * Electoral Hierarchy Drill-Down Screen
 * Complete Flow: Parliamentary Constituency (PC) → Assembly Constituency (AC) → Ward → Booth → Voter
 */

import React, { useState } from "react";
import {
  MapPin,
  Building,
  Home,
  Users,
  ChevronRight,
  Vote,
  Filter,
  CheckCircle2,
  Search,
  Compass,
} from "lucide-react";
import { useConstituencyHierarchy } from "../../hooks/useConstituency";
import { useNavigationStore } from "../../store/navigationStore";
import { SkeletonCard } from "../../components/common/Skeleton";

type HierarchyLevel = "PC" | "AC" | "WARD" | "BOOTH";

export const ConstituencyScreen: React.FC = () => {
  const { states, pcs, acs, wards, booths, isLoading } = useConstituencyHierarchy();
  const { setTab, navigate } = useNavigationStore();

  const [currentLevel, setCurrentLevel] = useState<HierarchyLevel>("PC");
  const [selectedPc, setSelectedPc] = useState<any>(null);
  const [selectedAc, setSelectedAc] = useState<any>(null);
  const [selectedWard, setSelectedWard] = useState<any>(null);
  const [selectedBooth, setSelectedBooth] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");

  if (isLoading && pcs.length === 0) {
    return <SkeletonCard count={4} />;
  }

  // Filtered lists based on search
  const filteredPcs = pcs.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.pc_code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAcs = acs.filter(
    (a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.ac_code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredWards = wards.filter((w) =>
    w.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredBooths = booths.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.building_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.booth_code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectPc = (pc: any) => {
    setSelectedPc(pc);
    setCurrentLevel("AC");
    setSearchQuery("");
  };

  const handleSelectAc = (ac: any) => {
    setSelectedAc(ac);
    setCurrentLevel("WARD");
    setSearchQuery("");
  };

  const handleSelectWard = (ward: any) => {
    setSelectedWard(ward);
    setCurrentLevel("BOOTH");
    setSearchQuery("");
  };

  const handleSelectBooth = (booth: any) => {
    setSelectedBooth(booth);
    // Directly drill into Voters filtered by this booth!
    setTab("voters");
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 dark:bg-slate-950 pb-16">
      {/* Top Hierarchy Breadcrumb Bar */}
      <div className="p-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs font-semibold scrollbar-none pb-1">
          <button
            onClick={() => {
              setCurrentLevel("PC");
              setSelectedPc(null);
              setSelectedAc(null);
              setSelectedWard(null);
            }}
            className={`px-2.5 py-1 rounded-lg transition-all shrink-0 ${
              currentLevel === "PC"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
            }`}
          >
            1. PC ({pcs.length})
          </button>

          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />

          <button
            onClick={() => {
              if (selectedPc) {
                setCurrentLevel("AC");
                setSelectedAc(null);
                setSelectedWard(null);
              }
            }}
            disabled={!selectedPc}
            className={`px-2.5 py-1 rounded-lg transition-all shrink-0 ${
              currentLevel === "AC"
                ? "bg-blue-600 text-white"
                : selectedPc
                ? "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                : "opacity-40 text-slate-400"
            }`}
          >
            2. AC ({selectedPc ? selectedPc.name : "Select PC"})
          </button>

          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />

          <button
            onClick={() => {
              if (selectedAc) {
                setCurrentLevel("WARD");
                setSelectedWard(null);
              }
            }}
            disabled={!selectedAc}
            className={`px-2.5 py-1 rounded-lg transition-all shrink-0 ${
              currentLevel === "WARD"
                ? "bg-blue-600 text-white"
                : selectedAc
                ? "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                : "opacity-40 text-slate-400"
            }`}
          >
            3. Ward
          </button>

          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />

          <button
            disabled={!selectedWard}
            className={`px-2.5 py-1 rounded-lg transition-all shrink-0 ${
              currentLevel === "BOOTH"
                ? "bg-blue-600 text-white"
                : "opacity-40 text-slate-400"
            }`}
          >
            4. Booths
          </button>
        </div>

        {/* Search input for the current hierarchy level */}
        <div className="relative mt-2 flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${currentLevel} by name or code...`}
            className="w-full pl-9 pr-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Main Hierarchy List Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
        {/* LEVEL 1: PARLIAMENTARY CONSTITUENCIES */}
        {currentLevel === "PC" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1">
              <span>Select Parliamentary Constituency (PC)</span>
              <span>{filteredPcs.length} Constituencies</span>
            </div>

            {filteredPcs.map((pc) => (
              <div
                key={pc.id}
                onClick={() => handleSelectPc(pc)}
                className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 cursor-pointer shadow-xs transition-all flex items-center justify-between active:scale-98"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-50">
                        {pc.name}
                      </span>
                      <span className="px-1.5 py-0.5 text-[9px] font-bold bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded">
                        {pc.pc_code}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Electors: {Number(pc.total_electors).toLocaleString()} • Category: {pc.category}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            ))}
          </div>
        )}

        {/* LEVEL 2: ASSEMBLY CONSTITUENCIES */}
        {currentLevel === "AC" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1">
              <span>Select Assembly Segment under {selectedPc?.name}</span>
              <span>{filteredAcs.length} ACs</span>
            </div>

            {filteredAcs.map((ac) => (
              <div
                key={ac.id}
                onClick={() => handleSelectAc(ac)}
                className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 cursor-pointer shadow-xs transition-all flex items-center justify-between active:scale-98"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-50">
                        {ac.name}
                      </span>
                      <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded">
                        {ac.ac_code}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Electors: {Number(ac.total_electors).toLocaleString()} • AC #{ac.ac_number}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            ))}
          </div>
        )}

        {/* LEVEL 3: WARDS */}
        {currentLevel === "WARD" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1">
              <span>Select Municipal Ward under {selectedAc?.name}</span>
              <span>{filteredWards.length} Wards</span>
            </div>

            {filteredWards.map((ward) => (
              <div
                key={ward.id}
                onClick={() => handleSelectWard(ward)}
                className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 cursor-pointer shadow-xs transition-all flex items-center justify-between active:scale-98"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                    <Home className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-50">
                        {ward.name}
                      </span>
                      <span className="px-1.5 py-0.5 text-[9px] font-bold bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 rounded">
                        Ward #{ward.ward_number}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Voters: {ward.total_voters?.toLocaleString() || "28,400"} • {ward.local_body_type}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            ))}
          </div>
        )}

        {/* LEVEL 4: POLLING BOOTHS */}
        {currentLevel === "BOOTH" && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1">
              <span>Select Polling Station in {selectedWard?.name}</span>
              <span>{filteredBooths.length} Booths</span>
            </div>

            {filteredBooths.map((booth) => (
              <div
                key={booth.id}
                onClick={() => handleSelectBooth(booth)}
                className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 cursor-pointer shadow-xs transition-all flex items-center justify-between active:scale-98"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                    <Vote className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-50 truncate">
                        {booth.name}
                      </span>
                      <span className="px-1.5 py-0.5 text-[9px] font-bold bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded shrink-0">
                        Booth #{booth.booth_number}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {booth.building_name}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 shrink-0">
                  <span>View Voters</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
