import { useState, useEffect, useCallback, useRef } from "react";
import { useTodoStore } from "./hooks/useTodoStore";
import {
  Sidebar,
  Topbar,
  TaskList,
  TaskModal,
  StatsView,
  FilterBar,
  BulkActionsBar,
  ShortcutsDialog,
  ConfirmDialog,
  Toast,
  type ToastMessage,
} from "./components";
import type { Task } from "./types";
import { uid } from "./lib/todo";
import "./App.css";

export default function App() {
  const store = useTodoStore();
  const { state, actions } = store;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showShortcutsDialog, setShowShortcutsDialog] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [selectMode, setSelectMode] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [confirmDialogState, setConfirmDialogState] = useState<{
    title: string;
    message: string;
    onConfirm: () => void;
    isDangerous?: boolean;
  } | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 860;

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", state.theme);
  }, [state.theme]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "?" && !isModalOpen && !showShortcutsDialog) {
        setShowShortcutsDialog(true);
      } else if (e.key === "Escape") {
        setIsModalOpen(false);
        setShowShortcutsDialog(false);
      } else if (e.key === "n" && !isModalOpen && (e.target as HTMLElement).tagName !== "INPUT") {
        setSelectedTask(undefined);
        setIsModalOpen(true);
      } else if (
        e.key === "/" &&
        !isModalOpen &&
        (e.target as HTMLElement).tagName !== "INPUT"
      ) {
        e.preventDefault();
        const searchInput = document.querySelector(".search-input") as HTMLInputElement;
        searchInput?.focus();
      } else if ((e.ctrlKey || e.metaKey) && e.key === "z" && !isModalOpen) {
        e.preventDefault();
        if (e.shiftKey) {
          actions.redo();
        } else {
          actions.undo();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [actions, isModalOpen, showShortcutsDialog]);

  const filteredTasks = actions.getFilteredTasks();

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string) => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
      const toastId = uid();
      const newToast: ToastMessage = {
        id: toastId,
        message,
        duration: 5500,
      };
      setToasts([newToast]);
      toastTimerRef.current = setTimeout(() => {
        removeToast(toastId);
      }, 5500);
    },
    [removeToast]
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const toggleSelect = useCallback((id: string) => {
    setSelected((prev) => {
      const newSelected = new Set(prev);
      if (newSelected.has(id)) {
        newSelected.delete(id);
      } else {
        newSelected.add(id);
      }
      return newSelected;
    });
  }, []);


  return (
    <div className="app" data-theme={state.theme}>
      {isMobile && sidebarOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.4)",
            zIndex: 30,
          }}
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="app-container">
        <Sidebar
          store={store}
          sidebarOpen={!isMobile || sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onShowToast={showToast}
          onDeleteProject={(projectId, projectName) => {
            setConfirmDialogState({
              title: `Delete project "${projectName}"?`,
              message: "Its tasks will move to no project.",
              isDangerous: true,
              onConfirm: () => {
                actions.deleteProject(projectId);
                setShowConfirmDialog(false);
              },
            });
            setShowConfirmDialog(true);
          }}
        />
        <div className="app-main">
          <Topbar
            store={store}
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            onFilterToggle={() => setFilterOpen(!filterOpen)}
            onAddTask={() => {
              setSelectedTask(undefined);
              setIsModalOpen(true);
            }}
            onSelectToggle={() => {
              setSelectMode((prev) => !prev);
              setSelected(new Set());
            }}
            filterOpen={filterOpen}
            selectMode={selectMode}
            isMobile={isMobile}
          />

          {state.currentView.type !== "stats" && (
            <FilterBar store={store} open={filterOpen} />
          )}

          {selectMode && state.currentView.type !== "stats" && (
            <BulkActionsBar
              selectedCount={selected.size}
              tasks={filteredTasks.map((t) => ({
                ...t,
                isSelected: selected.has(t.id),
              } as any))}
              store={store}
              onCancel={() => {
                setSelected(new Set());
                setSelectMode(false);
              }}
              onShowToast={showToast}
              onDeleteClick={(count) => {
                setConfirmDialogState({
                  title: `Delete ${count} task${count === 1 ? "" : "s"}?`,
                  message: "This can be undone right after with the Undo toast.",
                  isDangerous: true,
                  onConfirm: () => {
                    const selectedIds = Array.from(selected);
                    actions.deleteMultiple(selectedIds);
                    showToast(
                      count === 1
                        ? `1 task deleted`
                        : `${count} tasks deleted`
                    );
                    setSelected(new Set());
                    setSelectMode(false);
                    setShowConfirmDialog(false);
                  },
                });
                setShowConfirmDialog(true);
              }}
            />
          )}

          <div className="app-content">
            {state.currentView.type === "stats" ? (
              <StatsView store={store} />
            ) : (
              <TaskList
                tasks={filteredTasks}
                store={store}
                selected={selected}
                selectMode={selectMode}
                onToggleSelect={toggleSelect}
                onTaskClick={(task) => {
                  setSelectedTask(task);
                  setIsModalOpen(true);
                }}
                onShowToast={showToast}
              />
            )}
          </div>
        </div>
      </div>

      <TaskModal
        task={selectedTask}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTask(undefined);
        }}
        store={store}
        onDeleteClick={(taskToDelete) => {
          setConfirmDialogState({
            title: `Delete "${taskToDelete.title}"?`,
            message: "This can be undone right after with the Undo toast.",
            isDangerous: true,
            onConfirm: () => {
              actions.deleteTask(taskToDelete.id);
              showToast("1 task deleted");
              setIsModalOpen(false);
              setSelectedTask(undefined);
              setShowConfirmDialog(false);
            },
          });
          setShowConfirmDialog(true);
        }}
      />

      <ShortcutsDialog
        isOpen={showShortcutsDialog}
        onClose={() => setShowShortcutsDialog(false)}
      />

      {confirmDialogState && (
        <ConfirmDialog
          isOpen={showConfirmDialog}
          title={confirmDialogState.title}
          message={confirmDialogState.message}
          confirmText="Delete"
          cancelText="Cancel"
          isDangerous={confirmDialogState.isDangerous}
          onConfirm={() => {
            confirmDialogState.onConfirm();
          }}
          onCancel={() => setShowConfirmDialog(false)}
        />
      )}

      <Toast messages={toasts} onRemove={removeToast} />
    </div>
  );
}
