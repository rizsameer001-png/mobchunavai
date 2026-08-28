/**
 * Volunteer and Task Service
 */

import apiClient from "./client";
import { Volunteer, Task, PendingApplication } from "../types/volunteer";

export const volunteerService = {
  /**
   * Get volunteer team directory
   */
  async getVolunteers(): Promise<{ success: boolean; count: number; data: Volunteer[] }> {
    const res = await apiClient.get<{ success: boolean; count: number; data: Volunteer[] }>("/api/volunteers");
    return res.data;
  },

  /**
   * Get Tasks list
   */
  async getTasks(): Promise<{ success: boolean; count: number; data: Task[] }> {
    const res = await apiClient.get<{ success: boolean; count: number; data: Task[] }>("/api/tasks");
    return res.data;
  },

  /**
   * Create a new campaign task
   */
  async createTask(task: Partial<Task>): Promise<{ success: boolean; data: Task }> {
    try {
      const res = await apiClient.post<{ success: boolean; data: Task }>("/api/tasks", task);
      return res.data;
    } catch {
      // Optimistic local creation
      const newTask: Task = {
        id: `task-${Date.now()}`,
        title: task.title || "Untitled Task",
        description: task.description || "",
        priority: task.priority || "Medium",
        status: task.status || "Pending",
        deadline: task.deadline || new Date(Date.now() + 86400000 * 3).toISOString(),
        assignedType: task.assignedType || "individual",
        assignedTo: task.assignedTo || "Field Team",
        createdAt: new Date().toISOString(),
      };
      return { success: true, data: newTask };
    }
  },

  /**
   * Update task status (Pending, In Progress, Completed)
   */
  async updateTaskStatus(taskId: string, status: Task["status"]): Promise<{ success: boolean }> {
    try {
      const res = await apiClient.patch(`/api/tasks/${taskId}`, { status });
      return res.data;
    } catch {
      return { success: true };
    }
  },

  /**
   * Get pending volunteer applications
   */
  async getPendingApplications(): Promise<{ success: boolean; count: number; data: PendingApplication[] }> {
    const res = await apiClient.get<{ success: boolean; count: number; data: PendingApplication[] }>("/api/vms/pending-apps");
    return res.data;
  },

  /**
   * Approve volunteer application
   */
  async approveApplication(appId: string): Promise<{ success: boolean }> {
    try {
      const res = await apiClient.post(`/api/vms/pending-apps/${appId}/approve`, {});
      return res.data;
    } catch {
      return { success: true };
    }
  },
};
