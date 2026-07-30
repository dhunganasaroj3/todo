import type { TodoStore } from "../hooks/useTodoStore";
import { Chip } from "../ds";
import "../styles/components/FilterBar.css";

interface FilterBarProps {
  store: TodoStore;
  open: boolean;
}

export function FilterBar({ store, open }: FilterBarProps) {
  const { state, actions } = store;

  if (!open) return null;

  const priorityOptions = [
    { label: "Low", value: "low" },
    { label: "Medium", value: "medium" },
    { label: "High", value: "high" },
    { label: "Urgent", value: "urgent" },
  ];

  const dueOptions = [
    { label: "Any date", value: "any" },
    { label: "Today", value: "today" },
    { label: "This week", value: "week" },
    { label: "Overdue", value: "overdue" },
    { label: "No date", value: "none" },
  ];

  const statusOptions = [
    { label: "Active", value: "active" },
    { label: "Completed", value: "completed" },
    { label: "All", value: "all" },
  ];

  const showStatusFilter =
    state.currentView.type === "project" || state.currentView.type === "smart";

  const hasActiveFilters =
    state.filters.priority ||
    state.filters.tag ||
    state.filters.due !== "any" ||
    state.filters.status !== "active";

  return (
    <div
      style={{
        padding: "14px 24px",
        borderBottom: "1px solid var(--outline)",
        background: "var(--surface)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      {/* Priority */}
      <div>
        <div
          style={{
            fontSize: "11px",
            fontWeight: 600,
            color: "var(--text-secondary)",
            textTransform: "uppercase",
            letterSpacing: "0.4px",
            marginBottom: "6px",
          }}
        >
          Priority
        </div>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {priorityOptions.map((p) => (
            <Chip
              key={p.value}
              selected={state.filters.priority === p.value}
              onClick={() =>
                actions.setFilters({
                  priority:
                    state.filters.priority === p.value ? null : (p.value as any),
                })
              }
            >
              {p.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Due Date */}
      <div>
        <div
          style={{
            fontSize: "11px",
            fontWeight: 600,
            color: "var(--text-secondary)",
            textTransform: "uppercase",
            letterSpacing: "0.4px",
            marginBottom: "6px",
          }}
        >
          Due
        </div>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {dueOptions.map((d) => (
            <Chip
              key={d.value}
              selected={state.filters.due === d.value}
              onClick={() => actions.setFilters({ due: d.value as any })}
            >
              {d.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Status (only in project/smart views) */}
      {showStatusFilter && (
        <div>
          <div
            style={{
              fontSize: "11px",
              fontWeight: 600,
              color: "var(--text-secondary)",
              textTransform: "uppercase",
              letterSpacing: "0.4px",
              marginBottom: "6px",
            }}
          >
            Status
          </div>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {statusOptions.map((s) => (
              <Chip
                key={s.value}
                selected={state.filters.status === s.value}
                onClick={() => actions.setFilters({ status: s.value as any })}
              >
                {s.label}
              </Chip>
            ))}
          </div>
        </div>
      )}

      {/* Clear filters */}
      {hasActiveFilters && (
        <button
          onClick={() => {
            actions.setFilters({
              priority: null,
              tag: null,
              due: "any",
              status: "active",
            });
          }}
          style={{
            alignSelf: "flex-start",
            background: "none",
            border: "none",
            color: "var(--primary)",
            fontSize: "13px",
            fontWeight: 600,
            cursor: "pointer",
            padding: "2px",
            fontFamily: "inherit",
          }}
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
