import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: "filled" | "tonal" | "outlined" | "text" | "destructive";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export function Button({
  children,
  variant = "filled",
  size = "md",
  fullWidth = false,
  disabled = false,
  icon = null,
  onClick,
  style = {},
  ...rest
}: ButtonProps) {
  const sizes = {
    sm: { padding: "8px 16px", fontSize: 13, minHeight: 36 },
    md: { padding: "11px 24px", fontSize: 14, minHeight: 44 },
    lg: { padding: "14px 28px", fontSize: 15, minHeight: 52 },
  };

  const palettes = {
    filled: {
      background: "var(--primary)",
      color: "var(--on-primary)",
      border: "none",
    },
    tonal: {
      background: "var(--primary-container)",
      color: "var(--on-primary-container)",
      border: "none",
    },
    outlined: {
      background: "transparent",
      color: "var(--primary)",
      border: "1.5px solid var(--outline)",
    },
    text: {
      background: "transparent",
      color: "var(--primary)",
      border: "none",
    },
    destructive: {
      background: "var(--error)",
      color: "#fff",
      border: "none",
    },
  };

  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    letterSpacing: "0.1px",
    borderRadius: "var(--radius-pill)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.38 : 1,
    width: fullWidth ? "100%" : "auto",
    transition: "filter .15s ease, transform .05s ease",
    ...sizes[size],
    ...palettes[variant],
    ...style,
  } as const;

  return (
    <button
      type="button"
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      style={base as React.CSSProperties}
      onMouseDown={(e) => {
        if (!disabled) (e.currentTarget as any).style.transform = "scale(0.98)";
      }}
      onMouseUp={(e) => {
        (e.currentTarget as any).style.transform = "scale(1)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as any).style.transform = "scale(1)";
        (e.currentTarget as any).style.filter = "none";
      }}
      onMouseEnter={(e) => {
        if (!disabled) (e.currentTarget as any).style.filter = "brightness(0.95)";
      }}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
