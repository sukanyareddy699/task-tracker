/* Day 1 Mondag */
console.log("Welcome to Task Tracker!");
console.log("Version 1.0.0");
console.log("Application started");
console.log("Hello World");
console.log("Hello World");

let purpose: string = "Learn TypeScript";

console.log(purpose);
purpose = "42";
/*taskTitle = 42;*/

/* Day 2 Tisdag */

const appName = "Task Tracker";
const appVersion = "1.0.0";
const taskTitle = "Learn Typescript";
const taskDescription = "Practice TypeScript fundamentals";
let priority: number = 3;
const estimatedMinutes = 60;
let spentMinutes = 75;
let isCompleted = true; //false;

// const remainingMinutes = estimatedMinutes - spentMinutes;

const remainingMinutes = Math.max(0, estimatedMinutes - spentMinutes);

console.log(`Remaining time: ${remainingMinutes} minutes`);

const percentageSpent = (spentMinutes / estimatedMinutes) * 100;

console.log(`Time spent: ${percentageSpent}%`);

let priorityLabel = "";

switch (priority) {
  case 1:
    priorityLabel = "Low";
    break;
  case 2:
    priorityLabel = "Medium";
    break;
  case 3:
    priorityLabel = "High";
    break;
  default:
    priorityLabel = "Unknown";
}

console.log(`Priority: ${priorityLabel}`);

const status = isCompleted ? "Completed" : "Not completed";

console.log(`Status: ${status}`);

const displayTitle = taskTitle || "Untitled task";
const displayDescription = taskDescription || "No description provided";

console.log(`Task: ${displayTitle}`);
console.log(`Description: ${displayDescription}`);

const exceededMinutes = Math.max(0, spentMinutes - estimatedMinutes);

console.log(`Exceeded time: ${exceededMinutes} minutes`);

if (priority === 3 && !isCompleted) {
  console.log("Warning: This task has high priority!");
}

if (spentMinutes > estimatedMinutes) {
  console.log("Warning: Estimated time exceeded!");
}

if (spentMinutes === estimatedMinutes && !isCompleted) {
  console.log("Warning: No estimated time remaining!");
}

if (isCompleted) {
  console.log("Great job! This task is completed.");
}

console.log(`
========== ${appName} ==========
Version: ${appVersion}
================================
Task: ${displayTitle}
Description: ${displayDescription}

Priority: ${priorityLabel}
Status: ${status}

----------------------------------
        Time information 
-----------------------------------

Estimated time: ${estimatedMinutes} minutes
Time spent: ${spentMinutes} minutes
Remaining time: ${remainingMinutes} minutes
Exceeded time: ${exceededMinutes} minutes
Time spent: ${percentageSpent}%

================================

`);

/* // day 3  -1
const tasks: string[] = [
  "Learn TypeScript",
  "Practice CSS",
  "Learn Git",
  "Update portfolio",
  "Read documentation",
];
console.log(tasks);
console.log(`------------------------------------------`);
// 2
const newTask: string = "Learn React";
if (tasks.includes(newTask)) {
  console.log("Task already exists!");
} else {
  tasks.push(newTask);
  console.log(`Task added: ${newTask}`);
}
console.log(`------------------------------------------`);
// 3
const taskToRemove: string = "Practice CSS";
const index = tasks.indexOf(taskToRemove);
if (index != -1) {
  tasks.splice(index, 1);
  console.log("Task removed: Practice CSS");
} else {
  console.log("Task not found!");
}

console.log(`------------------------------------------`);
//4
const searchTask: string = "Learn Git";
const searchTask1: string = "Learn Python";
if (tasks.includes(searchTask)) {
  console.log(`Search: ${searchTask}`);
  console.log(`Result: Task found!`);
} else {
  console.log(`Result: Task not found!`);
}

console.log(`------------------------------------------`);
//5
const TaskTracker: string[] = [
  " Learn TypeScript",
  " Learn Git",
  " Update portfolio",
  " Read documentation",
  " Learn React",
];

console.log(TaskTracker);
console.log(`------------------------------------------`);

//6
console.log(`
=======================
             TASK TRACKER
=======================
`);
for (let i = 0; i < tasks.length; i++) {
  console.log(`${i + 1}. ${tasks[i]}`);
}
console.log(`--------------------------------------
Total tasks: ${tasks.length}
==========================`);

//7
console.log(`
=======================
    TASK TRACKER
=======================
`);
if (tasks.length > 0) {
  for (let i = 0; i < tasks.length; i++) {
    console.log(`${i + 1}. ${tasks[i]}`);
  }
} else {
  console.log(`No tasks available.`);
}
console.log(`
----------------------------
Total tasks: ${tasks.length}
==========================`);

//8
const backupTasks = [...tasks];
backupTasks.push("Learn Python");
console.log(`Original task: ${tasks}`);
console.log(`Backup task: ${backupTasks}`);
console.log(`--------------------extra task----------------------`);
//extra task
const newTask1: string = "Learn React";
if (newTask1.trim() === "") {
  console.log(`Task cannot be empty!`);
} else {
  tasks.push(newTask1);
  console.log(`Task added successfully!`);
}
console.log(`-----------------------2-------------------`);
//Extra Challenge 2 – Display tasks in reverse order
for (let i = tasks.length - 1; i >= 0; i--) {
  console.log(tasks[i]);
}
console.log(`---------------------3---------------------`);
//Extra Challenge 3 – Skip empty strings

for (const task of tasks) {
  if (task.trim() == "") {
    continue;
  }
  console.log(task);
}
console.log(`---------------------4---------------------`);
//Extra Challenge 4 – Display the first three tasks
const firstThreeTasks = tasks.slice(0, 3);
console.log(firstThreeTasks);
console.log(`---------------------5---------------------`);
//Extra Challenge 5 – Display the first and last task
if (tasks.length === 0) {
  console.log("No tasks available.");
} else {
  console.log(tasks[0]);
  console.log(tasks[tasks.length - 1]);
} */

