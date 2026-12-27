import type {
  Task,
  TaskStatus,
  TaskPriority,
  SortOrder,
  FilterState,
} from "./types.js";

import { saveTasks } from "./storage.js";

const tasks: Task[] = [];

const filters: FilterState = {
  search: "",
  status: "all",
  priority: "all",
  sortOrder: "default",
};

export function getTasks(): Task[] {
  return tasks;
}

export function initializeTasks(initialTasks: Task[]): void {
  tasks.length = 0;
  tasks.push(...initialTasks);
}

export function getStatusLabel(status: TaskStatus): string {
  switch (status) {
    case "todo":
      return "To do";
    case "in-progress":
      return "In progress";
    case "completed":
      return "Completed";
  }
}

export function getTasksByStatus(status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}

export function getCompletedTasks(): Task[] {
  return getTasksByStatus("completed");
}

export function addTask(
  title: string,
  description: string,
  priority: TaskPriority,
  estimatedMinutes: number,
): void {
  const newTask: Task = {
    id: crypto.randomUUID(),
    title,
    description: description || undefined,
    priority,
    status: "todo",
    estimatedMinutes,
    spentMinutes: 0,
    createdAt: new Date(),
  };

  tasks.push(newTask);
  saveTasks(tasks);
}

export function updateTask(
  taskId: string,
  title: string,
  description: string,
  priority: TaskPriority,
  estimatedMinutes: number,
): void {
  const task = tasks.find((task) => task.id === taskId);

  if (!task) return;

  task.title = title;
  task.description = description || undefined;
  task.priority = priority;
  task.estimatedMinutes = estimatedMinutes;

  saveTasks(tasks);
}

export function removeTask(taskId: string): void {
  const taskExists = tasks.some((task) => task.id === taskId);

  if (!taskExists) return;

  const updatedTasks = tasks.filter((task) => task.id !== taskId);

  tasks.splice(0, tasks.length, ...updatedTasks);

  saveTasks(tasks);
}

export function updateTaskStatus(taskId: string, status: TaskStatus): void {
  const target = tasks.find((task) => task.id === taskId);

  if (!target) return;

  target.status = status;
  saveTasks(tasks);
}

export function addSpentTime(taskId: string, minutesToAdd: number): void {
  const target = tasks.find((task) => task.id === taskId);

  if (!target) return;

  target.spentMinutes = Math.max(0, target.spentMinutes + minutesToAdd);

  saveTasks(tasks);
}

export function searchTasks(taskList: Task[], query: string): Task[] {
  const normalized = query.trim().toLowerCase();

  if (!normalized) return [...taskList];

  return taskList.filter((task) =>
    task.title.toLowerCase().includes(normalized),
  );
}

export function sortTasks(taskList: Task[], sortOrder: SortOrder): Task[] {
  if (sortOrder === "title") {
    return [...taskList].sort((a, b) => a.title.localeCompare(b.title));
  }

  if (sortOrder === "priority") {
    const rank: Record<TaskPriority, number> = {
      high: 0,
      medium: 1,
      low: 2,
    };

    return [...taskList].sort((a, b) => rank[a.priority] - rank[b.priority]);
  }

  return [...taskList];
}

export function getVisibleTasks(): Task[] {
  let result = searchTasks(tasks, filters.search);

  if (filters.status !== "all") {
    result = result.filter((task) => task.status === filters.status);
  }

  if (filters.priority !== "all") {
    result = result.filter((task) => task.priority === filters.priority);
  }

  return sortTasks(result, filters.sortOrder);
}

export function setSearchFilter(search: string): void {
  filters.search = search;
}

export function setStatusFilter(status: FilterState["status"]): void {
  filters.status = status;
}

export function setPriorityFilter(priority: FilterState["priority"]): void {
  filters.priority = priority;
}

export function setSortOrder(sortOrder: SortOrder): void {
  filters.sortOrder = sortOrder;
}

export function resetFilters(): void {
  filters.search = "";
  filters.status = "all";
  filters.priority = "all";
  filters.sortOrder = "default";
}

export function validateTask(
  title: string,
  estimatedMinutes: number,
): string | null {
  if (!title.trim()) {
    return "Please enter a task title.";
  }

  if (
    !Number.isFinite(estimatedMinutes) ||
    estimatedMinutes <= 0 ||
    !Number.isInteger(estimatedMinutes)
  ) {
    return "Please enter a valid whole number of minutes greater than zero.";
  }

  return null;
}
