export type TaskStatus = "todo" | "in-progress" | "completed";

export type TaskPriority = "low" | "medium" | "high";

export type SortOrder = "default" | "title" | "priority";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAt: Date | string;
}

export interface FilterState {
  search: string;
  status: "all" | TaskStatus;
  priority: "all" | TaskPriority;
  sortOrder: SortOrder;
}
