/**
 * Field Campaign Tasks Management Screen
 */

import React, { useState } from "react";
import {
  CheckSquare,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar,
  UserCheck,
  MapPin,
  X,
} from "lucide-react";
import { useVolunteersAndTasks } from "../../hooks/useVolunteersAndTasks";
import { Task } from "../../types/volunteer";
import { SkeletonCard } from "../../components/common/Skeleton";

export const TasksScreen: React.FC = () => {
  const { tasks, isLoading, createTask, isCreatingTask, updateTaskStatus } = useVolunteersAndTasks();
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [showCreateModal, setShowCreateModal] = useState(false);

  // New task form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"Urgent" | "High" | "Medium" | "Low">("High");
  const [ward, setWard] = useState("Ward #12 Chetganj");
  const [assignedTo, setAssignedTo] = useState("Aarav Kumar");

  if (isLoading && tasks.length === 0) {
    return <SkeletonCard count={4} />;
  }

  // Fallback tasks
  const displayTasks: Task[] = tasks.length > 0 ? tasks : [
    {
      id: "t-1",
      title: "Door-to-Door Voter Slip Distribution",
      description: "Deliver official photo voter slips to 400 households in Chetganj.",
      assignedTo: "Aarav Kumar",
      ward: "Ward #12 Chetganj",
      booth: "Booth #1",
      priority: "Urgent",
      status: "In Progress",
      dueDate: "Tomorrow, 5:00 PM",
    },
    {
      id: "t-2",
      title: "Youth Voter Registration Drive",
      description: "Verify first-time 18-21 age voters near BHU campus.",
      assignedTo: "Meera Gupta",
      ward: "Ward #22 Lanka",
      booth: "Booth #4",
      priority: "High",
      status: "Pending",
      dueDate: "30 Aug 2026",
    },
    {
      id: "t-3",
      title: "Sound System & Stage Setup for Nukkad Sabha",
      description: "Arrange permissions and mic set at Luxa Chowk corner.",
      assignedTo: "Kavita Mishra",
      ward: "Ward #09 Luxa",
      booth: "Booth #2",
      priority: "High",
      status: "Pending",
      dueDate: "Tonight, 7:00 PM",
    },
    {
      id: "t-4",
      title: "EVM Demonstration in Senior Citizens Park",
      description: "Guide elderly voters on VVPAT paper slip confirmation.",
      assignedTo: "Rohit Tripathi",
      ward: "Ward #14 Dashaswamedh",
      booth: "Booth #3",
      priority: "Medium",
      status: "Completed",
      dueDate: "26 Aug 2026",
    },
  ];

  const filteredTasks = displayTasks.filter(
    (t) => filterStatus === "ALL" || t.status === filterStatus
  );

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    await createTask({
      title,
      description,
      priority,
      ward,
      assignedTo,
      status: "Pending",
      dueDate: "Next 48 Hours",
    });
    setTitle("");
    setDescription("");
    setShowCreateModal(false);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 dark:bg-slate-950 pb-16">
      {/* Top Filter & Create Button Bar */}
      <div className="p-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Campaign Tasks Board
          </h2>
          <button
            id="create-task-btn"
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white rounded-xl text-xs font-bold shadow-xs transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Task</span>
          </button>
        </div>

        {/* Status Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {["ALL", "Pending", "In Progress", "Completed"].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all shrink-0 ${
                filterStatus === st
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
              }`}
            >
              {st === "ALL" ? "All Statuses" : st}
            </button>
          ))}
        </div>
      </div>

      {/* Task Cards List */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
        {filteredTasks.map((task) => {
          const isUrgent = task.priority === "Urgent";
          const isCompleted = task.status === "Completed";
          const isInProgress = task.status === "In Progress";

          return (
            <div
              key={task.id}
              className={`p-3.5 bg-white dark:bg-slate-900 rounded-2xl border shadow-xs transition-all space-y-2.5 ${
                isCompleted
                  ? "border-emerald-200 dark:border-emerald-900/40 opacity-75"
                  : "border-slate-200 dark:border-slate-800"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-1.5 py-0.5 text-[9px] font-bold rounded ${
                        isUrgent
                          ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                          : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                      }`}
                    >
                      {task.priority}
                    </span>
                    <h3
                      className={`text-xs font-bold truncate ${
                        isCompleted
                          ? "line-through text-slate-400 dark:text-slate-500"
                          : "text-slate-900 dark:text-slate-100"
                      }`}
                    >
                      {task.title}
                    </h3>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {task.description}
                  </p>
                </div>
              </div>

              {/* Assignee & Ward info */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-300 pt-1 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5 text-blue-500" />
                  <span>{task.assignedTo || "Unassigned"}</span>
                </div>

                <div className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  <span>{task.ward || "Ward 12"}</span>
                </div>

                {/* Status Toggle Button */}
                <button
                  onClick={() => {
                    const next =
                      task.status === "Pending"
                        ? "In Progress"
                        : task.status === "In Progress"
                        ? "Completed"
                        : "Pending";
                    updateTaskStatus({ taskId: task.id, status: next });
                  }}
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border transition-colors ${
                    isCompleted
                      ? "bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300"
                      : isInProgress
                      ? "bg-blue-50 text-blue-700 border-blue-300 dark:bg-blue-950 dark:text-blue-300"
                      : "bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {task.status} ↻
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Task Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => setShowCreateModal(false)}
          />
          <div className="relative z-10 w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Create New Field Task
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
                  Task Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Distribute voter slips in Ward 12"
                  className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 block">
                  Description & Action Items
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Details for the volunteer..."
                  className="w-full p-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e: any) => setPriority(e.target.value)}
                    className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200"
                  >
                    <option value="Urgent">Urgent</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                    Assigned Volunteer
                  </label>
                  <input
                    type="text"
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-800 dark:text-slate-200"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isCreatingTask}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md active:scale-98 transition-all"
              >
                {isCreatingTask ? "Deploying Task..." : "Deploy Field Task"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
