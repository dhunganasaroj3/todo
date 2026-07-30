import { useState, useRef } from "react";
import type { TodoStore } from "../hooks/useTodoStore";
import { GradientBadge, Pill, SectionLabel, Chip, Switch, Button } from "../ds";
import "../styles/components/Sidebar.css";

interface SidebarProps {
  store: TodoStore;
  sidebarOpen?: boolean;
  onClose?: () => void;
  onShowToast?: (message: string) => void;
  onDeleteProject?: (projectId: string, projectName: string) => void;
}

export function Sidebar({
  store,
  sidebarOpen = true,
  onClose,
  onShowToast,
  onDeleteProject,
}: SidebarProps) {
  const { state, actions } = store;
  const [addingProject, setAddingProject] = useState(false);
  const [newProjectInput, setNewProjectInput] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const smartViews = [
    { key: "all" as const, label: "All", icon: "inbox" },
    { key: "today" as const, label: "Today", icon: "today" },
    { key: "upcoming" as const, label: "Upcoming", icon: "event" },
    { key: "overdue" as const, label: "Overdue", icon: "warning" },
    { key: "completed" as const, label: "Completed", icon: "task_alt" },
  ];

  const stats = actions.getStats();
  const allTags = Array.from(
    new Set(state.tasks.flatMap((t) => t.tags))
  ).sort();

  const isSmartViewActive = (key: string) => {
    return (
      state.currentView.type === "smart" &&
      state.currentView.key === key
    );
  };

  const isProjectViewActive = (projectId: string) => {
    return (
      state.currentView.type === "project" &&
      state.currentView.id === projectId
    );
  };

  const handleAddProject = () => {
    if (newProjectInput.trim()) {
      actions.createProject({
        name: newProjectInput.trim(),
        icon: "folder",
        gradient: "nrb",
      });
      setNewProjectInput("");
      setAddingProject(false);
    }
  };

  const handleProjectKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleAddProject();
    else if (e.key === "Escape") {
      setNewProjectInput("");
      setAddingProject(false);
    }
  };

  const handleDeleteProject = (projectId: string, projectName: string) => {
    if (onDeleteProject) {
      onDeleteProject(projectId, projectName);
    } else {
      actions.deleteProject(projectId);
    }
  };

  const handleExport = () => {
    const data = JSON.stringify({ tasks: state.tasks, projects: state.projects }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "todo-export.json";
    a.click();
    URL.revokeObjectURL(url);
    onShowToast?.("Export complete");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result as string);
        if (!Array.isArray(data.tasks)) throw new Error("Invalid format");
        actions.importJSON(data);
        onShowToast?.("Data imported");
      } catch {
        onShowToast?.("Import failed — invalid file");
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
      <div style={{ display: "flex", flexDirection: "column", height: "100%", padding: "18px 14px", gap: "2px", overflowY: "auto" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "4px 8px 16px", marginBottom: "10px" }}>
          <GradientBadge icon="checklist" gradient="var(--grad-nrb)" size={36} />
          <div style={{ fontSize: "19px", fontWeight: 800, letterSpacing: "-0.3px" }}>Tasks</div>
        </div>

        {/* Smart Views */}
        {smartViews.map((view) => {
          const today = new Date().toISOString().split("T")[0];
          const smartViewsMap = {
            all: stats.total,
            today: state.tasks.filter((t) => t.dueDate === today && !t.completed).length,
            upcoming: state.tasks.filter((t) => t.dueDate && t.dueDate > today && !t.completed).length,
            overdue: state.tasks.filter((t) => t.dueDate && t.dueDate < today && !t.completed).length,
            completed: stats.completed,
          };
          const count = (smartViewsMap as any)[view.key] || 0;

          return (
            <button
              key={view.key}
              onClick={() => {
                actions.setView({ type: "smart", key: view.key });
                onClose?.();
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px 12px",
                margin: "0",
                background: isSmartViewActive(view.key) ? "var(--primary)" : "transparent",
                border: "none",
                borderRadius: "12px",
                color: isSmartViewActive(view.key) ? "white" : "var(--text-secondary)",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: 600,
                transition: "all 0.2s ease",
              }}
            >
              <span className="material-symbols-rounded" style={{ fontSize: "20px" }}>
                {view.icon}
              </span>
              <span style={{ flex: 1 }}>{view.label}</span>
              <Pill tone="neutral">{count}</Pill>
            </button>
          );
        })}

        <div style={{ height: "10px" }} />

        {/* Projects */}
        <SectionLabel>Projects</SectionLabel>
        {state.projects.map((project) => (
          <div
            key={project.id}
            onClick={() => {
              actions.setView({ type: "project", id: project.id });
              onClose?.();
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 12px",
              background: isProjectViewActive(project.id) ? "var(--primary-container)" : "transparent",
              borderRadius: "12px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: 600,
              color: isProjectViewActive(project.id) ? "var(--on-primary-container)" : "var(--text-primary)",
              transition: "all 0.2s ease",
              position: "relative",
            }}
          >
            <GradientBadge icon={project.icon} gradient={`var(--grad-${project.gradient})`} size={28} />
            <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {project.name}
            </span>
            <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
              {state.tasks.filter((t) => t.projectId === project.id && !t.completed).length}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteProject(project.id, project.name);
              }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "4px",
                display: "flex",
                color: "var(--text-secondary)",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--red)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
            >
              <span className="material-symbols-rounded" style={{ fontSize: "16px" }}>
                close
              </span>
            </button>
          </div>
        ))}

        {/* Add Project */}
        {addingProject ? (
          <div style={{ display: "flex", gap: "6px", padding: "6px 8px" }}>
            <input
              type="text"
              value={newProjectInput}
              onChange={(e) => setNewProjectInput(e.target.value)}
              onKeyDown={handleProjectKeyDown}
              placeholder="Project name"
              autoFocus
              style={{
                flex: 1,
                minWidth: 0,
                padding: "8px 10px",
                borderRadius: "10px",
                border: "1.5px solid var(--outline)",
                background: "var(--surface)",
                color: "var(--text-primary)",
                fontSize: "13px",
                fontFamily: "inherit",
              }}
            />
            <button
              onClick={handleAddProject}
              style={{
                background: "var(--primary)",
                color: "var(--on-primary)",
                border: "none",
                borderRadius: "10px",
                padding: "0 10px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: 600,
                fontFamily: "inherit",
              }}
            >
              Add
            </button>
          </div>
        ) : (
          <button
            onClick={() => setAddingProject(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--text-secondary)",
              padding: "8px 12px",
              fontSize: "13px",
              fontWeight: 600,
              fontFamily: "inherit",
            }}
          >
            <span className="material-symbols-rounded" style={{ fontSize: "18px" }}>
              add
            </span>
            Add project
          </button>
        )}

        {/* Tags */}
        {allTags.length > 0 && (
          <>
            <div style={{ height: "10px" }} />
            <SectionLabel>Tags</SectionLabel>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", padding: "4px 8px 8px" }}>
              {allTags.map((tag) => (
                <Chip
                  key={tag}
                  selected={state.filters.tag === tag}
                  onClick={() => actions.setFilters({ tag: state.filters.tag === tag ? null : tag })}
                >
                  {tag}
                </Chip>
              ))}
            </div>
          </>
        )}

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Footer */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2px", borderTop: "1px solid var(--outline)", paddingTop: "10px" }}>
          <button
            onClick={() => {
              actions.setView({ type: "stats" });
              onClose?.();
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 12px",
              background: state.currentView.type === "stats" ? "var(--primary-container)" : "transparent",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              color: state.currentView.type === "stats" ? "var(--on-primary-container)" : "var(--text-primary)",
              fontSize: "14px",
              fontWeight: 600,
              fontFamily: "inherit",
            }}
            onMouseEnter={(e) => {
              if (state.currentView.type !== "stats") e.currentTarget.style.background = "var(--surface)";
            }}
            onMouseLeave={(e) => {
              if (state.currentView.type !== "stats") e.currentTarget.style.background = "transparent";
            }}
          >
            <span className="material-symbols-rounded" style={{ fontSize: "20px" }}>
              insights
            </span>
            <span style={{ flex: 1 }}>Progress</span>
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px" }}>
            <span className="material-symbols-rounded" style={{ fontSize: "20px" }}>
              dark_mode
            </span>
            <span style={{ flex: 1, fontSize: "14px", fontWeight: 600 }}>Dark mode</span>
            <Switch
              checked={state.theme === "dark"}
              onChange={() => actions.setTheme(state.theme === "light" ? "dark" : "light")}
            />
          </div>

          <div style={{ display: "flex", gap: "6px", padding: "6px 12px 2px" }}>
            <Button
              variant="tonal"
              size="sm"
              fullWidth
              onClick={handleExport}
              style={{ fontSize: "12px" }}
            >
              <span className="material-symbols-rounded" style={{ fontSize: "16px" }}>
                download
              </span>
              Export
            </Button>
            <Button
              variant="tonal"
              size="sm"
              fullWidth
              onClick={() => fileInputRef.current?.click()}
              style={{ fontSize: "12px" }}
            >
              <span className="material-symbols-rounded" style={{ fontSize: "16px" }}>
                upload
              </span>
              Import
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImport}
              style={{ display: "none" }}
            />
          </div>

          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "10px 12px",
              color: "var(--text-secondary)",
              fontSize: "12px",
              fontWeight: 600,
              fontFamily: "inherit",
            }}
          >
            <span className="material-symbols-rounded" style={{ fontSize: "18px" }}>
              keyboard
            </span>
            Keyboard shortcuts
          </button>
        </div>
      </div>
    </aside>
  );
}
