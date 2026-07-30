import { useReducer, useCallback, useEffect } from "react";
import type {
  Task,
  Project,
  View,
  Filters,
  Density,
  PersistedState,
} from "../types";
import {
  uid,
  todayStr,
  computeNextDue,
  getFilteredTasks,
  getStats,
  seedTasks,
  seedProjects,
} from "../lib/todo";
import { loadInitialState, persistState } from "../lib/storage";

interface State extends PersistedState {
  search: string;
  currentView: View;
  filters: Filters;
  showCompletedInAll: boolean;
  density: Density;
  history: PersistedState[];
  historyIndex: number;
}

type Action =
  | { type: "CREATE_TASK"; payload: Partial<Task> }
  | { type: "UPDATE_TASK"; payload: Task }
  | { type: "DELETE_TASK"; payload: string }
  | { type: "TOGGLE_TASK"; payload: string }
  | { type: "DELETE_MULTIPLE"; payload: string[] }
  | { type: "COMPLETE_MULTIPLE"; payload: string[] }
  | { type: "SET_SUBTASK_DONE"; payload: { taskId: string; subtaskId: string; done: boolean } }
  | { type: "REORDER_TASKS"; payload: { draggedId: string; targetId: string } }
  | { type: "SEARCH"; payload: string }
  | { type: "SET_VIEW"; payload: View }
  | { type: "SET_FILTERS"; payload: Partial<Filters> }
  | { type: "SET_SORT"; payload: "manual" | "due" | "priority" | "created" | "alpha" }
  | { type: "TOGGLE_COMPLETED_IN_ALL"; payload?: boolean }
  | { type: "SET_THEME"; payload: "light" | "dark" }
  | { type: "SET_DENSITY"; payload: Density }
  | { type: "CREATE_PROJECT"; payload: Omit<Project, "id"> }
  | { type: "DELETE_PROJECT"; payload: string }
  | { type: "UPDATE_PROJECT"; payload: Project }
  | { type: "UNDO" }
  | { type: "REDO" }
  | { type: "IMPORT_JSON"; payload: PersistedState }
  | { type: "RESET_TO_SEED" };

const historyLimit = 50;

