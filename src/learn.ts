// ========================================
// Types
// ========================================

/* type Task = {
  id: string;
  title: string;
  description?: string;
  priority: number;
  isCompleted: boolean;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAt: string;
};

const task: Task = {
  id: "123",
  title: "Learn TypeScript",
  description: "Practice objects",
  priority: 3,
  isCompleted: false,
  estimatedMinutes: 60,
  spentMinutes: 0,
  createdAt: new Date().toISOString(),
};
 */
// ========================================
// Data
// ========================================

//const tasks: Task[] = [];
/* tasks.push({
  id: "1",
  title: "Learn TypeScript",
  description: "Practice objects",
  priority: 3,
  isCompleted: false,
  estimatedMinutes: 60,
  spentMinutes: 0,
  createdAt: new Date().toISOString(),
}); */

//console.log(tasks);

/* function addTask(
  title: string,
  priority: number,
  estimatedMinutes: number,
  description?: string,
): Task | undefined {
  if (title.trim() === "") {
    console.log("Error: Title cannot be empty.");
    return undefined;
  }
  if (![1, 2, 3].includes(priority)) {
    console.log("Error: Priority must be 1, 2 or 3.");
    return undefined;
  }
  if (!Number.isFinite(estimatedMinutes) || estimatedMinutes <= 0) {
    console.log("Error: Estimated time must be greater than 0.");
    return undefined;
  }

  const newTask: Task = {
    id: crypto.randomUUID(),
    title: title.trim(),
    description: description,
    priority: priority,
    isCompleted: false,
    estimatedMinutes: estimatedMinutes,
    spentMinutes: 0,
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  return newTask;
}
function showTasks(): void {
  if (tasks.length === 0) {
    console.log("No tasks available.");
    return;
  }

  console.log("===== TASK LIST =====");

  for (const task of tasks) {
    console.log("--------------------");
    console.log("ID:", task.id);
    console.log("Title:", task.title);
    console.log("Priority:", task.priority);
    console.log("Completed:", task.isCompleted);
    console.log("Estimated minutes:", task.estimatedMinutes);
  }
} */
//showTasks();

/* const createdTask = addTask("Learn JavaScript", 2, 45, "Practice functions");

console.log("Created task:", createdTask);
console.log("All tasks:", tasks);

const invalidTask = addTask("", 2, 45);

console.log("Invalid task:", invalidTask); */

// monday day 6

// ========================================
// Types
// ========================================

type Priority = "low" | "medium" | "high";

type TaskStatus = "todo" | "in-progress" | "completed";

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: TaskStatus;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAt: string;
}

// ========================================
// Data
// ========================================

const tasks: Task[] = [];

// ========================================
// Functions
// ========================================

// Validate task information
function validateTask(title: string, estimatedMinutes: number): boolean {
  if (title.trim() === "") {
    console.log("Error: Title cannot be empty.");
    return false;
  }

  if (!Number.isFinite(estimatedMinutes) || estimatedMinutes <= 0) {
    console.log("Error: Estimated time must be greater than zero.");
    return false;
  }

  return true;
}

// Find task by ID
function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}

// Create task
function addTask(
  title: string,
  priority: Priority,
  estimatedMinutes: number,
  description?: string,
): Task | undefined {
  if (!validateTask(title, estimatedMinutes)) {
    return undefined;
  }

  const newTask: Task = {
    id: crypto.randomUUID(),
    title: title.trim(),
    description: description?.trim() || undefined,
    priority,
    status: "todo",
    estimatedMinutes,
    spentMinutes: 0,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);

  console.log("Task created successfully.");

  return newTask;
}

// Update task
function updateTask(
  id: string,
  title: string,
  priority: Priority,
  estimatedMinutes: number,
  description?: string,
): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Error: Task not found.");
    return;
  }

  if (!validateTask(title, estimatedMinutes)) {
    return;
  }

  task.title = title.trim();
  task.priority = priority;
  task.estimatedMinutes = estimatedMinutes;
  task.description = description?.trim() || undefined;

  console.log("Task updated successfully.");
}

// Delete task
function deleteTask(id: string): void {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    console.log("Error: Task not found.");
    return;
  }

  tasks.splice(index, 1);
  console.log("Task deleted successfully.");
}

// Update task status
function updateTaskStatus(id: string, status: TaskStatus): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Error: Task not found.");
    return;
  }

  task.status = status;

  console.log("Task status updated to:", status);
}

// Filter by status
function getTasksByStatus(status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}

// Get completed tasks
function getCompletedTasks(): Task[] {
  return getTasksByStatus("completed");
}

// Get pending tasks
function getPendingTasks(): Task[] {
  return tasks.filter((task) => task.status !== "completed");
}

