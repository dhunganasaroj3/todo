import { useCallback, useState } from "react";
import type { Task } from "../types";
import type { TodoStore } from "../hooks/useTodoStore";
import { TaskCard } from "./TaskCard";
import "../styles/components/TaskList.css";

interface TaskListProps {
  tasks: Task[];
  store: TodoStore;
  selected: Set<string>;
  selectMode?: boolean;
  onTaskClick?: (task: Task) => void;
  onToggleSelect?: (id: string) => void;
  onShowToast?: (message: string) => void;
}

export function TaskList({
  tasks,
  store,
  selected,
  selectMode = false,
  onTaskClick,
  onToggleSelect,
  onShowToast,
}: TaskListProps) {
  const { state, actions } = store;
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  const toggleSelect = useCallback(
    (id: string) => {
      onToggleSelect?.(id);
    },
    [onToggleSelect]
  );

  const handleDragStart = useCallback(
    (e: React.DragEvent<HTMLDivElement>, taskId: string) => {
      setDraggedTaskId(taskId);
      e.dataTransfer.effectAllowed = "move";
    },
    []
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>, targetTaskId: string) => {
      e.preventDefault();
      if (!draggedTaskId || draggedTaskId === targetTaskId) return;

      actions.reorderTasks(draggedTaskId, targetTaskId);

      setDragOverId(null);
      setDraggedTaskId(null);
    },
    [draggedTaskId, actions]
  );

  const handleDragEnd = useCallback(() => {
    setDragOverId(null);
    setDraggedTaskId(null);
  }, []);

  if (tasks.length === 0) {
    return (
      <div className="task-list-empty">
        <div className="empty-state">
          <span className="material-symbols-rounded empty-icon">
            inbox
          </span>
          <h2>No tasks yet</h2>
          <p>Create your first task to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`task-list ${state.density}`}>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          isSelected={selected.has(task.id)}
          selectMode={selectMode}
          onToggle={() => {
            store.actions.toggleTask(task.id);
            onShowToast?.(`"${task.title}" completed`);
          }}
          onClick={(t) => {
            if (selectMode) {
              toggleSelect(t.id);
            } else {
              onTaskClick?.(t);
            }
          }}
          density={state.density}
          isDraggable={state.sort === "manual"}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onDragEnd={handleDragEnd}
          isDragOver={dragOverId === task.id}
        />
      ))}
    </div>
  );
}
