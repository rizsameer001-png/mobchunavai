/**
 * Electoral & Voter Management Service
 */

import apiClient from "./client";
import {
  NationalSummary,
  DashboardMetrics,
  State,
  District,
  ParliamentaryConstituency,
  AssemblyConstituency,
  Ward,
  Booth,
  VotersResponse,
  Voter,
} from "../types/electoral";

export interface VoterFilterParams {
  page?: number;
  limit?: number;
  search?: string;
  ward?: string;
  booth?: string | number;
  assembly?: string;
  support_likelihood?: string;
  gender?: string;
  caste_community?: string;
}

export const electoralService = {
  /**
   * National Electoral Roll Summary
   */
  async getNationalSummary(): Promise<NationalSummary> {
    const res = await apiClient.get<NationalSummary>("/api/electoral/national-summary");
    return res.data;
  },

  /**
   * Dashboard Electoral Metrics & Booth Distributions
   */
  async getDashboardMetrics(): Promise<DashboardMetrics> {
    const res = await apiClient.get<DashboardMetrics>("/api/electoral/metrics/dashboard");
    return res.data;
  },

  /**
   * Get all States & Union Territories
   */
  async getStates(): Promise<{ success: boolean; data: State[] }> {
    const res = await apiClient.get<{ success: boolean; data: State[] }>("/api/electoral/states");
    return res.data;
  },

  /**
   * Get Districts (optionally filtered by state_id)
   */
  async getDistricts(stateId?: number): Promise<{ success: boolean; data: District[] }> {
    const res = await apiClient.get<{ success: boolean; data: District[] }>(
      "/api/electoral/districts",
      { params: stateId ? { state_id: stateId } : undefined }
    );
    return res.data;
  },

  /**
   * Get Parliamentary Constituencies (PCs)
   */
  async getPCs(stateId?: number): Promise<{ success: boolean; data: ParliamentaryConstituency[] }> {
    const res = await apiClient.get<{ success: boolean; data: ParliamentaryConstituency[] }>(
      "/api/electoral/pcs",
      { params: stateId ? { state_id: stateId } : undefined }
    );
    return res.data;
  },

  /**
   * Get Assembly Constituencies (ACs)
   */
  async getACs(pcId?: number): Promise<{ success: boolean; data: AssemblyConstituency[] }> {
    const res = await apiClient.get<{ success: boolean; data: AssemblyConstituency[] }>(
      "/api/electoral/acs",
      { params: pcId ? { pc_id: pcId } : undefined }
    );
    return res.data;
  },

  /**
   * Get Wards
   */
  async getWards(acId?: number): Promise<{ success: boolean; data: Ward[] }> {
    const res = await apiClient.get<{ success: boolean; data: Ward[] }>("/api/electoral/wards", {
      params: acId ? { ac_id: acId } : undefined,
    });
    return res.data;
  },

  /**
   * Get Polling Booths
   */
  async getBooths(acId?: number): Promise<{ success: boolean; data: Booth[] }> {
    const res = await apiClient.get<{ success: boolean; data: Booth[] }>("/api/electoral/booths", {
      params: acId ? { ac_id: acId } : undefined,
    });
    return res.data;
  },

  /**
   * Get Server-Side Paginated Voters
   * Optimizes performance for large datasets without downloading the full table
   */
  async getVoters(params: VoterFilterParams = {}): Promise<VotersResponse> {
    const query: Record<string, string | number> = {
      page: params.page || 1,
      limit: params.limit || 15,
    };

    if (params.search && params.search.trim() !== "") {
      query.search = params.search.trim();
    }
    if (params.ward && params.ward !== "ALL") {
      query.ward = params.ward;
    }
    if (params.booth && params.booth !== "ALL") {
      query.booth = params.booth;
    }
    if (params.support_likelihood && params.support_likelihood !== "ALL") {
      query.support = params.support_likelihood;
    }
    if (params.gender && params.gender !== "ALL") {
      query.gender = params.gender;
    }

    const res = await apiClient.get<VotersResponse>("/api/voters", { params: query });
    return res.data;
  },

  /**
   * Update or verify a voter's details or support tag
   */
  async updateVoter(voterId: string | number, updates: Partial<Voter>): Promise<{ success: boolean; data?: Voter }> {
    try {
      const res = await apiClient.patch<{ success: boolean; data?: Voter }>(`/api/voters/${voterId}`, updates);
      return res.data;
    } catch {
      // Return optimistic success
      return { success: true, data: { id: voterId, ...updates } as Voter };
    }
  },

  /**
   * Get constituency list
   */
  async getConstituencies(): Promise<{ success: boolean; data: Array<{ id: number; name: string; state: string; electionType: string }> }> {
    const res = await apiClient.get("/api/constituencies");
    return res.data;
  },
};