// Day 4
/*const students: string[] = [
  "Anna",
  "John",
  "Maria",
  "David"
];
students.foreach((student:string)=>{
  console.log(`student:${student}`)
});*/
/* console.log(`--------------day 4----------------------`);

// Challenge 1: Convert task titles to uppercase
function getTaskTitles(): string[] {
  return tasks.map((task) => task.toUpperCase());
}
console.log(getTaskTitles());
// Challenge 2: Get the length of each task title
function getTaskTitleLengths(): number[] {
  return tasks.map((task) => task.length);
}
console.log(getTaskTitleLengths());
// Challenge 3: Check if there are long tasks
function hasLongTasks(length: number): boolean {
  return tasks.some((task) => task.length > length);
}
console.log(hasLongTasks(20));
// Challenge 4: Calculate total characters
function getTotalCharacters(): number {
  return tasks.reduce((total, task) => total + task.length, 0);
}
console.log(getTotalCharacters());
// Challenge 5: Check tasks without case sensitivity
function taskExists(title: string): boolean {
  return tasks.some((task) => task.toLowerCase() === title.toLowerCase());
}
console.log(taskExists("Learn TypeScript"));
console.log(taskExists("learn typescript"));
console.log(taskExists("LEARN TYPESCRIPT")); */
// ========================================
// Test Extra Challenges
// ========================================

/* console.log("Uppercase tasks:", getTaskTitles());

console.log("Task title lengths:", getTaskTitleLengths());

console.log("Has long tasks:", hasLongTasks(20));

console.log("Total characters:", getTotalCharacters());

console.log("Task exists:", taskExists("learn typescript"));


 */
// ========================================
// Types
// ========================================

type TaskStatus = "todo" | "in-progress" | "completed";
type TaskPriority = "low" | "medium" | "high";

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAt: Date | string;
}

// ========================================
// Data
// ========================================

const tasks: Task[] = [
  {
    id: "task-1",
    title: "Learn TypeScript DOM types",
    description: "Practice narrowing HTMLElement and HTMLProgressElement.",
    priority: "high",
    status: "completed",
    estimatedMinutes: 90,
    spentMinutes: 60,
    createdAt: "2026-12-10",
  },
  {
    id: "task-2",
    title: "Style task cards",
    description: "Check spacing and responsive layout.",
    priority: "medium",
    status: "completed",
    estimatedMinutes: 60,
    spentMinutes: 75,
    createdAt: "2026-12-12",
  },
  {
    id: "task-3",
    title: "Review accessibility labels",
    priority: "low",
    status: "in-progress",
    estimatedMinutes: 45,
    spentMinutes: 20,
    createdAt: "2026-12-14",
  },
  {
    id: "task-4",
    title: "Prepare demo notes",
    description: "Outline key takeaways for the next lecture.",
    priority: "medium",
    status: "todo",
    estimatedMinutes: 30,
    spentMinutes: 0,
    createdAt: "2026-12-15",
  },
];

// ========================================
// Application logic
// ========================================

function getTasksByStatus(status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}

function getCompletedTasks(): Task[] {
  return getTasksByStatus("completed");
}

