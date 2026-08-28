/**
 * Volunteers and Tasks Query & Mutation Hooks
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { volunteerService } from "../api/volunteer.service";
import { Task } from "../types/volunteer";

export function useVolunteersAndTasks() {
  const queryClient = useQueryClient();

  const volunteersQuery = useQuery({
    queryKey: ["volunteers-list"],
    queryFn: () => volunteerService.getVolunteers(),
    staleTime: 45000,
  });

  const tasksQuery = useQuery({
    queryKey: ["tasks-list"],
    queryFn: () => volunteerService.getTasks(),
    staleTime: 30000,
  });

  const pendingAppsQuery = useQuery({
    queryKey: ["pending-apps"],
    queryFn: () => volunteerService.getPendingApplications(),
    staleTime: 60000,
  });

  const createTaskMutation = useMutation({
    mutationFn: (task: Partial<Task>) => volunteerService.createTask(task),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks-list"] });
      queryClient.invalidateQueries({ queryKey: ["tasks-summary"] });
    },
  });

  const updateTaskStatusMutation = useMutation({
    mutationFn: ({ taskId, status }: { taskId: string; status: Task["status"] }) =>
      volunteerService.updateTaskStatus(taskId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks-list"] });
    },
  });

  const approveAppMutation = useMutation({
    mutationFn: (appId: string) => volunteerService.approveApplication(appId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pending-apps"] });
      queryClient.invalidateQueries({ queryKey: ["volunteers-list"] });
    },
  });

  return {
    volunteers: volunteersQuery.data?.data || [],
    volunteersCount: volunteersQuery.data?.count || 0,
    tasks: tasksQuery.data?.data || [],
    pendingApps: pendingAppsQuery.data?.data || [],
    isLoading: volunteersQuery.isLoading || tasksQuery.isLoading,
    refetch: () => {
      volunteersQuery.refetch();
      tasksQuery.refetch();
      pendingAppsQuery.refetch();
    },
    createTask: createTaskMutation.mutateAsync,
    isCreatingTask: createTaskMutation.isPending,
    updateTaskStatus: updateTaskStatusMutation.mutateAsync,
    approveApp: approveAppMutation.mutateAsync,
  };
}
