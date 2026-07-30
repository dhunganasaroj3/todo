import type {
  DueFilter,
  Filters,
  Priority,
  Project,
  Recurrence,
  Sort,
  Task,
  View,
} from "../types";

// ---- id + date helpers (ported verbatim from the prototype) ----

export function uid(prefix?: string): string {
  return (prefix || "t") + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function todayStr(): string {
  const d = new Date();
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
}

export function addDaysStr(dateStr: string, days: number): string {
  const d = new Date(dateStr + "T00:00:00");
  d.setDate(d.getDate() + days);
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
}

export function addMonthsStr(dateStr: string, months: number): string {
  const d = new Date(dateStr + "T00:00:00");
  const targetMonth = d.getMonth() + months;
  const lastDayOfTargetMonth = new Date(d.getFullYear(), targetMonth + 1, 0).getDate();
  d.setMonth(targetMonth, Math.min(d.getDate(), lastDayOfTargetMonth));
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
}

export function computeNextDue(dateStr: string, freq: Recurrence): string {
  if (freq === "daily") return addDaysStr(dateStr, 1);
  if (freq === "weekly") return addDaysStr(dateStr, 7);
  if (freq === "monthly") return addMonthsStr(dateStr, 1);
  return dateStr;
}

export function formatDueLabel(dueDate: string | null, dueTime: string): string | null {
  if (!dueDate) return null;
  const today = todayStr();
  const tmr = addDaysStr(today, 1);
  let day: string;
  if (dueDate === today) day = "Today";
  else if (dueDate === tmr) day = "Tomorrow";
  else {
    const d = new Date(dueDate + "T00:00:00");
    day = d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }
  if (dueTime) {
    const parts = dueTime.split(":");
    const hh = parseInt(parts[0], 10);
    const m = parts[1];
    const ampm = hh >= 12 ? "PM" : "AM";
    const h12 = ((hh + 11) % 12) + 1;
    day += " · " + h12 + ":" + m + " " + ampm;
  }
  return day;
}

// ---- priority metadata ----

export const PRIORITY_META: Record<Priority, { label: string; color: string }> = {
  low: { label: "Low", color: "var(--on-surface-variant)" },
  medium: { label: "Medium", color: "var(--primary)" },
  high: { label: "High", color: "var(--orange)" },
  urgent: { label: "Urgent", color: "var(--red)" },
};

export const PRIORITY_ORDER: Record<Priority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3,
};

export const PRIORITY_KEYS: Priority[] = ["low", "medium", "high", "urgent"];

// ---- seed data ----

export function seedProjects(): Project[] {
  return [
    { id: "p-work", name: "Work", icon: "work", gradient: "nrb" },
    { id: "p-personal", name: "Personal", icon: "person", gradient: "p1" },
    { id: "p-shopping", name: "Shopping", icon: "shopping_cart", gradient: "p2" },
  ];
}

export function seedTasks(): Task[] {
  const today = todayStr();
  const yesterday = addDaysStr(today, -1);
  const in3 = addDaysStr(today, 3);
  const past = addDaysStr(today, -6);
  const now = new Date().toISOString();
  return [
    {
      id: uid(),
      title: "Finish Q3 budget review",
      notes: "Double-check travel line items with finance before sending.",
      projectId: "p-work",
      priority: "high",
      tags: ["finance"],
      dueDate: today,
      dueTime: "17:00",
      completed: false,
      completedAt: null,
      recurrence: "none",
      order: 0,
      createdAt: now,
      subtasks: [
        { id: uid("s"), title: "Pull Q3 actuals", done: true },
        { id: uid("s"), title: "Send to finance", done: false },
      ],
    },
    {
      id: uid(),
      title: "Book dentist appointment",
      notes: "",
      projectId: "p-personal",
      priority: "low",
      tags: [],
      dueDate: yesterday,
      dueTime: "",
      completed: false,
      completedAt: null,
      recurrence: "none",
      order: 1,
      createdAt: now,
      subtasks: [],
    },
    {
      id: uid(),
      title: "Buy groceries",
      notes: "Milk, eggs, bread, coffee.",
      projectId: "p-shopping",
      priority: "medium",
      tags: ["errands"],
      dueDate: today,
      dueTime: "",
      completed: false,
      completedAt: null,
      recurrence: "weekly",
      order: 2,
      createdAt: now,
      subtasks: [],
    },
    {
      id: uid(),
      title: "Read design system docs",
      notes: "",
      projectId: "p-personal",
      priority: "low",
      tags: ["learning"],
      dueDate: null,
      dueTime: "",
      completed: false,
      completedAt: null,
      recurrence: "none",
      order: 3,
      createdAt: now,
      subtasks: [],
    },
    {
      id: uid(),
      title: "Team standup notes",
      notes: "Summarize blockers for the week.",
      projectId: "p-work",
      priority: "urgent",
      tags: [],
      dueDate: in3,
      dueTime: "09:30",
      completed: false,
      completedAt: null,
      recurrence: "daily",
      order: 4,
      createdAt: now,
      subtasks: [],
    },
    {
      id: uid(),
      title: "Renew gym membership",
      notes: "",
      projectId: "p-personal",
      priority: "medium",
      tags: ["health"],
      dueDate: past,
      dueTime: "",
      completed: true,
      completedAt: now,
      recurrence: "none",
      order: 5,
      createdAt: now,
      subtasks: [],
    },
  ];
}

