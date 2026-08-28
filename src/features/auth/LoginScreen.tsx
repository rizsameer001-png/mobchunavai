/**
 * Login Screen with Role Switcher & Credentials
 */

import React, { useState } from "react";
import {
  Vote,
  Shield,
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
  Users,
  CheckCircle2,
  AlertCircle,
  KeyRound,
} from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { useNavigationStore } from "../../store/navigationStore";
import { USER_ROLES, ROLE_LABELS, UserRole } from "../../config/constants";

export const LoginScreen: React.FC = () => {
  const { login, isLoading, error, clearError } = useAuthStore();
  const { navigate } = useNavigationStore();

  const [email, setEmail] = useState("ananya.verma@campaign.in");
  const [password, setPassword] = useState("password123");
  const [selectedRole, setSelectedRole] = useState<UserRole>(USER_ROLES.CANDIDATE);
  const [loginMode, setLoginMode] = useState<"credentials" | "otp">("credentials");

  const quickRoles = [
    { role: USER_ROLES.CANDIDATE, name: "Dr. Ananya Verma", email: "ananya.verma@campaign.in", desc: "Candidate" },
    { role: USER_ROLES.SUPER_ADMIN, name: "Super Admin HQ", email: "superadmin@aielection.in", desc: "Super Admin" },
    { role: USER_ROLES.CAMPAIGN_MANAGER, name: "Arun Mehra", email: "arun.campaign@chunavai.in", desc: "Campaign Mgr" },
    { role: USER_ROLES.VOLUNTEER, name: "Aarav Kumar", email: "aarav.vns@volunteers.in", desc: "Volunteer" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    const success = await login({
      email,
      password,
      role: selectedRole,
    });
    if (success) {
      navigate("main");
    }
  };

  const handleQuickSelect = (r: typeof quickRoles[0]) => {
    setEmail(r.email);
    setSelectedRole(r.role);
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-5 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 overflow-y-auto">
      {/* Header Branding */}
      <div className="pt-2">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md">
            <Vote className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>Chunav</span>
              <span className="text-amber-500">Ai</span>
            </h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Election Campaign OS • Secure Portal
            </p>
          </div>
        </div>

        <div className="mt-4">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Welcome Back
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Select your campaign role or sign in with your registered credentials.
          </p>
        </div>
      </div>

      {/* Quick Role Presets Grid */}
      <div className="my-4">
        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 block">
          Quick Demo Login Presets
        </label>
        <div className="grid grid-cols-2 gap-2">
          {quickRoles.map((r) => {
            const isSelected = selectedRole === r.role && email === r.email;
            return (
              <button
                key={r.role}
                type="button"
                onClick={() => handleQuickSelect(r)}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "bg-blue-50 dark:bg-blue-950/40 border-blue-600 dark:border-blue-500 ring-1 ring-blue-600"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate">
                    {r.desc}
                  </span>
                  {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5 font-medium">
                  {r.name}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        {error && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 flex items-start gap-2 text-rose-700 dark:text-rose-300 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="flex-1">{error}</span>
          </div>
        )}

        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
            Campaign Email or Mobile
          </label>
          <div className="relative flex items-center">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3" />
            <input
              id="login-email-input"
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-600 transition-all"
              placeholder="e.g. candidate@campaign.in"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Security PIN / Password
            </label>
            <button
              type="button"
              onClick={() => setLoginMode(loginMode === "credentials" ? "otp" : "credentials")}
              className="text-[11px] text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              {loginMode === "credentials" ? "Use OTP Login" : "Use Password"}
            </button>
          </div>
          <div className="relative flex items-center">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3" />
            <input
              id="login-password-input"
              type={loginMode === "credentials" ? "password" : "text"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-600 transition-all font-mono"
              placeholder={loginMode === "credentials" ? "••••••••" : "Enter 6-digit OTP"}
            />
          </div>
        </div>

        <button
          id="login-submit-btn"
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 py-3 px-4 bg-blue-600 hover:bg-blue-700 active:scale-98 text-white rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-2 transition-all disabled:opacity-50"
        >
          {isLoading ? (
            <span>Signing in...</span>
          ) : (
            <>
              <span>Enter Campaign Command</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Security Footnote */}
      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-center">
        <div className="flex items-center justify-center gap-1 text-[11px] text-slate-400">
          <Shield className="w-3.5 h-3.5 text-emerald-500" />
          <span>256-bit Encrypted Token Authentication</span>
        </div>
      </div>
    </div>
  );
};
