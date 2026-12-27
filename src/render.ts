import type { Task, TaskStatus } from "./types.js";

import {
  getTasks,
  getTasksByStatus,
  getCompletedTasks,
  getStatusLabel,
  getVisibleTasks,
  updateTaskStatus,
  addSpentTime,
  removeTask,
} from "./tasks.js";

import { addTask, updateTask } from "./tasks.js";

let editingTaskId: string | null = null;

export function getEditingTaskId(): string | null {
  return editingTaskId;
}

function formatDateYMD(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toISOString().slice(0, 10);
}

export function showFormError(message: string): void {
  const formError = document.querySelector<HTMLElement>("#form-error");

  if (!formError) return;

  formError.textContent = message;
}

export function closeTaskForm(): void {
  const taskForm = document.querySelector<HTMLFormElement>("#task-form");

  const taskFormSection =
    document.querySelector<HTMLElement>("#task-form-section");

  taskForm?.reset();
  showFormError("");

  editingTaskId = null;

  if (taskFormSection) {
    taskFormSection.hidden = true;
  }
}

export function openTaskForm(task?: Task): void {
  const taskFormSection =
    document.querySelector<HTMLElement>("#task-form-section");

  const formHeading = document.querySelector<HTMLElement>("#form-heading");

  if (!taskFormSection) return;

  taskFormSection.hidden = false;

  if (task) {
    editingTaskId = task.id;

    const titleInput = document.querySelector<HTMLInputElement>("#task-title");

    const descriptionInput =
      document.querySelector<HTMLTextAreaElement>("#task-description");

    const priorityInput =
      document.querySelector<HTMLSelectElement>("#task-priority");

    const estimatedInput = document.querySelector<HTMLInputElement>(
      "#task-estimated-minutes",
    );

    if (formHeading) {
      formHeading.textContent = "Edit task";
    }

    if (titleInput) {
      titleInput.value = task.title;
    }

    if (descriptionInput) {
      descriptionInput.value = task.description ?? "";
    }

    if (priorityInput) {
      priorityInput.value = task.priority;
    }

    if (estimatedInput) {
      estimatedInput.value = String(task.estimatedMinutes);
    }
  } else {
    editingTaskId = null;

    if (formHeading) {
      formHeading.textContent = "New task";
    }
  }
}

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

  const actionsEl = document.createElement("div");
  actionsEl.className = "task-actions";

  const statusSelect = document.createElement("select");
  statusSelect.className = "task-status-select";
  statusSelect.setAttribute("aria-label", `Change status for ${task.title}`);

  const statusOptions: Array<{
    value: TaskStatus;
    label: string;
  }> = [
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

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "edit-task-btn";
  editBtn.textContent = "Edit";

  editBtn.addEventListener("click", () => {
    openTaskForm(task);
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

  actionsEl.append(statusSelect, addTimeBtn, editBtn, deleteBtn);

  card.append(titleEl, descEl, metaEl, timeContainer, dateEl, actionsEl);

  return card;
}

export function renderTasks(taskList: Task[] = getVisibleTasks()): void {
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
        getTasks().length === 0
          ? "No tasks available."
          : "No tasks match your search or filters.";
    }
  }

  if (!listEl) return;

  const cards = taskList.map((task) => createTaskCard(task));

  listEl.replaceChildren(...cards);
}

function renderStatistics(): void {
  const totalTasks = getTasks().length;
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

export function renderApp(): void {
  renderTasks(getVisibleTasks());
  renderStatistics();
}
