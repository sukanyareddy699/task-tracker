import type { Task } from "./types.js";

export async function fetchExampleTasks(): Promise<Task[]> {
  const response = await fetch("./data/example-tasks.json");
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Invalid task data");
  }

  return data as Task[];
}
