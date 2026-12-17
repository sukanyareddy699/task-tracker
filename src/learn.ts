// ========================================
// Types
// ========================================

type Task = {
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

// ========================================
// Data
// ========================================

const tasks: Task[] = [];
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

console.log(tasks);

function addTask(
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
}
showTasks();

const createdTask = addTask("Learn JavaScript", 2, 45, "Practice functions");

console.log("Created task:", createdTask);
console.log("All tasks:", tasks);

const invalidTask = addTask("", 2, 45);

console.log("Invalid task:", invalidTask);
