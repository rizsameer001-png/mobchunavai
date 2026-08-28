/**
 * Polling Booths & Vulnerability Intelligence Screen
 */

import React, { useState } from "react";
import {
  Building2,
  MapPin,
  Users,
  ShieldAlert,
  Search,
  CheckCircle,
  Phone,
  Filter,
  Navigation,
} from "lucide-react";
import { useConstituencyHierarchy } from "../../hooks/useConstituency";
import { SkeletonCard } from "../../components/common/Skeleton";
import { Booth } from "../../types/electoral";

export const BoothsScreen: React.FC = () => {
  const { booths, isLoading } = useConstituencyHierarchy();
  const [search, setSearch] = useState("");
  const [filterVulnerability, setFilterVulnerability] = useState("ALL");

  if (isLoading && booths.length === 0) {
    return <SkeletonCard count={4} />;
  }

  // Fallback booths if API list is empty
  const displayBooths: Booth[] = booths.length > 0 ? booths : [
    {
      id: 1,
      booth_code: "BTH-UP-VAR-388-001",
      booth_number: 1,
      name: "Primary School Alaipur Room 1",
      building_name: "Primary School Alaipur, Varanasi",
      ac_id: 388,
      total_electors: 940,
      vulnerability_status: "Normal",
      incharge_name: "Rameshwar Upadhyay",
      incharge_phone: "+91 98112 44332",
    },
    {
      id: 2,
      booth_code: "BTH-UP-VAR-388-002",
      booth_number: 2,
      name: "Sanatan Dharam Inter College Hall",
      building_name: "Nai Sarak, Dashaswamedh",
      ac_id: 388,
      total_electors: 1120,
      vulnerability_status: "Sensitive",
      incharge_name: "Aarav Sharma",
      incharge_phone: "+91 98223 11445",
    },
    {
      id: 3,
      booth_code: "BTH-UP-VAR-388-003",
      booth_number: 3,
      name: "Govt Girls High School Room 4",
      building_name: "Chetganj, Varanasi",
      ac_id: 388,
      total_electors: 850,
      vulnerability_status: "Normal",
      incharge_name: "Pooja Verma",
      incharge_phone: "+91 98334 22556",
    },
    {
      id: 4,
      booth_code: "BTH-UP-VAR-388-004",
      booth_number: 4,
      name: "Municipal Community Center Ward 22",
      building_name: "Lanka, Varanasi",
      ac_id: 388,
      total_electors: 1350,
      vulnerability_status: "Critical",
      incharge_name: "Suresh Patel",
      incharge_phone: "+91 98445 33667",
    },
  ];

  const filtered = displayBooths.filter((b) => {
    const matchesSearch =
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.building_name?.toLowerCase().includes(search.toLowerCase()) ||
      b.booth_code.toLowerCase().includes(search.toLowerCase());
    const matchesVuln =
      filterVulnerability === "ALL" || (b.vulnerability_status || "Normal") === filterVulnerability;
    return matchesSearch && matchesVuln;
  });

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 dark:bg-slate-950 pb-16">
      {/* Header Search & Filter */}
      <div className="p-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search polling booth or building..."
            className="w-full pl-9 pr-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
          />
        </div>

        {/* Vulnerability filter chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {["ALL", "Normal", "Sensitive", "Critical"].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFilterVulnerability(lvl)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all shrink-0 ${
                filterVulnerability === lvl
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
              }`}
            >
              {lvl === "ALL" ? "All Vulnerabilities" : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
        <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1">
          <span>Polling Stations</span>
          <span>{filtered.length} Booths</span>
        </div>

        {filtered.map((booth) => {
          const isCritical = booth.vulnerability_status === "Critical";
          const isSensitive = booth.vulnerability_status === "Sensitive";

          return (
            <div
              key={booth.id}
              className="p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        {booth.name}
                      </h3>
                      <span className="px-1.5 py-0.5 text-[9px] font-bold bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded shrink-0">
                        Booth #{booth.booth_number}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {booth.building_name}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-full border shrink-0 ${
                    isCritical
                      ? "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950 dark:text-rose-300"
                      : isSensitive
                      ? "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-300"
                      : "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300"
                  }`}
                >
                  {booth.vulnerability_status || "Normal"}
                </span>
              </div>

              {/* Booth Metrics & Incharge */}
              <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                  <Users className="w-3.5 h-3.5 text-blue-500" />
                  <span>{booth.total_electors || 950} Electors</span>
                </div>

                <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                  <Phone className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="truncate max-w-[140px] font-medium">
                    {booth.incharge_name || "Booth Captain Assigned"}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
