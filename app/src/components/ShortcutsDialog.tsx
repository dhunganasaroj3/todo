import { Button } from "../ds";
import "../styles/components/ShortcutsDialog.css";

interface ShortcutsDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const shortcuts = [
  { key: "N", description: "New task" },
  { key: "/", description: "Search" },
  { key: "?", description: "Show shortcuts" },
  { key: "Esc", description: "Close dialog / Clear search" },
  { key: "Cmd/Ctrl + Z", description: "Undo" },
  { key: "Cmd/Ctrl + Shift + Z", description: "Redo" },
];

export function ShortcutsDialog({ isOpen, onClose }: ShortcutsDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="dialog-overlay" onClick={onClose}>
      <div className="dialog-content" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-header">
          <h2>Keyboard Shortcuts</h2>
          <button className="dialog-close" onClick={onClose}>
            <span className="material-symbols-rounded">close</span>
          </button>
        </div>
        <div className="shortcuts-list">
          {shortcuts.map((shortcut) => (
            <div key={shortcut.key} className="shortcut-item">
              <kbd className="shortcut-key">{shortcut.key}</kbd>
              <span className="shortcut-desc">{shortcut.description}</span>
            </div>
          ))}
        </div>
        <div className="dialog-footer">
          <Button onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
}
