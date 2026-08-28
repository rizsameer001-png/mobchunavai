/**
 * ChunavAi - Election Campaign OS
 * Centralized Configuration Constants
 */

export const BASE_URL = "https://chunavjsx.onrender.com/";

export const APP_CONFIG = {
  name: "ChunavAi",
  tagline: "Election Campaign OS",
  version: "2.4.0",
  build: "2026.08.28",
  organization: "Election Commission of India Verified Portal",
  defaultState: "Uttar Pradesh",
  defaultConstituency: "Varanasi",
  apiTimeoutMs: 25000,
  tokenStorageKey: "chunavai_auth_token",
  userStorageKey: "chunavai_user_profile",
  themeStorageKey: "chunavai_theme_mode",
  roleStorageKey: "chunavai_active_role",
};

export const USER_ROLES = {
  SUPER_ADMIN: "super_admin",
  ADMIN: "admin",
  PARTY: "party",
  CANDIDATE: "candidate",
  CAMPAIGN_MANAGER: "campaign_manager",
  VOLUNTEER: "volunteer",
  SURVEY_INTELLIGENCE: "survey_intelligence",
  PUBLIC: "public",
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES] | string;

export const ROLE_LABELS: Record<string, { label: string; badgeColor: string; description: string }> = {
  super_admin: {
    label: "Super Admin",
    badgeColor: "bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800",
    description: "National oversight, master electoral rolls, system governance",
  },
  admin: {
    label: "State Admin",
    badgeColor: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800",
    description: "State level electoral management & constituency allocation",
  },
  party: {
    label: "Party Central",
    badgeColor: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800",
    description: "Party candidates, manifesto deployment & national campaign",
  },
  candidate: {
    label: "Candidate",
    badgeColor: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
    description: "Constituency campaign commander, speech generator & analytics",
  },
  campaign_manager: {
    label: "Campaign Manager",
    badgeColor: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800",
    description: "Volunteer coordination, task distribution & booth monitoring",
  },
  volunteer: {
    label: "Booth Volunteer",
    badgeColor: "bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800",
    description: "Field canvassing, door-to-door surveys & voter verification",
  },
  survey_intelligence: {
    label: "Survey & Intel",
    badgeColor: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800",
    description: "Voter sentiment analysis, opposition tracking & ground mood",
  },
  public: {
    label: "Citizen Observer",
    badgeColor: "bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800",
    description: "Public election updates, candidate profiles & polling stations",
  },
};
