/**
 * Dashboard Metrics & Summary Hook
 */

import { useQuery } from "@tanstack/react-query";
import { electoralService } from "../api/electoral.service";
import { campaignService } from "../api/campaign.service";
import { volunteerService } from "../api/volunteer.service";

export function useDashboardData() {
  const nationalSummaryQuery = useQuery({
    queryKey: ["national-summary"],
    queryFn: () => electoralService.getNationalSummary(),
    staleTime: 60000 * 2,
  });

  const dashboardMetricsQuery = useQuery({
    queryKey: ["dashboard-metrics"],
    queryFn: () => electoralService.getDashboardMetrics(),
    staleTime: 60000 * 2,
  });

  const partiesQuery = useQuery({
    queryKey: ["parties"],
    queryFn: () => campaignService.getParties(),
    staleTime: 60000 * 5,
  });

  const volunteersQuery = useQuery({
    queryKey: ["volunteers-summary"],
    queryFn: () => volunteerService.getVolunteers(),
    staleTime: 60000 * 2,
  });

  const tasksQuery = useQuery({
    queryKey: ["tasks-summary"],
    queryFn: () => volunteerService.getTasks(),
    staleTime: 60000 * 2,
  });

  return {
    nationalSummary: nationalSummaryQuery.data,
    metrics: dashboardMetricsQuery.data,
    parties: partiesQuery.data?.data || [],
    volunteersCount: volunteersQuery.data?.count || 0,
    volunteers: volunteersQuery.data?.data || [],
    tasks: tasksQuery.data?.data || [],
    isLoading:
      nationalSummaryQuery.isLoading ||
      dashboardMetricsQuery.isLoading ||
      volunteersQuery.isLoading ||
      tasksQuery.isLoading,
    refetch: () => {
      nationalSummaryQuery.refetch();
      dashboardMetricsQuery.refetch();
      partiesQuery.refetch();
      volunteersQuery.refetch();
      tasksQuery.refetch();
    },
  };
}