function getPendingTasks(): Task[] {
  return tasks.filter((task) => task.status !== "completed");
}

function getSortedTasks(taskList: Task[] = tasks): Task[] {
  const priorityRank: Record<TaskPriority, number> = {
    high: 0,
    medium: 1,
    low: 2,
  };
  return [...taskList].sort(
    (a, b) => priorityRank[a.priority] - priorityRank[b.priority],
  );
}

function searchTasks(query: string): Task[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [...tasks];
  return tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(normalized) ||
      (task.description?.toLowerCase().includes(normalized) ?? false),
  );
}

function formatDateYMD(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toISOString().slice(0, 10);
}

// ========================================
// Rendering
// ========================================

function setElementText(selector: string, text: string): void {
  const element = document.querySelector<HTMLElement>(selector);
  if (!element) return;
  element.textContent = text;
}

function createTaskCard(task: Task): HTMLLIElement {
  const card = document.createElement("li");
  card.className = "task-card";
  card.dataset.taskId = task.id;

  const titleEl = document.createElement("h3");
  titleEl.className = "task-title";
  titleEl.textContent = task.title;

  const descEl = document.createElement("p");
  descEl.className = "task-description";
  descEl.textContent = task.description?.trim()
    ? task.description
    : "No description provided";

  const metaEl = document.createElement("div");
  metaEl.className = "task-meta";

  const priorityEl = document.createElement("span");
  priorityEl.className = `task-priority priority-${task.priority}`;
  priorityEl.textContent = `Priority: ${task.priority}`;

  const statusEl = document.createElement("span");
  statusEl.className = `task-status status-${task.status}`;
  statusEl.textContent = `Status: ${task.status}`;

  metaEl.append(priorityEl, statusEl);

  // Tidsinformation (Avsnitt 3)
  const timeContainer = document.createElement("div");
  timeContainer.className = "task-time";

  const estimated = Math.max(0, task.estimatedMinutes);
  const spent = Math.max(0, task.spentMinutes);
  const remaining = Math.max(0, estimated - spent);
  const exceeded = Math.max(0, spent - estimated);

  const estimatedEl = document.createElement("span");
  estimatedEl.textContent = `Estimated: ${estimated} min`;

  const spentEl = document.createElement("span");
  spentEl.textContent = `Spent: ${spent} min`;

  const remainingEl = document.createElement("span");
  remainingEl.textContent = `Remaining: ${remaining} min`;

  timeContainer.append(estimatedEl, spentEl, remainingEl);

  if (exceeded > 0) {
    const exceededEl = document.createElement("span");
    exceededEl.className = "time-exceeded";
    exceededEl.textContent = `Exceeded: ${exceeded} min`;
    timeContainer.append(exceededEl);
  }

  // Skapandedatum (Extra 3)
  const dateEl = document.createElement("p");
  dateEl.className = "task-date";
  dateEl.textContent = `Created: ${formatDateYMD(task.createdAt)}`;

  card.append(titleEl, descEl, metaEl, timeContainer, dateEl);
  return card;
}

function renderTasks(taskList: Task[] = tasks): void {
  const listEl = document.querySelector<HTMLUListElement>("#task-list");
  const countEl = document.querySelector<HTMLElement>("#task-count");
  const emptyStateEl = document.querySelector<HTMLElement>("#empty-state");

  if (countEl) {
    const count = taskList.length;
    countEl.textContent = `${count} ${count === 1 ? "task" : "tasks"}`;
  }

  if (emptyStateEl) {
    emptyStateEl.hidden = taskList.length > 0;
  }

  if (!listEl) return;

  const cards = taskList.map((task) => createTaskCard(task));
  listEl.replaceChildren(...cards);
}

function renderStatistics(): void {
  const totalTasks = tasks.length;
  const todoTasks = getTasksByStatus("todo").length;
  const inProgressTasks = getTasksByStatus("in-progress").length;
  const completedTasks = getCompletedTasks().length;

  setElementText("#total-tasks", String(totalTasks));
  setElementText("#todo-tasks", String(todoTasks));
  setElementText("#in-progress-tasks", String(inProgressTasks));
  setElementText("#completed-tasks", String(completedTasks));

  // Extra 1 & Extra 2: Completion rate + progress bar
  const completionRate =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  setElementText("#completion-rate", `${completionRate}%`);

  const progressEl = document.querySelector<HTMLProgressElement>(
    "#completion-progress",
  );
  if (progressEl) {
    progressEl.value = completionRate;
    progressEl.textContent = `${completionRate}%`;
  }
}

// ========================================
// Application
// ========================================

renderTasks();
renderStatistics();
