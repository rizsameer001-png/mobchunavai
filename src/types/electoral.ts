/**
 * Electoral Hierarchy and Voter Types
 */

export interface State {
  id: number;
  state_code: string;
  name: string;
  type: string;
  capital: string;
  official_language: string;
}

export interface District {
  id: number;
  state_id: number;
  district_code: string;
  name: string;
  headquarters: string;
  census_code?: string;
  total_population?: string;
}

export interface ParliamentaryConstituency {
  id: number;
  pc_number: number;
  pc_code: string;
  name: string;
  state_id: number;
  category: string;
  total_electors: string | number;
  delimit_year?: number;
  returning_officer?: string;
}

export interface AssemblyConstituency {
  id: number;
  ac_number: number;
  ac_code: string;
  name: string;
  state_id: number;
  district_id: number;
  pc_id: number;
  category: string;
  total_electors: string | number;
  total_booths?: number;
}

export interface Ward {
  id: number;
  ward_code: string;
  ward_number: number;
  name: string;
  ac_id: number;
  district_id: number;
  local_body_type: string;
  total_voters: number;
}

export interface Booth {
  id: number | string;
  booth_code: string;
  booth_number: number;
  name: string;
  building_name: string;
  ac_id: number;
  ward_id?: number;
  total_electors?: number;
  male_electors?: number;
  female_electors?: number;
  vulnerability_status?: "Normal" | "Sensitive" | "Critical";
  latitude?: number;
  longitude?: number;
  incharge_name?: string;
  incharge_phone?: string;
}

export interface Voter {
  id: string | number;
  voter_code?: string;
  dbId?: number;
  name: string;
  epic_no?: string;
  epic_No?: string;
  epic_card_no?: string;
  age: number;
  gender: "Male" | "Female" | "Other" | string;
  phone?: string;
  email?: string;
  state: string;
  constituency_id?: string | number | null;
  constituency_name: string;
  parliamentary_constituency?: string;
  assembly_name?: string;
  ward: string;
  booth_id: string;
  booth_number: number;
  locality?: string;
  pincode?: string;
  caste_community_tag?: string;
  status_tag?: "Supporter" | "Undecided" | "Opposition" | "Survey Pending" | "Uncontacted" | string;
  support_likelihood?: "Strong Supporter" | "Leaning Supporter" | "Undecided" | "Leaning Opposition" | "Strong Opposition" | string;
  voter_status?: "Active" | "Deceased" | "Shifted" | "Duplicate";
  key_interests?: string[];
  key_demands?: string;
  last_contacted_date?: string;
  created_at?: string;
  updated_at?: string;
}

export interface VoterPagination {
  page: number;
  limit: number;
  total: number;
  totalRecords: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface VoterStats {
  total: number;
  supporters: number;
  supporterPct: number;
  undecided: number;
  undecidedPct: number;
  opposition: number;
  oppPct: number;
  firstTime: number;
  influencers: number;
}

export interface VotersResponse {
  success: boolean;
  source?: string;
  data: Voter[];
  pagination: VoterPagination;
  constituencyInfo?: {
    id: number;
    name: string;
    state: string;
    mpConstituency?: string;
    mlaConstituency?: string;
    electoralVoters?: number;
    totalBooths?: number;
    registeredVotersInDb?: number;
  };
  stats?: VoterStats;
}

export interface NationalSummary {
  success: boolean;
  country: {
    id: string;
    name: string;
    code: string;
    electionCommission: string;
    constitutionalArticle: string;
  };
  activeRollVersion?: string;
  rollVersions?: Array<{
    version: string;
    status: string;
    releaseDate: string;
  }>;
  stats?: {
    totalStates: number;
    totalDistricts: number;
    totalPcs: number;
    totalAcs: number;
    totalBooths: number;
    sampleVotersCount: number;
    totalElectorsEstimated: string;
  };
}

export interface DashboardMetrics {
  success: boolean;
  timestamp: string;
  summary: {
    totalPcs: number;
    totalAcs: number;
    totalBooths: number;
    totalParties: number;
    sampleVotersCount: number;
  };
  boothMetrics?: {
    totalBooths: number;
    averageVotersPerBooth?: number;
    sensitiveBooths?: number;
  };
  partyDistribution?: Array<{
    name: string;
    seats?: number;
    voteShare?: string;
  }>;
  parliamentaryConstituencies?: ParliamentaryConstituency[];
  assemblyConstituencies?: AssemblyConstituency[];
}
