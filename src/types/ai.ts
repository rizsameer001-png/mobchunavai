/**
 * AI Campaign Tools Types
 */

export interface SpeechRequest {
  candidateName?: string;
  constituency?: string;
  topic: string;
  targetAudience?: string;
  tone?: "Inspiring" | "Aggressive" | "Visionary" | "Emotional" | "Urgent" | "Ground Connect" | string;
  language?: "Hindi" | "English" | "Hinglish" | "Bhojpuri" | "Tamil" | "Telugu" | "Bengali" | string;
  durationMinutes?: number;
  localIssues?: string[];
}

export interface SpeechResponse {
  success: boolean;
  speech: {
    title: string;
    greeting?: string;
    opening?: string;
    openingHook?: string;
    localContext?: string;
    keyPoints: string[];
    localIssuesAddressed?: string[];
    closing?: string;
    closingCallToAction?: string;
    slogans: string[];
    speechText?: string;
    estimatedDurationMinutes?: number;
  };
  offlineFallback?: boolean;
}

export interface ManifestoRequest {
  constituency: string;
  candidateName: string;
  partyName?: string;
  focusAreas: string[];
  targetDemographics?: string[];
  visionSummary?: string;
}

export interface ManifestoResponse {
  success: boolean;
  manifesto: {
    title: string;
    slogan?: string;
    vision?: string;
    visionStatement?: string;
    points?: Array<{
      pointNumber: number;
      category: string;
      promise: string;
      impact: string;
    }>;
    corePillars?: Array<{
      pillar: string;
      commitments: string[];
    }>;
    guaranteeCards?: string[];
    timeline?: string;
  };
  offlineFallback?: boolean;
}

export interface SocialMediaRequest {
  topic: string;
  candidateName?: string;
  constituency?: string;
  platform?: "twitter" | "whatsapp" | "facebook" | "instagram" | "all" | string;
  tone?: "urgent" | "inspirational" | "fact-check" | "rally-invite" | "festive" | "Viral" | string;
  targetAudience?: string;
  includeHashtags?: boolean;
}

export interface SocialMediaResponse {
  success: boolean;
  posts?: {
    whatsapp: string;
    twitter: string;
    instagram: string;
  };
  data?: {
    posts: Array<{
      platform: string;
      caption: string;
      hashtags: string[];
      suggestedMedia: string;
      optimalPostingTime: string;
    }>;
  };
  offlineFallback?: boolean;
}

export interface CampaignPlanRequest {
  constituency: string;
  candidateName: string;
  daysToElection?: number;
  durationWeeks?: number;
  targetVoteShare?: string;
  budgetTier?: "low" | "medium" | "high" | "Standard" | string;
  keyCompetitor?: string;
  keyOpponent?: string;
}

export interface CampaignPlanResponse {
  success: boolean;
  plan: {
    title: string;
    overallStrategy?: string;
    executiveSummary?: string;
    phases: Array<{
      phaseName?: string;
      daysRange?: string;
      objective?: string;
      milestones?: string[];
      weekRange?: string;
      theme?: string;
      keyObjectives?: string[];
      groundActivities?: string[];
      digitalStrategy?: string[];
    }>;
    resourceAllocation?: {
      fieldCanvassingPct: number;
      digitalSocialPct: number;
      eventsRalliesPct: number;
      boothOperationsPct: number;
    };
    kpis?: string[];
  };
  offlineFallback?: boolean;
}

export interface OppositionRequest {
  rivalParty?: string;
  statementOrClaim?: string;
  oppositionClaim?: string;
  candidateName?: string;
  topic?: string;
  constituency?: string;
  counterStrategy?: "factual" | "development-focus" | "emotional-connect" | "expose-record" | string;
}

export interface OppositionResponse {
  success: boolean;
  rebuttal?: {
    summary: string;
    factualCounterPoints: string[];
    recommendedStatement: string;
  };
  intel?: {
    claimAnalysis: string;
    vulnerabilityLevel: "High" | "Medium" | "Low";
    counterTalkingPoints: string[];
    groundVolunteerGuideline: string;
    recommendedDigitalResponse: string;
    factSheetSummary: string;
  };
  offlineFallback?: boolean;
}

export interface VoterSentimentRequest {
  feedbackText: string;
  voterName?: string;
  ward?: string;
  booth?: string;
  candidateName?: string;
}

export interface VoterSentimentResponse {
  success: boolean;
  analysis: {
    sentiment: "Supportive" | "Leaning Supportive" | "Neutral" | "Leaning Opposed" | "Opposed" | string;
    sentimentScore: number; // -100 to +100
    keyConcerns?: string[];
    talkingPointsForVolunteer: string[];
    recommendedAction: string;
    urgencyLevel?: "High" | "Medium" | "Low";
    analyzedAt?: string;
    analyzedByModel?: string;
  };
  offlineFallback?: boolean;
}

export interface AIUsageLog {
  id: string;
  userId?: string;
  tool: string;
  timestamp: string;
  costInr: number;
  tokens: number;
}
