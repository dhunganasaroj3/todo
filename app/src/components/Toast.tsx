import { useEffect } from "react";
import "../styles/components/Toast.css";

export interface ToastMessage {
  id: string;
  message: string;
  type?: "success" | "error" | "info" | "warning";
  duration?: number;
}

interface ToastProps {
  messages: ToastMessage[];
  onRemove: (id: string) => void;
}

export function Toast({ messages, onRemove }: ToastProps) {
  useEffect(() => {
    const timers = messages.map((msg) => {
      const timer = setTimeout(() => {
        onRemove(msg.id);
      }, msg.duration || 3000);
      return timer;
    });

    return () => timers.forEach((t) => clearTimeout(t));
  }, [messages, onRemove]);

  if (messages.length === 0) return null;

  return (
    <div className="toast-container">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`toast toast-${msg.type || "info"}`}
          onClick={() => onRemove(msg.id)}
        >
          <span className="toast-message">{msg.message}</span>
          <button
            className="toast-close"
            onClick={(e) => {
              e.stopPropagation();
              onRemove(msg.id);
            }}
          >
            <span className="material-symbols-rounded">close</span>
          </button>
        </div>
      ))}
    </div>
  );
}
