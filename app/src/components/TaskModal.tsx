import { useState, useEffect } from "react";
import type { Task, Subtask, Priority, Recurrence } from "../types";
import type { TodoStore } from "../hooks/useTodoStore";
import { Button, Chip } from "../ds";
import "../styles/components/TaskModal.css";

const PRIORITIES: Priority[] = ["low", "medium", "high", "urgent"];

interface TaskModalProps {
  task?: Task;
  isOpen: boolean;
  onClose: () => void;
  store: TodoStore;
  onDeleteClick?: (task: Task) => void;
}

export function TaskModal({ task, isOpen, onClose, store, onDeleteClick }: TaskModalProps) {
  const { state, actions } = store;
  const [formData, setFormData] = useState<Partial<Task>>(task || {});
  const [subtasks, setSubtasks] = useState<Subtask[]>(task?.subtasks || []);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [titleError, setTitleError] = useState(false);

  useEffect(() => {
    if (task) {
      setFormData(task);
      setSubtasks(task.subtasks);
    } else {
      setFormData({});
      setSubtasks([]);
    }
    setTagsInput("");
    setTitleError(false);
  }, [task, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!formData.title?.trim()) {
      setTitleError(true);
      return;
    }

    if (task) {
      actions.updateTask({
        ...task,
        ...formData,
        subtasks,
      } as Task);
    } else {
      actions.createTask({
        ...formData,
        subtasks,
      });
    }

    onClose();
  };

  const handleAddSubtask = () => {
    if (newSubtaskTitle.trim()) {
      setSubtasks([
        ...subtasks,
        {
          id: Math.random().toString(36).slice(2),
          title: newSubtaskTitle,
          done: false,
        },
      ]);
      setNewSubtaskTitle("");
    }
  };

  const handleDeleteSubtask = (id: string) => {
    setSubtasks(subtasks.filter((s) => s.id !== id));
  };

  const handleSubtaskToggle = (id: string) => {
    if (task) {
      actions.setSubtaskDone(
        task.id,
        id,
        !subtasks.find((s) => s.id === id)?.done
      );
    }
    setSubtasks(
      subtasks.map((s) =>
        s.id === id ? { ...s, done: !s.done } : s
      )
    );
  };

  const projects = state.projects;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{task ? "Edit Task" : "New Task"}</h2>
          <button className="modal-close" onClick={onClose}>
            <span className="material-symbols-rounded">close</span>
          </button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={formData.title || ""}
              onChange={(e) => {
                setFormData({ ...formData, title: e.target.value });
                if (titleError) setTitleError(false);
              }}
              placeholder="Task title"
              className={`form-input${titleError ? " form-input-error" : ""}`}
            />
            {titleError && (
              <span className="form-error-text">Title is required</span>
            )}
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea
              value={formData.notes || ""}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              placeholder="Add notes..."
              className="form-textarea"
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Project</label>
              <select
                value={formData.projectId || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    projectId: e.target.value || null,
                  })
                }
                className="form-select"
              >
                <option value="">None</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Repeats</label>
              <select
                value={formData.recurrence || "none"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    recurrence: e.target.value as Recurrence,
                  })
                }
                className="form-select"
              >
                <option value="none">Does not repeat</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Priority</label>
            <div className="priority-group">
              {PRIORITIES.map((p) => (
                <Chip
                  key={p}
                  selected={(formData.priority || "medium") === p}
                  onClick={() => setFormData({ ...formData, priority: p })}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </Chip>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Due Date</label>
              <input
                type="date"
                value={formData.dueDate || ""}
                onChange={(e) =>
                  setFormData({ ...formData, dueDate: e.target.value || null })
                }
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>Due Time</label>
              <input
                type="time"
                value={formData.dueTime || ""}
                onChange={(e) =>
                  setFormData({ ...formData, dueTime: e.target.value })
                }
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Tags</label>
            <div className="tags-input-row">
              {formData.tags?.map((tag) => (
                <span key={tag} className="tag-chip">
                  #{tag}
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        tags: formData.tags?.filter((t) => t !== tag),
                      })
                    }
                    aria-label={`Remove tag ${tag}`}
                  >
                    <span className="material-symbols-rounded">close</span>
                  </button>
                </span>
              ))}
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === ",") {
                    e.preventDefault();
                    const newTag = tagsInput.trim();
                    if (newTag && !formData.tags?.includes(newTag)) {
                      setFormData({
                        ...formData,
                        tags: [...(formData.tags || []), newTag],
                      });
                    }
                    setTagsInput("");
                  } else if (e.key === "Backspace" && !tagsInput && formData.tags?.length) {
                    setFormData({
                      ...formData,
                      tags: formData.tags.slice(0, -1),
                    });
                  }
                }}
                placeholder="Add tag, Enter"
                className="tags-plain-input"
              />
            </div>
          </div>

          <div className="subtasks-section">
            <h3>Subtasks</h3>
            <div className="subtasks-list">
              {subtasks.map((subtask) => (
                <div key={subtask.id} className="subtask-item">
                  <label className="subtask-checkbox">
                    <input
                      type="checkbox"
                      checked={subtask.done}
                      onChange={() => handleSubtaskToggle(subtask.id)}
                    />
                    <span>{subtask.title}</span>
                  </label>
                  <button
                    className="subtask-delete"
                    onClick={() => handleDeleteSubtask(subtask.id)}
                  >
                    <span className="material-symbols-rounded">delete</span>
                  </button>
                </div>
              ))}
            </div>

            <div className="subtask-input">
              <input
                type="text"
                value={newSubtaskTitle}
                onChange={(e) => setNewSubtaskTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleAddSubtask();
                  }
                }}
                placeholder="Add a subtask..."
                className="form-input"
              />
              <button className="subtask-add" onClick={handleAddSubtask}>
                <span className="material-symbols-rounded">add</span>
              </button>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          {task && (
            <Button
              variant="destructive"
              onClick={() => {
                if (onDeleteClick) {
                  onDeleteClick(task);
                } else {
                  actions.deleteTask(task.id);
                  onClose();
                }
              }}
            >
              Delete
            </Button>
          )}
          <div className="modal-actions">
            <Button variant="outlined" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              {task ? "Save" : "Create"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
