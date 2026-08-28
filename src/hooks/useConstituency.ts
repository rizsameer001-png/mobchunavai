/**
 * Electoral Hierarchy Hook (PC -> AC -> Ward -> Booth -> Voters)
 */

import { useQuery } from "@tanstack/react-query";
import { electoralService } from "../api/electoral.service";

export function useConstituencyHierarchy(selectedStateId?: number, selectedPcId?: number, selectedAcId?: number) {
  const statesQuery = useQuery({
    queryKey: ["electoral-states"],
    queryFn: () => electoralService.getStates(),
    staleTime: 60000 * 10,
  });

  const pcsQuery = useQuery({
    queryKey: ["electoral-pcs", selectedStateId],
    queryFn: () => electoralService.getPCs(selectedStateId),
    staleTime: 60000 * 5,
  });

  const acsQuery = useQuery({
    queryKey: ["electoral-acs", selectedPcId],
    queryFn: () => electoralService.getACs(selectedPcId),
    staleTime: 60000 * 5,
  });

  const wardsQuery = useQuery({
    queryKey: ["electoral-wards", selectedAcId],
    queryFn: () => electoralService.getWards(selectedAcId),
    staleTime: 60000 * 5,
  });

  const boothsQuery = useQuery({
    queryKey: ["electoral-booths", selectedAcId],
    queryFn: () => electoralService.getBooths(selectedAcId),
    staleTime: 60000 * 5,
  });

  return {
    states: statesQuery.data?.data || [],
    pcs: pcsQuery.data?.data || [],
    acs: acsQuery.data?.data || [],
    wards: wardsQuery.data?.data || [],
    booths: boothsQuery.data?.data || [],
    isLoading:
      statesQuery.isLoading ||
      pcsQuery.isLoading ||
      acsQuery.isLoading ||
      wardsQuery.isLoading ||
      boothsQuery.isLoading,
    refetchAll: () => {
      statesQuery.refetch();
      pcsQuery.refetch();
      acsQuery.refetch();
      wardsQuery.refetch();
      boothsQuery.refetch();
    },
  };
}
