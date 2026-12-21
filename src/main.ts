// ========================================
// Types
// ========================================

type TaskStatus = "todo" | "in-progress" | "completed";
type TaskPriority = "low" | "medium" | "high";
type SortOrder = "default" | "title" | "priority";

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

interface FilterState {
  search: string;
  status: "all" | TaskStatus;
  priority: "all" | TaskPriority;
  sortOrder: SortOrder;
}

// ========================================
// Data
// ========================================

let tasks: Task[] = [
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
    title: "Style CSS task cards",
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

const filters: FilterState = {
  search: "",
  status: "all",
  priority: "all",
  sortOrder: "default",
};

// ========================================
// Application logic
// ========================================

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

function getTasksByStatus(status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}

function getCompletedTasks(): Task[] {
  return getTasksByStatus("completed");
}

function removeTask(taskId: string): void {
  tasks = tasks.filter((task) => task.id !== taskId);
}

function updateTaskStatus(taskId: string, status: TaskStatus): void {
  const target = tasks.find((task) => task.id === taskId);
  if (!target) return;
  target.status = status;
}

function addSpentTime(taskId: string, minutesToAdd: number): void {
  const target = tasks.find((task) => task.id === taskId);
  if (!target) return;
  target.spentMinutes = Math.max(0, target.spentMinutes + minutesToAdd);
}

function searchTasks(taskList: Task[], query: string): Task[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [...taskList];
  return taskList.filter((task) =>
    task.title.toLowerCase().includes(normalized),
  );
}

function sortTasks(taskList: Task[], sortOrder: SortOrder): Task[] {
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

function getVisibleTasks(): Task[] {
  let result = searchTasks(tasks, filters.search);

  if (filters.status !== "all") {
    result = result.filter((task) => task.status === filters.status);
  }

  if (filters.priority !== "all") {
    result = result.filter((task) => task.priority === filters.priority);
  }

  return sortTasks(result, filters.sortOrder);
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
  statusEl.textContent = `Status: ${getStatusLabel(task.status)}`;

  metaEl.append(priorityEl, statusEl);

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

  const dateEl = document.createElement("p");
  dateEl.className = "task-date";
  dateEl.textContent = `Created: ${formatDateYMD(task.createdAt)}`;

  // Controls: status select, +15 min (Extra 6), Delete
  const actionsEl = document.createElement("div");
  actionsEl.className = "task-actions";

  const statusSelect = document.createElement("select");
  statusSelect.className = "task-status-select";
  statusSelect.setAttribute("aria-label", `Change status for ${task.title}`);

  const statusOptions: Array<{ value: TaskStatus; label: string }> = [
    { value: "todo", label: getStatusLabel("todo") },
    { value: "in-progress", label: getStatusLabel("in-progress") },
    { value: "completed", label: getStatusLabel("completed") },
  ];

  for (const optionData of statusOptions) {
    const option = document.createElement("option");
    option.value = optionData.value;
    option.textContent = optionData.label;
    option.selected = task.status === optionData.value;
    statusSelect.append(option);
  }

  statusSelect.addEventListener("change", () => {
    const nextStatus = statusSelect.value as TaskStatus;
    updateTaskStatus(task.id, nextStatus);
    renderApp();
  });

  const addTimeBtn = document.createElement("button");
  addTimeBtn.type = "button";
  addTimeBtn.className = "add-time-btn";
  addTimeBtn.textContent = "+15 min";
  addTimeBtn.addEventListener("click", () => {
    addSpentTime(task.id, 15);
    renderApp();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "delete-task-btn";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => {
    const confirmed = window.confirm(`Delete "${task.title}"?`);
    if (!confirmed) return;
    removeTask(task.id);
    renderApp();
  });

  actionsEl.append(statusSelect, addTimeBtn, deleteBtn);

  card.append(titleEl, descEl, metaEl, timeContainer, dateEl, actionsEl);
  return card;
}

function renderTasks(taskList: Task[] = getVisibleTasks()): void {
  const listEl = document.querySelector<HTMLUListElement>("#task-list");
  const countEl = document.querySelector<HTMLElement>("#task-count");
  const emptyStateEl = document.querySelector<HTMLElement>("#empty-state");

  if (countEl) {
    const count = taskList.length;
    countEl.textContent = `${count} ${count === 1 ? "task" : "tasks"}`;
  }

  if (emptyStateEl) {
    const isEmpty = taskList.length === 0;
    emptyStateEl.hidden = !isEmpty;

    if (isEmpty) {
      emptyStateEl.textContent =
        tasks.length === 0
          ? "No tasks available."
          : "No tasks match your search or filters.";
    }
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

function renderApp(): void {
  renderTasks(getVisibleTasks());
  renderStatistics();
}

// ========================================
// Event handling
// ========================================

function initializeEvents(): void {
  const searchInput = document.querySelector<HTMLInputElement>("#search-input");
  const statusFilter =
    document.querySelector<HTMLSelectElement>("#status-filter");
  const priorityFilter =
    document.querySelector<HTMLSelectElement>("#priority-filter");
  const sortOrderSelect =
    document.querySelector<HTMLSelectElement>("#sort-order");
  const resetBtn =
    document.querySelector<HTMLButtonElement>("#reset-filters-btn");

  searchInput?.addEventListener("input", () => {
    filters.search = searchInput.value;
    renderTasks(getVisibleTasks());
  });

  statusFilter?.addEventListener("change", () => {
    filters.status = statusFilter.value as FilterState["status"];
    renderTasks(getVisibleTasks());
  });

  priorityFilter?.addEventListener("change", () => {
    filters.priority = priorityFilter.value as FilterState["priority"];
    renderTasks(getVisibleTasks());
  });

  sortOrderSelect?.addEventListener("change", () => {
    filters.sortOrder = sortOrderSelect.value as SortOrder;
    renderTasks(getVisibleTasks());
  });

  resetBtn?.addEventListener("click", () => {
    filters.search = "";
    filters.status = "all";
    filters.priority = "all";
    filters.sortOrder = "default";

    if (searchInput) searchInput.value = "";
    if (statusFilter) statusFilter.value = "all";
    if (priorityFilter) priorityFilter.value = "all";
    if (sortOrderSelect) sortOrderSelect.value = "default";

    renderTasks(getVisibleTasks());
  });
}

// ========================================
// Application
// ========================================

initializeEvents();
renderApp();