function taskReducer(state: State, action: Action): State {
  const pushHistory = (newState: State): State => {
    const persisted: PersistedState = {
      tasks: newState.tasks,
      projects: newState.projects,
      theme: newState.theme,
      sort: newState.sort,
    };
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push(persisted);
    if (newHistory.length > historyLimit) newHistory.shift();
    return {
      ...newState,
      history: newHistory,
      historyIndex: newHistory.length - 1,
    };
  };

  switch (action.type) {
    case "CREATE_TASK": {
      const now = new Date().toISOString();
      const newTask: Task = {
        id: uid(),
        title: action.payload.title || "Untitled",
        notes: action.payload.notes || "",
        projectId: action.payload.projectId || null,
        priority: action.payload.priority || "medium",
        tags: action.payload.tags || [],
        dueDate: action.payload.dueDate || null,
        dueTime: action.payload.dueTime || "",
        completed: false,
        completedAt: null,
        recurrence: action.payload.recurrence || "none",
        order: state.tasks.length,
        createdAt: now,
        subtasks: action.payload.subtasks || [],
      };
      return pushHistory({
        ...state,
        tasks: [...state.tasks, newTask],
      });
    }

    case "UPDATE_TASK": {
      const tasks = state.tasks.map((t) => (t.id === action.payload.id ? action.payload : t));
      return pushHistory({ ...state, tasks });
    }

    case "DELETE_TASK": {
      const tasks = state.tasks.filter((t) => t.id !== action.payload);
      return pushHistory({ ...state, tasks });
    }

    case "TOGGLE_TASK": {
      const tasks = state.tasks.map((t) => {
        if (t.id !== action.payload) return t;
        const completed = !t.completed;
        const updatedTask: Task = {
          ...t,
          completed,
          completedAt: completed ? new Date().toISOString() : null,
        };
        if (completed && t.recurrence !== "none") {
          const nextDue = computeNextDue(
            t.dueDate || todayStr(),
            t.recurrence,
          );
          const nextTask: Task = {
            ...updatedTask,
            id: uid(),
            completed: false,
            completedAt: null,
            dueDate: nextDue,
            order: state.tasks.length,
          };
          return [updatedTask, nextTask];
        }
        return updatedTask;
      });
      const flatTasks = tasks.flat();
      return pushHistory({ ...state, tasks: flatTasks });
    }

    case "DELETE_MULTIPLE": {
      const ids = new Set(action.payload);
      const tasks = state.tasks.filter((t) => !ids.has(t.id));
      return pushHistory({ ...state, tasks });
    }

    case "COMPLETE_MULTIPLE": {
      const ids = new Set(action.payload);
      const now = new Date().toISOString();
      const tasks = state.tasks.map((t) =>
        ids.has(t.id)
          ? { ...t, completed: true, completedAt: now }
          : t,
      );
      return pushHistory({ ...state, tasks });
    }

    case "SET_SUBTASK_DONE": {
      const tasks = state.tasks.map((t) =>
        t.id === action.payload.taskId
          ? {
              ...t,
              subtasks: t.subtasks.map((s) =>
                s.id === action.payload.subtaskId
                  ? { ...s, done: action.payload.done }
                  : s,
              ),
            }
          : t,
      );
      return pushHistory({ ...state, tasks });
    }

    case "REORDER_TASKS": {
      if (state.sort !== "manual") return state;
      const { draggedId, targetId } = action.payload;
      if (draggedId === targetId) return state;
      const tasks = state.tasks.slice();
      const fromIndex = tasks.findIndex((t) => t.id === draggedId);
      const toIndex = tasks.findIndex((t) => t.id === targetId);
      if (fromIndex === -1 || toIndex === -1) return state;
      const [moved] = tasks.splice(fromIndex, 1);
      tasks.splice(tasks.findIndex((t) => t.id === targetId), 0, moved);
      const reordered = tasks.map((t, i) => ({ ...t, order: i }));
      return pushHistory({ ...state, tasks: reordered });
    }

    case "SEARCH": {
      return { ...state, search: action.payload };
    }

    case "SET_VIEW": {
      return { ...state, currentView: action.payload, search: "" };
    }

    case "SET_FILTERS": {
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };
    }

    case "SET_SORT": {
      return pushHistory({ ...state, sort: action.payload });
    }

    case "TOGGLE_COMPLETED_IN_ALL": {
      return {
        ...state,
        showCompletedInAll:
          action.payload !== undefined
            ? action.payload
            : !state.showCompletedInAll,
      };
    }

    case "SET_THEME": {
      return pushHistory({ ...state, theme: action.payload });
    }

    case "SET_DENSITY": {
      return { ...state, density: action.payload };
    }

    case "CREATE_PROJECT": {
      const newProject: Project = {
        id: uid("p"),
        ...action.payload,
      };
      return pushHistory({ ...state, projects: [...state.projects, newProject] });
    }

    case "DELETE_PROJECT": {
      const projects = state.projects.filter((p) => p.id !== action.payload);
      const tasks = state.tasks.map((t) =>
        t.projectId === action.payload ? { ...t, projectId: null } : t,
      );
      return pushHistory({ ...state, projects, tasks });
    }

    case "UPDATE_PROJECT": {
      const projects = state.projects.map((p) =>
        p.id === action.payload.id ? action.payload : p,
      );
      return pushHistory({ ...state, projects });
    }

    case "UNDO": {
      if (state.historyIndex <= 0) return state;
      const prev = state.history[state.historyIndex - 1];
      return {
        ...state,
        ...prev,
        history: state.history,
        historyIndex: state.historyIndex - 1,
      };
    }

    case "REDO": {
      if (state.historyIndex >= state.history.length - 1) return state;
      const next = state.history[state.historyIndex + 1];
      return {
        ...state,
        ...next,
        history: state.history,
        historyIndex: state.historyIndex + 1,
      };
    }

    case "IMPORT_JSON": {
      return pushHistory({
        ...state,
        tasks: action.payload.tasks || [],
        projects: action.payload.projects || [],
        theme: action.payload.theme || state.theme,
        sort: action.payload.sort || state.sort,
      });
    }

    case "RESET_TO_SEED": {
      return pushHistory({
        ...state,
        tasks: seedTasks(),
        projects: seedProjects(),
      });
    }

    default:
      return state;
  }
}

function initializeState(): State {
  const initial = loadInitialState();
  const persisted: PersistedState = {
    tasks: initial.tasks,
    projects: initial.projects,
    theme: initial.theme,
    sort: initial.sort,
  };
  return {
    ...initial,
    search: "",
    currentView: { type: "smart", key: "all" },
    filters: {
      priority: null,
      tag: null,
      due: "any",
      status: "active",
    },
    showCompletedInAll: false,
    density: "comfortable",
    history: [persisted],
    historyIndex: 0,
  };
}

