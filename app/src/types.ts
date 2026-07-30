export type Priority = "low" | "medium" | "high" | "urgent";
export type Recurrence = "none" | "daily" | "weekly" | "monthly";
export type Sort = "manual" | "due" | "priority" | "created" | "alpha";
export type Density = "comfortable" | "compact";

export interface Subtask {
  id: string;
  title: string;
  done: boolean;
}

export interface Task {
  id: string;
  title: string;
  notes: string;
  projectId: string | null;
  priority: Priority;
  tags: string[];
  dueDate: string | null;
  dueTime: string;
  completed: boolean;
  completedAt: string | null;
  recurrence: Recurrence;
  order: number;
  createdAt: string;
  subtasks: Subtask[];
}

export interface Project {
  id: string;
  name: string;
  icon: string;
  gradient: string;
}

export type View =
  | { type: "smart"; key: "all" | "today" | "upcoming" | "overdue" | "completed" }
  | { type: "project"; id: string }
  | { type: "stats" };

export type StatusFilter = "active" | "completed" | "all";
export type DueFilter = "any" | "today" | "week" | "overdue" | "none";

export interface Filters {
  priority: Priority | null;
  tag: string | null;
  due: DueFilter;
  status: StatusFilter;
}

export interface PersistedState {
  tasks: Task[];
  projects: Project[];
  theme: "light" | "dark";
  sort: Sort;
}
