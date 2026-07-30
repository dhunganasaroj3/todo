import { useState } from "react";
import type { TodoStore } from "../hooks/useTodoStore";
import { Button } from "../ds";
import "../styles/components/Topbar.css";

interface TopbarProps {
  store: TodoStore;
  onToggleSidebar: () => void;
  onFilterToggle: () => void;
  onAddTask?: () => void;
  onSelectToggle?: () => void;
  filterOpen: boolean;
  selectMode?: boolean;
  isMobile: boolean;
}

export function Topbar({
  store,
  onToggleSidebar,
  onFilterToggle,
  onAddTask,
  onSelectToggle,
  filterOpen,
  selectMode = false,
  isMobile,
}: TopbarProps) {
  const { state, actions } = store;
  const [localSearch, setLocalSearch] = useState(state.search);

  const title =
    state.currentView.type === "smart"
      ? {
          all: "All Tasks",
          today: "Today",
          upcoming: "Upcoming",
          overdue: "Overdue",
          completed: "Completed",
        }[state.currentView.key] || "All Tasks"
      : state.currentView.type === "project"
        ? state.projects.find((p) => p.id === (state.currentView as any).id)?.name || "Project"
        : "Insights";

  const filteredTasks = actions.getFilteredTasks();
  const taskCountLabel = `${filteredTasks.length} ${filteredTasks.length === 1 ? "task" : "tasks"}`;

  const handleSearchChange = (value: string) => {
    setLocalSearch(value);
    actions.search(value);
  };

  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "16px 24px",
        borderBottom: "1px solid var(--outline)",
        flexWrap: "wrap",
      }}
    >
      {/* Mobile hamburger */}
      {isMobile && (
        <button
          onClick={onToggleSidebar}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            color: "var(--text-primary)",
            fontSize: "24px",
            padding: 0,
          }}
          aria-label="Open menu"
        >
          <span className="material-symbols-rounded">menu</span>
        </button>
      )}

      {/* Title block */}
      <div style={{ minWidth: "120px" }}>
        <div style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "-0.3px" }}>
          {title}
        </div>
        <div style={{ fontSize: "12px", color: "var(--text-secondary)", marginTop: "2px" }}>
          {taskCountLabel}
        </div>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Controls */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
        {/* Search pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "var(--surface-variant)",
            borderRadius: "999px",
            padding: "9px 14px",
            minWidth: "200px",
          }}
        >
          <span
            className="material-symbols-rounded"
            style={{
              fontSize: "18px",
              color: "var(--on-surface-variant)",
            }}
          >
            search
          </span>
          <input
            type="text"
            value={localSearch}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search tasks, notes, tags…"
            className="search-input"
            style={{
              flex: 1,
              minWidth: 0,
              border: "none",
              background: "transparent",
              outline: "none",
              fontSize: "13px",
              color: "var(--text-primary)",
              fontFamily: "inherit",
            }}
          />
        </div>

        {/* Sort select */}
        <select
          value={state.sort}
          onChange={(e) => actions.setSort(e.target.value as any)}
          style={{
            padding: "9px 12px",
            borderRadius: "999px",
            border: "1.5px solid var(--outline)",
            background: "var(--surface)",
            color: "var(--text-primary)",
            fontSize: "13px",
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          <option value="manual">Manual order</option>
          <option value="due">Due date</option>
          <option value="priority">Priority</option>
          <option value="created">Created date</option>
          <option value="alpha">Alphabetical</option>
        </select>

        {/* Filter toggle */}
        <button
          onClick={onFilterToggle}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "9px 14px",
            borderRadius: "999px",
            border: filterOpen ? "1.5px solid var(--primary)" : "1.5px solid transparent",
            background: filterOpen ? "var(--primary-container)" : "var(--surface-variant)",
            color: filterOpen ? "var(--on-primary-container)" : "var(--text-primary)",
            fontSize: "13px",
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "inherit",
            transition: "all 0.2s ease",
          }}
        >
          <span className="material-symbols-rounded" style={{ fontSize: "18px" }}>
            tune
          </span>
          Filter
        </button>

        {/* Select toggle */}
        {state.currentView.type !== "stats" && (
          <button
            onClick={onSelectToggle}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "9px 14px",
              borderRadius: "999px",
              border: selectMode ? "1.5px solid var(--primary)" : "1.5px solid transparent",
              background: selectMode ? "var(--primary-container)" : "var(--surface-variant)",
              color: selectMode ? "var(--on-primary-container)" : "var(--text-primary)",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "all 0.2s ease",
            }}
          >
            <span className="material-symbols-rounded" style={{ fontSize: "18px" }}>
              checklist
            </span>
            Select
          </button>
        )}

        {/* Add task button */}
        <Button
          variant="filled"
          onClick={onAddTask}
        >
          <span className="material-symbols-rounded" style={{ fontSize: "18px" }}>
            add
          </span>
          Add task
        </Button>
      </div>
    </header>
  );
}
