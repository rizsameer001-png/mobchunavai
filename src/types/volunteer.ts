/**
 * Volunteer and Task Types
 */

export interface Volunteer {
  id: string;
  userId?: string;
  candidateId?: string;
  candidateName?: string;
  name: string;
  phone: string;
  email: string;
  address?: string;
  ward?: string;
  role: string;
  designation?: string;
  region?: string;
  assignedBoothId?: string;
  assignedBooth?: string;
  boothAssigned?: string;
  boothPreference?: string;
  skills?: string[];
  totalHours?: number;
  tasksCompleted?: number;
  tasksTotal?: number;
  attendanceRate?: number;
  status: "Active" | "Inactive" | "Standby" | string;
  joinedDate?: string;
  rating?: number;
  avatar?: string;
  recentLogs?: Array<{
    id: string;
    timestamp: string;
    action: string;
  }>;
}

export interface Task {
  id: string;
  candidateId?: string;
  volunteerId?: string;
  assignedBooth?: string;
  assignedType?: "individual" | "booth" | "ward" | string;
  assignedTo?: string;
  ward?: string;
  booth?: string;
  title: string;
  description: string;
  deadline?: string;
  priority: "High" | "Medium" | "Low" | "Urgent" | string;
  status: "Pending" | "In Progress" | "Completed" | "Under Review" | string;
  dueDate?: string;
  completionNotes?: string;
  photos?: string[];
  isOverdue?: boolean;
  createdAt?: string;
}

export interface PendingApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  ward?: string;
  candidateId?: string;
  appliedDate?: string;
  skills?: string[];
  status?: string;
}
