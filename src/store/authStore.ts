/**
 * Auth Zustand Store
 */

import { create } from "zustand";
import { User, LoginCredentials } from "../types/auth";
import { authService } from "../api/auth.service";
import { UserRole } from "../config/constants";

interface AuthStoreState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  login: (credentials: LoginCredentials) => Promise<boolean>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
  switchRole: (role: UserRole) => Promise<void>;
  setUser: (user: User) => void;
  clearError: () => void;
  
  // Permissions
  hasRole: (roles: UserRole | UserRole[]) => boolean;
  canManageConstituency: () => boolean;
  canEditVoters: () => boolean;
  canAssignTasks: () => boolean;
  canAccessAIHub: () => boolean;
}

export const useAuthStore = create<AuthStoreState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  login: async (credentials: LoginCredentials) => {
    set({ isLoading: true, error: null });
    try {
      const res = await authService.login(credentials);
      if (res.success && res.user) {
        set({
          user: res.user,
          token: res.token || "dummy-token",
          isAuthenticated: true,
          isLoading: false,
        });
        return true;
      }
      set({ isLoading: false, error: res.message || "Failed to login" });
      return false;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Authentication error occurred";
      set({ isLoading: false, error: msg });
      return false;
    }
  },

  logout: async () => {
    set({ isLoading: true });
    await authService.logout();
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    });
  },

  restoreSession: async () => {
    set({ isLoading: true });
    try {
      const { user, token } = await authService.getCurrentSession();
      if (user && token) {
        set({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        // Auto-seed with default Candidate account for instant mobile preview
        const defaultUser: User = {
          id: "cand_001",
          name: "Dr. Ananya Verma",
          email: "ananya.verma@campaign.in",
          phone: "+91 98112 23344",
          role: "candidate",
          designation: "Lok Sabha / Assembly Candidate",
          state: "Uttar Pradesh",
          constituencyName: "Varanasi",
          party: "Progressive Democratic Alliance",
          avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80",
          status: "active",
        };
        set({
          user: defaultUser,
          token: "chunav_token_cand_001",
          isAuthenticated: true,
          isLoading: false,
        });
      }
    } catch {
      set({ isLoading: false });
    }
  },

  switchRole: async (role: UserRole) => {
    const current = get().user;
    const roleProfiles: Record<string, Partial<User>> = {
      super_admin: {
        id: "usr_hq_001",
        name: "Super Admin HQ",
        email: "superadmin@aielection.in",
        phone: "+91 98765 43210",
        role: "super_admin",
        designation: "Chief Electoral System Administrator",
        state: "National HQ (All States)",
        constituencyName: "All Constituencies",
      },
      admin: {
        id: "usr_adm_178629",
        name: "Rajesh Sharma (Admin)",
        email: "admin@aielection.in",
        phone: "+91 98765 43211",
        role: "admin",
        designation: "State Electoral Operations Chief",
        state: "Uttar Pradesh",
        constituencyName: "State Level Command",
      },
      party: {
        id: "usr_party_01",
        name: "Vikramaditya Rao",
        email: "central@partyoffice.in",
        phone: "+91 98110 00112",
        role: "party",
        designation: "National Election Committee Secretary",
        state: "National Command",
        constituencyName: "543 Lok Sabha Seats",
      },
      candidate: {
        id: "cand_001",
        name: "Dr. Ananya Verma",
        email: "ananya.verma@campaign.in",
        phone: "+91 98112 23344",
        role: "candidate",
        designation: "Constituency Candidate",
        state: "Uttar Pradesh",
        constituencyName: "Varanasi",
        party: "Progressive Democratic Alliance",
      },
      campaign_manager: {
        id: "usr_mgr_01",
        name: "Arun Mehra",
        email: "arun.campaign@chunavai.in",
        phone: "+91 98223 34455",
        role: "campaign_manager",
        designation: "Chief Campaign Strategist & Field In-charge",
        state: "Uttar Pradesh",
        constituencyName: "Varanasi",
      },
      volunteer: {
        id: "usr_vol_001",
        name: "Aarav Kumar",
        email: "aarav.vns@volunteers.in",
        phone: "+91 98765 43210",
        role: "volunteer",
        designation: "Booth Field Volunteer & Canvasser",
        state: "Uttar Pradesh",
        constituencyName: "Varanasi",
        ward: "Ward #12 Chetganj",
        booth: "Booth #01 Alaipur",
      },
      survey_intelligence: {
        id: "usr_intel_01",
        name: "Priya Sengupta",
        email: "priya.intel@surveys.in",
        phone: "+91 98334 45566",
        role: "survey_intelligence",
        designation: "Ground Intelligence & Polling Lead",
        state: "Uttar Pradesh",
        constituencyName: "Varanasi",
      },
    };

    const targetProfile = roleProfiles[role] || {
      ...current,
      role,
    };

    const updatedUser: User = {
      ...(current || {}),
      ...targetProfile,
    } as User;

    set({ user: updatedUser });
  },

  setUser: (user: User) => set({ user }),
  clearError: () => set({ error: null }),

  hasRole: (roles: UserRole | UserRole[]) => {
    const current = get().user;
    if (!current) return false;
    if (Array.isArray(roles)) {
      return roles.includes(current.role);
    }
    return current.role === roles;
  },

  canManageConstituency: () => {
    const r = get().user?.role;
    return ["super_admin", "admin", "candidate", "campaign_manager", "party"].includes(r || "");
  },

  canEditVoters: () => {
    const r = get().user?.role;
    return ["super_admin", "admin", "candidate", "campaign_manager", "volunteer"].includes(r || "");
  },

  canAssignTasks: () => {
    const r = get().user?.role;
    return ["super_admin", "admin", "candidate", "campaign_manager"].includes(r || "");
  },

  canAccessAIHub: () => {
    const r = get().user?.role;
    return ["super_admin", "admin", "party", "candidate", "campaign_manager", "survey_intelligence"].includes(r || "");
  },
}));
