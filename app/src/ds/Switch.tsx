interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export function Switch({ checked = false, onChange, disabled = false }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange && onChange(!checked)}
      style={{
        width: 52,
        height: 32,
        borderRadius: 999,
        border: checked ? "2px solid var(--primary)" : "2px solid var(--outline)",
        background: checked ? "var(--primary)" : "var(--surface-variant)",
        padding: 0,
        position: "relative",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.38 : 1,
        transition: "background .18s ease, border-color .18s ease",
      }}
    >
      <span
        style={{
          position: "absolute",
          top: "50%",
          left: checked ? 26 : 6,
          width: checked ? 20 : 14,
          height: checked ? 20 : 14,
          borderRadius: 999,
          background: checked ? "var(--on-primary)" : "var(--on-surface-variant)",
          transform: "translateY(-50%)",
          transition: "left .18s ease, width .18s ease, height .18s ease",
        }}
      />
    </button>
  );
}
