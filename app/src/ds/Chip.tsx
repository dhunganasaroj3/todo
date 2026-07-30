import React from "react";

interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  fullWidth?: boolean;
}

export function Chip({
  children,
  selected = false,
  onClick,
  fullWidth = false,
  style = {},
  ...rest
}: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: fullWidth ? "flex-start" : "center",
        gap: 8,
        width: fullWidth ? "100%" : "auto",
        padding: "9px 14px",
        borderRadius: "var(--radius-chip)",
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        fontWeight: 500,
        cursor: "pointer",
        background: selected ? "var(--primary-container)" : "var(--surface-variant)",
        color: selected ? "var(--on-primary-container)" : "var(--on-surface-variant)",
        border: selected ? "1.5px solid var(--primary)" : "1.5px solid transparent",
        transition: "background .15s ease, border-color .15s ease",
        ...style,
      }}
      {...rest}
    >
      {selected && (
        <span
          className="material-symbols-rounded"
          style={{
            fontFamily: "Material Symbols Rounded",
            fontSize: 18,
            fontVariationSettings: "'FILL' 1",
          }}
        >
          check
        </span>
      )}
      {children}
    </button>
  );
}
