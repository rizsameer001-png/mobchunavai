/**
 * Role Switcher Modal
 * Allows switching between all 7 actual backend roles for comprehensive testing
 */

import React from "react";
import { X, ShieldCheck, Check, Info } from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { USER_ROLES, ROLE_LABELS, UserRole } from "../../config/constants";

interface RoleSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RoleSwitcherModal: React.FC<RoleSwitcherModalProps> = ({ isOpen, onClose }) => {
  const { user, switchRole } = useAuthStore();

  if (!isOpen) return null;

  const rolesList: Array<{ role: UserRole; name: string }> = [
    { role: USER_ROLES.SUPER_ADMIN, name: "Super Admin HQ" },
    { role: USER_ROLES.ADMIN, name: "Rajesh Sharma (State Admin)" },
    { role: USER_ROLES.PARTY, name: "Vikramaditya Rao (Party Central)" },
    { role: USER_ROLES.CANDIDATE, name: "Dr. Ananya Verma (Candidate)" },
    { role: USER_ROLES.CAMPAIGN_MANAGER, name: "Arun Mehra (Campaign Manager)" },
    { role: USER_ROLES.VOLUNTEER, name: "Aarav Kumar (Booth Volunteer)" },
    { role: USER_ROLES.SURVEY_INTELLIGENCE, name: "Priya Sengupta (Intel & Polling)" },
    { role: USER_ROLES.PUBLIC, name: "Citizen Observer (Public)" },
  ];

  const handleSelectRole = async (role: UserRole) => {
    await switchRole(role);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div
        id="role-switcher-modal-dialog"
        className="relative z-10 w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                Switch Role & Persona
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Test role-based views & permissions
              </p>
            </div>
          </div>
          <button
            id="role-switcher-close-btn"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Roles List */}
        <div className="p-4 space-y-2 overflow-y-auto max-h-[60vh]">
          {rolesList.map(({ role, name }) => {
            const roleConfig = ROLE_LABELS[role];
            const isSelected = user?.role === role;

            return (
              <button
                key={role}
                id={`select-role-${role}`}
                onClick={() => handleSelectRole(role)}
                className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "bg-blue-50/80 dark:bg-blue-950/40 border-blue-500 dark:border-blue-500 shadow-xs"
                    : "bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                }`}
              >
                <div
                  className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
                    isSelected
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-300 dark:border-slate-600"
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                      {roleConfig?.label || role}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        roleConfig?.badgeColor || "bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                    >
                      {role}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium mt-0.5 truncate">
                    {name}
                  </p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-400 mt-1 line-clamp-1">
                    {roleConfig?.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <Info className="w-4 h-4 shrink-0 text-blue-500" />
          <span>Role updates permissions across all modules instantaneously.</span>
        </div>
      </div>
    </div>
  );
};
