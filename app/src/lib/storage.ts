import type { PersistedState, Sort, Task, Project } from "../types";
import { seedProjects, seedTasks } from "./todo";

export const STORAGE_KEY = "loksewa-todo-app-v1";

export interface InitialState {
  tasks: Task[];
  projects: Project[];
  theme: "light" | "dark";
  sort: Sort;
}

export function loadInitialState(): InitialState {
  let saved: Partial<PersistedState> | null = null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) saved = JSON.parse(raw);
  } catch {
    saved = null;
  }
  let prefersDark = false;
  try {
    prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  } catch {
    /* ignore */
  }
  if (saved && Array.isArray(saved.tasks) && Array.isArray(saved.projects)) {
    return {
      tasks: saved.tasks,
      projects: saved.projects.map((p) => ({
        ...p,
        gradient: p.gradient.replace(/^var\(--grad-(.+)\)$/, "$1"),
      })),
      theme: saved.theme || (prefersDark ? "dark" : "light"),
      sort: saved.sort || "manual",
    };
  }
  return {
    tasks: seedTasks(),
    projects: seedProjects(),
    theme: prefersDark ? "dark" : "light",
    sort: "manual",
  };
}

export function persistState(state: PersistedState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore quota / privacy errors, matching the prototype */
  }
}
