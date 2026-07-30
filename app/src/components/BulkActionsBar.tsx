import { useCallback, useState } from "react";
import type { TodoStore } from "../hooks/useTodoStore";
import type { Task } from "../types";
import "../styles/components/BulkActionsBar.css";

interface BulkActionsBarProps {
  selectedCount: number;
  tasks: Task[];
  store: TodoStore;
  onCancel: () => void;
  onShowToast: (message: string) => void;
  onDeleteClick?: (count: number) => void;
}

export function BulkActionsBar({
  selectedCount,
  tasks,
  store,
  onCancel,
  onShowToast,
  onDeleteClick,
}: BulkActionsBarProps) {
  const { state, actions } = store;
  const [showMovePopover, setShowMovePopover] = useState(false);
  const [showTagPopover, setShowTagPopover] = useState(false);
  const [tagInput, setTagInput] = useState("");
  const selectedIds = new Set(
    tasks.filter((t) => (t as any).isSelected).map((t) => t.id)
  );

  const handleComplete = useCallback(() => {
    actions.completeMultiple(Array.from(selectedIds));
    onShowToast(
      selectedIds.size === 1
        ? `1 task completed`
        : `${selectedIds.size} tasks completed`
    );
    onCancel();
  }, [selectedIds, actions, onCancel, onShowToast]);

  const handleMove = useCallback(
    (projectId: string | null) => {
      const selectedTasks = Array.from(selectedIds);
      selectedTasks.forEach((id) => {
        const task = state.tasks.find((t) => t.id === id);
        if (task) {
          actions.updateTask({ ...task, projectId });
        }
      });
      onShowToast(
        selectedIds.size === 1 ? `1 task moved` : `${selectedIds.size} tasks moved`
      );
      setShowMovePopover(false);
      onCancel();
    },
    [selectedIds, state.tasks, actions, onCancel, onShowToast]
  );

  const handleAddTag = useCallback(() => {
    if (!tagInput.trim()) return;
    const selectedTasks = Array.from(selectedIds);
    selectedTasks.forEach((id) => {
      const task = state.tasks.find((t) => t.id === id);
      if (task) {
        const tags = new Set(task.tags);
        tags.add(tagInput.trim());
        actions.updateTask({ ...task, tags: Array.from(tags) });
      }
    });
    onShowToast(
      selectedIds.size === 1
        ? `Tag added to 1 task`
        : `Tag added to ${selectedIds.size} tasks`
    );
    setTagInput("");
    setShowTagPopover(false);
    onCancel();
  }, [selectedIds, tagInput, state.tasks, actions, onCancel, onShowToast]);

  const handleDelete = useCallback(() => {
    if (onDeleteClick) {
      onDeleteClick(selectedIds.size);
    } else {
      actions.deleteMultiple(Array.from(selectedIds));
      onShowToast(
        selectedIds.size === 1
          ? `1 task deleted`
          : `${selectedIds.size} tasks deleted`
      );
      onCancel();
    }
  }, [selectedIds, actions, onCancel, onShowToast, onDeleteClick]);

  return (
    <div className="bulk-actions-bar">
      <div className="bulk-select-info">
        <span>{selectedCount} selected</span>
      </div>
      <div className="bulk-actions-spacer" />
      <div className="bulk-actions">
        <button className="bulk-action" onClick={handleComplete}>
          <span className="material-symbols-rounded">check_circle</span>
          Complete
        </button>

        <div className="bulk-action-popover-wrapper">
          <button
            className="bulk-action"
            onClick={() => setShowMovePopover(!showMovePopover)}
          >
            <span className="material-symbols-rounded">folder_open</span>
            Move to…
          </button>
          {showMovePopover && (
            <div className="bulk-action-popover">
              <button
                className="popover-option"
                onClick={() => handleMove(null)}
              >
                No project
              </button>
              {state.projects.map((project) => (
                <button
                  key={project.id}
                  className="popover-option"
                  onClick={() => handleMove(project.id)}
                >
                  {project.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="bulk-action-popover-wrapper">
          <button
            className="bulk-action"
            onClick={() => setShowTagPopover(!showTagPopover)}
          >
            <span className="material-symbols-rounded">label</span>
            Add tag
          </button>
          {showTagPopover && (
            <div className="bulk-action-popover">
              <input
                type="text"
                className="tag-input"
                placeholder="Type tag…"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleAddTag();
                  }
                }}
                autoFocus
              />
            </div>
          )}
        </div>

        <button className="bulk-action bulk-action-delete" onClick={handleDelete}>
          <span className="material-symbols-rounded">delete</span>
          Delete
        </button>

        <button className="bulk-action-cancel" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
