/**
 * Campaign, Parties, Elections, Issues & Surveys Types
 */

export interface PoliticalParty {
  id: number;
  party_code: string;
  name: string;
  abbr: string;
  eci_recognition_type: string;
  symbol_name: string;
  symbol_image_url?: string;
  color_hex?: string;
  headquarters?: string;
}

export interface Election {
  id: string;
  name: string;
  type: "Parliamentary" | "Assembly" | "Panchayat" | "Municipal" | string;
  year: number;
  stateId: number;
  totalSeats: number;
  status: "UPCOMING" | "UNDER_WAY" | "COMPLETED" | "ANNOUNCED" | string;
  pollingDate?: string;
  countingDate?: string;
}

export interface Nomination {
  id: number;
  candidate_user_id?: string | null;
  candidate_name: string;
  party_id: number;
  party_name: string;
  party_abbr: string;
  is_independent: boolean;
  election_id?: string;
  constituency_name?: string;
  status?: "Accepted" | "Under Scrutiny" | "Withdrawn" | "Rejected" | string;
}

export interface GroundIssue {
  id: string;
  title: string;
  category: "Water Supply" | "Roads & Traffic" | "Healthcare" | "Education" | "Electricity" | "Jobs & Youth" | "Drainage & Sanitation" | "Safety";
  ward: string;
  boothId?: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  reportedBy: string;
  reportedDate: string;
  status: "Open" | "In Progress" | "Resolved" | "Escalated";
  affectedVotersEstimate: number;
  sentimentImpact: "Severe Negative" | "Moderate Negative" | "Neutral";
  description: string;
  proposedResolution?: string;
}

export interface Survey {
  id: string;
  title: string;
  targetWard?: string;
  targetBooth?: string;
  status: "Active" | "Completed" | "Draft";
  totalResponses: number;
  sampleGoal: number;
  supportPct: number;
  undecidedPct: number;
  oppositionPct: number;
  createdAt: string;
  topDemands: string[];
}
