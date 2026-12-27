import type { SortOrder, TaskPriority, FilterState } from "./types.js";

import {
  addTask,
  updateTask,
  setSearchFilter,
  setStatusFilter,
  setPriorityFilter,
  setSortOrder,
  resetFilters,
  validateTask,
  getVisibleTasks,
} from "./tasks.js";

import {
  closeTaskForm,
  openTaskForm,
  getEditingTaskId,
  showFormError,
  renderApp,
  renderTasks,
} from "./render.js";

function initializeFilterEvents(): void {
  const searchInput = document.querySelector<HTMLInputElement>("#task-search");

  const statusFilter =
    document.querySelector<HTMLSelectElement>("#status-filter");

  const priorityFilter =
    document.querySelector<HTMLSelectElement>("#priority-filter");

  const sortOrderSelect =
    document.querySelector<HTMLSelectElement>("#sort-order");

  const resetBtn =
    document.querySelector<HTMLButtonElement>("#reset-filters-btn");

  searchInput?.addEventListener("input", () => {
    setSearchFilter(searchInput.value);
    renderTasks(getVisibleTasks());
  });

  statusFilter?.addEventListener("change", () => {
    setStatusFilter(statusFilter.value as FilterState["status"]);
    renderTasks(getVisibleTasks());
  });

  priorityFilter?.addEventListener("change", () => {
    setPriorityFilter(priorityFilter.value as FilterState["priority"]);
    renderTasks(getVisibleTasks());
  });

  sortOrderSelect?.addEventListener("change", () => {
    setSortOrder(sortOrderSelect.value as SortOrder);
    renderTasks(getVisibleTasks());
  });

  resetBtn?.addEventListener("click", () => {
    resetFilters();

    if (searchInput) searchInput.value = "";
    if (statusFilter) statusFilter.value = "all";
    if (priorityFilter) priorityFilter.value = "all";
    if (sortOrderSelect) sortOrderSelect.value = "default";

    renderTasks(getVisibleTasks());
  });
}

function initializeFormEvents(): void {
  const newTaskButton =
    document.querySelector<HTMLButtonElement>("#new-task-button");

  const cancelTaskButton = document.querySelector<HTMLButtonElement>(
    "#cancel-task-button",
  );

  const titleInput = document.querySelector<HTMLInputElement>("#task-title");

  const taskForm = document.querySelector<HTMLFormElement>("#task-form");

  const descriptionInput =
    document.querySelector<HTMLTextAreaElement>("#task-description");

  const priorityInput =
    document.querySelector<HTMLSelectElement>("#task-priority");

  const estimatedInput = document.querySelector<HTMLInputElement>(
    "#task-estimated-minutes",
  );

  cancelTaskButton?.addEventListener("click", () => {
    closeTaskForm();
  });

  newTaskButton?.addEventListener("click", () => {
    closeTaskForm();
    openTaskForm();
    titleInput?.focus();
  });

  taskForm?.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();

    showFormError("");

    const title = titleInput?.value.trim() ?? "";
    const description = descriptionInput?.value.trim() ?? "";

    const priority = priorityInput?.value;

    const estimatedMinutes = estimatedInput?.valueAsNumber ?? NaN;

    if (priority !== "low" && priority !== "medium" && priority !== "high") {
      return;
    }

    const error = validateTask(title, estimatedMinutes);

    if (error !== null) {
      showFormError(error);
      return;
    }

    const editingTaskId = getEditingTaskId();

    if (editingTaskId === null) {
      addTask(title, description, priority as TaskPriority, estimatedMinutes);
    } else {
      updateTask(
        editingTaskId,
        title,
        description,
        priority as TaskPriority,
        estimatedMinutes,
      );
    }

    closeTaskForm();
    renderApp();
  });
}

export function initializeEvents(): void {
  initializeFilterEvents();
  initializeFormEvents();
}