// Search tasks
function searchTasks(searchTerm: string): Task[] {
  const term = searchTerm.trim().toLowerCase();

  if (term === "") {
    return [];
  }

  return tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(term) ||
      (task.description?.toLowerCase().includes(term) ?? false),
  );
}

// Register spent time
function registerTime(id: string, minutes: number): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Error: Task not found.");
    return;
  }

  if (!Number.isFinite(minutes) || minutes <= 0) {
    console.log("Error: Time must be greater than zero.");
    return;
  }

  task.spentMinutes += minutes;

  console.log("Time registered successfully.");
}

// Get priority label
function getPriorityLabel(priority: Priority): string {
  switch (priority) {
    case "low":
      return "Low";
    case "medium":
      return "Medium";
    case "high":
      return "High";
  }
}

// Get status label
function getStatusLabel(status: TaskStatus): string {
  switch (status) {
    case "todo":
      return "To do";
    case "in-progress":
      return "In progress";
    case "completed":
      return "Completed";
  }
}

// Sort tasks by title
function getTasksSortedByTitle(): Task[] {
  return [...tasks].sort((a, b) => a.title.localeCompare(b.title));
}

// Display tasks
function displayTasks(taskList: Task[] = tasks): void {
  console.log("================================");
  console.log("          TASK TRACKER");
  console.log("================================");

  if (taskList.length === 0) {
    console.log("No tasks available.");
    console.log("Total tasks: 0");
    return;
  }

  for (const [index, task] of taskList.entries()) {
    const displayDescription = task.description ?? "No description provided";

    const remainingMinutes = Math.max(
      task.estimatedMinutes - task.spentMinutes,
      0,
    );

    const exceededMinutes = Math.max(
      task.spentMinutes - task.estimatedMinutes,
      0,
    );

    console.log(`\n${index + 1}. ${task.title}`);
    console.log("--------------------------------");
    console.log("ID:", task.id);
    console.log("Description:", displayDescription);
    console.log("Priority:", getPriorityLabel(task.priority));
    console.log("Status:", getStatusLabel(task.status));
    console.log("Estimated time:", task.estimatedMinutes, "minutes");
    console.log("Spent time:", task.spentMinutes, "minutes");
    console.log("Remaining time:", remainingMinutes, "minutes");
    console.log("Exceeded time:", exceededMinutes, "minutes");
    console.log("Created:", new Date(task.createdAt).toLocaleDateString());
  }

  console.log("\n================================");
  console.log("Total tasks:", taskList.length);
  console.log("================================");
}

// Display statistics
function displayStatistics(): void {
  const totalTasks = tasks.length;
  const completedTasks = getCompletedTasks().length;
  const pendingTasks = getPendingTasks().length;

  const completionRate =
    totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

  console.log("================================");
  console.log("           STATISTICS");
  console.log("================================");
  console.log("Total tasks:", totalTasks);
  console.log("To do:", getTasksByStatus("todo").length);
  console.log("In progress:", getTasksByStatus("in-progress").length);
  console.log("Completed:", completedTasks);
  console.log("Pending:", pendingTasks);
  console.log("Completion rate:", completionRate.toFixed(1) + "%");
  console.log("================================");
}

// Create backup
function createBackup(): string {
  const backup = JSON.stringify(tasks, null, 2);

  console.log("Backup created:");
  console.log(backup);

  return backup;
}

// ========================================
// Application
// ========================================

// Create tasks
const firstTask = addTask(
  "Learn TypeScript",
  "high",
  60,
  "Practice TypeScript fundamentals",
);

const secondTask = addTask("Practice CSS", "medium", 45);

const thirdTask = addTask("Learn Git", "low", 30);

// Test invalid task
addTask("", "low", 30);

// Update task
if (secondTask) {
  updateTask(
    secondTask.id,
    "Practice modern CSS",
    "high",
    90,
    "Practice Flexbox and Grid",
  );
}

// Update statuses
if (firstTask) {
  updateTaskStatus(firstTask.id, "in-progress");
}

if (secondTask) {
  updateTaskStatus(secondTask.id, "completed");
}

// Register time
if (firstTask) {
  registerTime(firstTask.id, 30);
}

// Display all tasks
displayTasks();

// Search
console.log("Search results:");
console.log(searchTasks("TypeScript"));

// Filter
console.log("To do tasks:", getTasksByStatus("todo"));
console.log("In progress tasks:", getTasksByStatus("in-progress"));
console.log("Completed tasks:", getCompletedTasks());
console.log("Pending tasks:", getPendingTasks());

// Sort
console.log("Sorted tasks:", getTasksSortedByTitle());

// Statistics
displayStatistics();

// Backup
createBackup();

// Test finding a task
if (firstTask) {
  console.log("Found task:", getTaskById(firstTask.id));
}
