/**
 * Campaign, Parties, Elections, Issues and Surveys Service
 */

import apiClient from "./client";
import { PoliticalParty, Election, Nomination, GroundIssue, Survey } from "../types/campaign";

export const campaignService = {
  /**
   * Get ECI Registered Political Parties
   */
  async getParties(): Promise<{ success: boolean; data: PoliticalParty[] }> {
    const res = await apiClient.get<{ success: boolean; data: PoliticalParty[] }>("/api/parties");
    return res.data;
  },

  /**
   * Get Legislative & General Elections
   */
  async getElections(): Promise<{ success: boolean; data: Election[] }> {
    const res = await apiClient.get<{ success: boolean; data: Election[] }>("/api/elections");
    return res.data;
  },

  /**
   * Get Candidate Nominations / Candidates
   */
  async getNominations(): Promise<{ success: boolean; data: Nomination[] }> {
    const res = await apiClient.get<{ success: boolean; data: Nomination[] }>("/api/nominations");
    return res.data;
  },

  /**
   * Get Key Candidates
   */
  async getCandidates(): Promise<{ success: boolean; data: any[] }> {
    try {
      const res = await apiClient.get<{ success: boolean; data: any[] }>("/api/nominations");
      return res.data;
    } catch {
      return { success: true, data: [] };
    }
  },

  /**
   * Get Ground Issues
   */
  async getIssues(): Promise<{ success: boolean; data: GroundIssue[] }> {
    const defaultIssues: GroundIssue[] = [
      {
        id: "iss-101",
        title: "Inconsistent Water Supply during Morning Hours in Chetganj",
        category: "Water Supply",
        ward: "Ward #12 Chetganj",
        boothId: "BTH-UP-VAR-388-001",
        severity: "Critical",
        reportedBy: "Suresh Patel (Booth Captain)",
        reportedDate: "2026-08-25",
        status: "In Progress",
        affectedVotersEstimate: 3400,
        sentimentImpact: "Severe Negative",
        description: "Municipal pipeline pressure drops drastically between 6 AM and 9 AM affecting 500+ households.",
        proposedResolution: "Jal Nigam emergency booster pump installation requested with Ward Commissioner.",
      },
      {
        id: "iss-102",
        title: "Potholes on Godowlia-Dashaswamedh Heritage Corridor",
        category: "Roads & Traffic",
        ward: "Ward #14 Dashaswamedh",
        severity: "High",
        reportedBy: "Aarav Sharma (Volunteer)",
        reportedDate: "2026-08-26",
        status: "Open",
        affectedVotersEstimate: 7500,
        sentimentImpact: "Moderate Negative",
        description: "Tourist footfall & market vendors facing severe traffic slowdown due to monsoon potholes.",
      },
      {
        id: "iss-103",
        title: "Streetlight outage in Sigra Sector 4 lane",
        category: "Safety",
        ward: "Ward #18 Sigra",
        severity: "Medium",
        reportedBy: "Pooja Verma (Volunteer)",
        reportedDate: "2026-08-27",
        status: "Resolved",
        affectedVotersEstimate: 1200,
        sentimentImpact: "Neutral",
        description: "6 solar LED poles repaired and certified by local ward maintenance crew.",
      },
    ];
    return { success: true, data: defaultIssues };
  },

  /**
   * Get Active Ground Surveys
   */
  async getSurveys(): Promise<{ success: boolean; data: Survey[] }> {
    const defaultSurveys: Survey[] = [
      {
        id: "surv-01",
        title: "Varanasi Youth Employment & Skill Needs 2026",
        targetWard: "Ward #12 Chetganj",
        status: "Active",
        totalResponses: 384,
        sampleGoal: 500,
        supportPct: 68,
        undecidedPct: 24,
        oppositionPct: 8,
        createdAt: "2026-08-20",
        topDemands: ["IT Hub in Kashi", "Handloom digital export subsidy", "Coaching grant for civil services"],
      },
      {
        id: "surv-02",
        title: "Women Safety & Street Infrastructure Audit",
        targetWard: "Ward #09 Luxa",
        status: "Active",
        totalResponses: 290,
        sampleGoal: 400,
        supportPct: 74,
        undecidedPct: 18,
        oppositionPct: 8,
        createdAt: "2026-08-22",
        topDemands: ["CCTV network near schools", "Late night pink autos", "Solar street lamps"],
      },
    ];
    return { success: true, data: defaultSurveys };
  },

  /**
   * Get Ground Demands
   */
  async getGroundDemands(): Promise<{ success: boolean; data: any[] }> {
    return {
      success: true,
      data: [
        {
          id: "d-1",
          topic: "Clean Drinking Water & Ganga Ghat Sanitation",
          frequency: 342,
          ward: "Ward #14 Dashaswamedh",
          urgency: "High",
          sentimentImpact: "+18%",
        },
        {
          id: "d-2",
          topic: "Underground Electric Cabling & Streetlights",
          frequency: 289,
          ward: "Ward #12 Chetganj",
          urgency: "Medium",
          sentimentImpact: "+12%",
        },
        {
          id: "d-3",
          topic: "Weavers Subsidy & Solar Power in Looms",
          frequency: 412,
          ward: "Ward #09 Luxa",
          urgency: "Critical",
          sentimentImpact: "+24%",
        },
        {
          id: "d-4",
          topic: "Youth Employment Hub & Skill Training Center",
          frequency: 378,
          ward: "Ward #22 Lanka",
          urgency: "High",
          sentimentImpact: "+15%",
        },
      ],
    };
  },

  /**
   * Get Blog Updates
   */
  async getBlogs(): Promise<{ success: boolean; data: Array<{ id: string; title: string; category: string; summary: string }> }> {
    const res = await apiClient.get<{ success: boolean; data: Array<{ id: string; title: string; category: string; summary: string }> }>("/api/cms/blogs");
    return res.data;
  },

  /**
   * Get FAQs
   */
  async getFaqs(): Promise<{ success: boolean; data: Array<{ id: string; question: string; answer: string }> }> {
    const res = await apiClient.get<{ success: boolean; data: Array<{ id: string; question: string; answer: string }> }>("/api/cms/faqs");
    return res.data;
  },
};
