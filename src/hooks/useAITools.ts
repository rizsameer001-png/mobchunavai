/**
 * AI Campaign Tools Mutation Hook
 */

import { useMutation } from "@tanstack/react-query";
import { aiService } from "../api/ai.service";
import {
  SpeechRequest,
  ManifestoRequest,
  SocialMediaRequest,
  CampaignPlanRequest,
  OppositionRequest,
  VoterSentimentRequest,
} from "../types/ai";

export function useAITools() {
  const speechMutation = useMutation({
    mutationFn: (req: SpeechRequest) => aiService.generateSpeech(req),
  });

  const manifestoMutation = useMutation({
    mutationFn: (req: ManifestoRequest) => aiService.generateManifesto(req),
  });

  const socialMutation = useMutation({
    mutationFn: (req: SocialMediaRequest) => aiService.generateSocial(req),
  });

  const campaignPlanMutation = useMutation({
    mutationFn: (req: CampaignPlanRequest) => aiService.generateCampaignPlan(req),
  });

  const oppositionMutation = useMutation({
    mutationFn: (req: OppositionRequest) => aiService.trackOpposition(req),
  });

  const sentimentMutation = useMutation({
    mutationFn: (req: VoterSentimentRequest) => aiService.analyzeVoterSentiment(req),
  });

  return {
    generateSpeech: speechMutation.mutateAsync,
    isGeneratingSpeech: speechMutation.isPending,
    speechResult: speechMutation.data,

    generateManifesto: manifestoMutation.mutateAsync,
    isGeneratingManifesto: manifestoMutation.isPending,
    manifestoResult: manifestoMutation.data,

    generateSocial: socialMutation.mutateAsync,
    isGeneratingSocial: socialMutation.isPending,
    socialResult: socialMutation.data,

    generateCampaignPlan: campaignPlanMutation.mutateAsync,
    isGeneratingCampaignPlan: campaignPlanMutation.isPending,
    campaignPlanResult: campaignPlanMutation.data,

    trackOpposition: oppositionMutation.mutateAsync,
    isTrackingOpposition: oppositionMutation.isPending,
    oppositionResult: oppositionMutation.data,

    analyzeSentiment: sentimentMutation.mutateAsync,
    isAnalyzingSentiment: sentimentMutation.isPending,
    sentimentResult: sentimentMutation.data,
  };
}
