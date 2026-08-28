/**
 * Voter Query Hook with Server-Side Pagination and Debounced Filtering
 */

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { electoralService, VoterFilterParams } from "../api/electoral.service";
import { Voter } from "../types/electoral";

export function useVoters(initialParams: VoterFilterParams = {}) {
  const queryClient = useQueryClient();
  const [params, setParams] = useState<VoterFilterParams>({
    page: 1,
    limit: 15,
    search: "",
    ward: "ALL",
    booth: "ALL",
    support_likelihood: "ALL",
    gender: "ALL",
    ...initialParams,
  });

  const [debouncedSearch, setDebouncedSearch] = useState(params.search || "");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(params.search || "");
    }, 350);
    return () => clearTimeout(handler);
  }, [params.search]);

  const queryKey = ["voters", params.page, params.limit, debouncedSearch, params.ward, params.booth, params.support_likelihood, params.gender];

  const query = useQuery({
    queryKey,
    queryFn: () =>
      electoralService.getVoters({
        ...params,
        search: debouncedSearch,
      }),
    staleTime: 30000,
  });

  const updateVoterMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string | number; updates: Partial<Voter> }) =>
      electoralService.updateVoter(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["voters"] });
    },
  });

  const setPage = (page: number) => {
    setParams((prev) => ({ ...prev, page }));
  };

  const setSearch = (search: string) => {
    setParams((prev) => ({ ...prev, search, page: 1 }));
  };

  const setFilter = (key: keyof VoterFilterParams, value: any) => {
    setParams((prev) => ({ ...prev, [key]: value, page: 1 }));
  };

  const resetFilters = () => {
    setParams({
      page: 1,
      limit: 15,
      search: "",
      ward: "ALL",
      booth: "ALL",
      support_likelihood: "ALL",
      gender: "ALL",
    });
  };

  return {
    voters: query.data?.data || [],
    pagination: query.data?.pagination,
    stats: query.data?.stats,
    constituencyInfo: query.data?.constituencyInfo,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
    params,
    setPage,
    setSearch,
    setFilter,
    resetFilters,
    refetch: query.refetch,
    updateVoter: updateVoterMutation.mutateAsync,
  };
}
