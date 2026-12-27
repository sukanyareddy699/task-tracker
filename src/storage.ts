import type { Task } from "./types.js";

const STORAGE_KEY = "task-tracker-tasks";

export function saveTasks(tasks: Task[]): boolean {
  try {
    const json = JSON.stringify(tasks);
    localStorage.setItem(STORAGE_KEY, json);
    return true;
  } catch (error) {
    console.error("Failed to save tasks:", error);
    return false;
  }
}

export function loadTasks(): Task[] {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY);

    if (storedTasks === null) {
      return [];
    }

    const parsedTasks: unknown = JSON.parse(storedTasks);

    if (!Array.isArray(parsedTasks)) {
      throw new Error("Stored tasks must be an array");
    }

    return parsedTasks as Task[];
  } catch (error) {
    console.error("Failed to load tasks:", error);
    return [];
  }
}