export interface TodoStore {
  state: State;
  actions: {
    createTask: (payload: Partial<Task>) => void;
    updateTask: (task: Task) => void;
    deleteTask: (id: string) => void;
    toggleTask: (id: string) => void;
    deleteMultiple: (ids: string[]) => void;
    completeMultiple: (ids: string[]) => void;
    setSubtaskDone: (taskId: string, subtaskId: string, done: boolean) => void;
    reorderTasks: (draggedId: string, targetId: string) => void;
    search: (query: string) => void;
    setView: (view: View) => void;
    setFilters: (filters: Partial<Filters>) => void;
    setSort: (sort: "manual" | "due" | "priority" | "created" | "alpha") => void;
    toggleCompletedInAll: (show?: boolean) => void;
    setTheme: (theme: "light" | "dark") => void;
    setDensity: (density: Density) => void;
    createProject: (payload: Omit<Project, "id">) => void;
    deleteProject: (id: string) => void;
    updateProject: (project: Project) => void;
    undo: () => void;
    redo: () => void;
    importJSON: (data: PersistedState) => void;
    resetToSeed: () => void;
    getFilteredTasks: () => Task[];
    getStats: () => ReturnType<typeof getStats>;
  };
}

export function useTodoStore(): TodoStore {
  const [state, dispatch] = useReducer(taskReducer, undefined, initializeState);

  useEffect(() => {
    const persisted: PersistedState = {
      tasks: state.tasks,
      projects: state.projects,
      theme: state.theme,
      sort: state.sort,
    };
    persistState(persisted);
  }, [state.tasks, state.projects, state.theme, state.sort]);

  const actions = {
    createTask: useCallback((payload: Partial<Task>) => {
      dispatch({ type: "CREATE_TASK", payload });
    }, []),
    updateTask: useCallback((task: Task) => {
      dispatch({ type: "UPDATE_TASK", payload: task });
    }, []),
    deleteTask: useCallback((id: string) => {
      dispatch({ type: "DELETE_TASK", payload: id });
    }, []),
    toggleTask: useCallback((id: string) => {
      dispatch({ type: "TOGGLE_TASK", payload: id });
    }, []),
    deleteMultiple: useCallback((ids: string[]) => {
      dispatch({ type: "DELETE_MULTIPLE", payload: ids });
    }, []),
    completeMultiple: useCallback((ids: string[]) => {
      dispatch({ type: "COMPLETE_MULTIPLE", payload: ids });
    }, []),
    setSubtaskDone: useCallback((taskId: string, subtaskId: string, done: boolean) => {
      dispatch({ type: "SET_SUBTASK_DONE", payload: { taskId, subtaskId, done } });
    }, []),
    reorderTasks: useCallback((draggedId: string, targetId: string) => {
      dispatch({ type: "REORDER_TASKS", payload: { draggedId, targetId } });
    }, []),
    search: useCallback((query: string) => {
      dispatch({ type: "SEARCH", payload: query });
    }, []),
    setView: useCallback((view: View) => {
      dispatch({ type: "SET_VIEW", payload: view });
    }, []),
    setFilters: useCallback((filters: Partial<Filters>) => {
      dispatch({ type: "SET_FILTERS", payload: filters });
    }, []),
    setSort: useCallback((sort: "manual" | "due" | "priority" | "created" | "alpha") => {
      dispatch({ type: "SET_SORT", payload: sort });
    }, []),
    toggleCompletedInAll: useCallback((show?: boolean) => {
      dispatch({ type: "TOGGLE_COMPLETED_IN_ALL", payload: show });
    }, []),
    setTheme: useCallback((theme: "light" | "dark") => {
      dispatch({ type: "SET_THEME", payload: theme });
    }, []),
    setDensity: useCallback((density: Density) => {
      dispatch({ type: "SET_DENSITY", payload: density });
    }, []),
    createProject: useCallback((payload: Omit<Project, "id">) => {
      dispatch({ type: "CREATE_PROJECT", payload });
    }, []),
    deleteProject: useCallback((id: string) => {
      dispatch({ type: "DELETE_PROJECT", payload: id });
    }, []),
    updateProject: useCallback((project: Project) => {
      dispatch({ type: "UPDATE_PROJECT", payload: project });
    }, []),
    undo: useCallback(() => {
      dispatch({ type: "UNDO" });
    }, []),
    redo: useCallback(() => {
      dispatch({ type: "REDO" });
    }, []),
    importJSON: useCallback((data: PersistedState) => {
      dispatch({ type: "IMPORT_JSON", payload: data });
    }, []),
    resetToSeed: useCallback(() => {
      dispatch({ type: "RESET_TO_SEED" });
    }, []),
    getFilteredTasks: useCallback(() => {
      return getFilteredTasks({
        tasks: state.tasks,
        currentView: state.currentView,
        search: state.search,
        filters: state.filters,
        sort: state.sort,
        showCompletedInAll: state.showCompletedInAll,
      });
    }, [state.tasks, state.currentView, state.search, state.filters, state.sort, state.showCompletedInAll]),
    getStats: useCallback(() => {
      return getStats(state.tasks, state.projects);
    }, [state.tasks, state.projects]),
  };

  return { state, actions };
}
