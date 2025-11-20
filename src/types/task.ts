export type TaskCategory = "Work" | "Study" | "Personal" | "Other";
export type TaskPriority = "Low" | "Medium" | "High";
export type TaskStatus = "pending" | "completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  priority: TaskPriority;
  dueDate: string;
  status: TaskStatus;
  createdAt: string;
  completedAt?: string;
}

export interface TaskFilters {
  category?: TaskCategory;
  priority?: TaskPriority;
  status?: TaskStatus;
  search?: string;
}