// ---- sorting / filtering / stats ----

export function sortTasks(list: Task[], sort: Sort): Task[] {
  const arr = list.slice();
  if (sort === "due") {
    arr.sort((a, b) => {
      if (!a.dueDate && !b.dueDate) return a.order - b.order;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      const ak = a.dueDate + (a.dueTime || "00:00");
      const bk = b.dueDate + (b.dueTime || "00:00");
      return ak < bk ? -1 : ak > bk ? 1 : 0;
    });
  } else if (sort === "priority") {
    arr.sort(
      (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] || a.order - b.order,
    );
  } else if (sort === "created") {
    arr.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  } else if (sort === "alpha") {
    arr.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    arr.sort((a, b) => a.order - b.order);
  }
  return arr;
}

export interface FilterContext {
  tasks: Task[];
  currentView: View;
  search: string;
  filters: Filters;
  sort: Sort;
  showCompletedInAll: boolean;
}

export function getFilteredTasks(ctx: FilterContext): Task[] {
  const { tasks, currentView, search, filters, showCompletedInAll } = ctx;
  const today = todayStr();
  let list = tasks;
  if (currentView.type === "project") list = list.filter((t) => t.projectId === currentView.id);
  if (currentView.type === "smart") {
    const key = currentView.key;
    if (key === "today") list = list.filter((t) => !t.completed && t.dueDate === today);
    else if (key === "upcoming")
      list = list.filter(
        (t) => !t.completed && t.dueDate && t.dueDate > today && t.dueDate <= addDaysStr(today, 7),
      );
    else if (key === "overdue")
      list = list.filter((t) => !t.completed && t.dueDate && t.dueDate < today);
    else if (key === "completed") list = list.filter((t) => t.completed);
    else list = showCompletedInAll ? list.slice() : list.filter((t) => !t.completed);
  }
  if (currentView.type === "project" && filters.status !== "all") {
    list = list.filter((t) => (filters.status === "completed" ? t.completed : !t.completed));
  }
  if (filters.priority) list = list.filter((t) => t.priority === filters.priority);
  if (filters.tag) list = list.filter((t) => t.tags.includes(filters.tag as string));
  if (filters.due && filters.due !== "any") {
    const due: DueFilter = filters.due;
    if (due === "today") list = list.filter((t) => t.dueDate === today);
    else if (due === "week")
      list = list.filter((t) => t.dueDate && t.dueDate >= today && t.dueDate <= addDaysStr(today, 7));
    else if (due === "overdue")
      list = list.filter((t) => t.dueDate && t.dueDate < today && !t.completed);
    else if (due === "none") list = list.filter((t) => !t.dueDate);
  }
  if (search.trim()) {
    const q = search.trim().toLowerCase();
    list = list.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.notes || "").toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q)),
    );
  }
  return sortTasks(list, ctx.sort);
}

export interface PerProjectStat {
  id: string;
  name: string;
  total: number;
  completed: number;
  pct: number;
}

export interface Stats {
  total: number;
  completed: number;
  pct: number;
  streak: number;
  perProject: PerProjectStat[];
  pctLabel: string;
  streakLabel: string;
}

export function getStats(tasks: Task[], projects: Project[]): Stats {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pct = total ? completed / total : 0;
  const doneDates = new Set(
    tasks.filter((t) => t.completed && t.completedAt).map((t) => (t.completedAt as string).slice(0, 10)),
  );
  let streak = 0;
  const d = new Date();
  while (true) {
    const key =
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0");
    if (doneDates.has(key)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else break;
  }
  const perProject = projects.map((p) => {
    const pt = tasks.filter((t) => t.projectId === p.id);
    const pc = pt.filter((t) => t.completed).length;
    return { id: p.id, name: p.name, total: pt.length, completed: pc, pct: pt.length ? pc / pt.length : 0 };
  });
  return {
    total,
    completed,
    pct,
    streak,
    perProject,
    pctLabel: Math.round(pct * 100) + "%",
    streakLabel: (streak > 0 ? "🔥 " : "") + streak,
  };
}
