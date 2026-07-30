import { useMemo } from "react";
import type { Task } from "../types";
import { Pill, Chip } from "../ds";
import { formatDueLabel } from "../lib/todo";
import "../styles/components/TaskCard.css";

interface TaskCardProps {
  task: Task;
  isSelected?: boolean;
  selectMode?: boolean;
  onToggle?: (id: string) => void;
  onClick?: (task: Task) => void;
  density?: "comfortable" | "compact";
  isDraggable?: boolean;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>, taskId: string) => void;
  onDragOver?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop?: (e: React.DragEvent<HTMLDivElement>, taskId: string) => void;
  onDragEnd?: (e: React.DragEvent<HTMLDivElement>) => void;
  isDragOver?: boolean;
}

export function TaskCard({
  task,
  isSelected = false,
  selectMode = false,
  onToggle,
  onClick,
  density = "comfortable",
  isDraggable = false,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDragOver = false,
}: TaskCardProps) {
  const dueLabel = formatDueLabel(task.dueDate, task.dueTime);

  const isOverdue = useMemo(() => {
    if (!task.dueDate || task.completed) return false;
    return new Date(task.dueDate) < new Date();
  }, [task.dueDate, task.completed]);

  return (
    <div
      className={`task-card ${task.completed ? "completed" : ""} ${isOverdue ? "overdue" : ""} ${density} ${isDragOver ? "drag-over" : ""}`}
      onClick={() => onClick?.(task)}
      draggable={isDraggable}
      onDragStart={(e) => onDragStart?.(e, task.id)}
      onDragOver={(e) => {
        if (isDraggable) {
          e.preventDefault();
          onDragOver?.(e);
        }
      }}
      onDrop={(e) => onDrop?.(e, task.id)}
      onDragEnd={onDragEnd}
    >
      <div className="task-card-left">
        {selectMode ? (
          <button
            className={`select-checkbox ${isSelected ? "checked" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              onClick?.(task);
            }}
            aria-label="Select task"
          >
            {isSelected && (
              <span className="material-symbols-rounded">check</span>
            )}
          </button>
        ) : (
          <button
            className={`task-checkbox priority-${task.priority}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggle?.(task.id);
            }}
            aria-label="Toggle task"
          >
            <input
              type="checkbox"
              checked={task.completed}
              readOnly
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      <div className="task-card-content">
        <div className="task-title-row">
          <span className="task-title">{task.title}</span>
          {task.priority !== "medium" && (
            <Pill
              tone={task.priority === "urgent" ? "error" : task.priority === "high" ? "primary" : "neutral"}
              className="task-priority"
            >
              {task.priority}
            </Pill>
          )}
        </div>

        {task.notes && (
          <p className="task-notes">{task.notes}</p>
        )}

        <div className="task-metadata">
          {task.dueDate && (
            <div
              className={`due-label ${isOverdue ? "overdue" : task.dueDate === new Date().toISOString().split("T")[0] ? "today" : ""}`}
            >
              <span className="material-symbols-rounded">event</span>
              <span>{dueLabel}</span>
            </div>
          )}

          {task.tags.length > 0 && (
            <div className="tags">
              {task.tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>
          )}

          {task.subtasks.length > 0 && (
            <div className="subtasks-summary">
              <span className="material-symbols-rounded">checklist</span>
              <span>
                {task.subtasks.filter((s) => s.done).length}/{task.subtasks.length}
              </span>
            </div>
          )}
        </div>
      </div>

      {task.recurrence !== "none" && (
        <div className="task-recurrence">
          <span className="material-symbols-rounded">repeat</span>
        </div>
      )}
    </div>
  );
}
