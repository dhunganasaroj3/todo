import React from "react";

interface StatBlockProps {
  label?: string;
  value: string | number;
  tone?: "neutral" | "success" | "warning" | "error";
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}

export function StatBlock({
  label,
  value,
  tone = "neutral",
  icon,
  style = {},
}: StatBlockProps) {
  const tones = {
    neutral: {
      background: "var(--surface-variant)",
      color: "var(--on-surface)",
      accentColor: "var(--on-surface-variant)",
    },
    success: {
      background: "var(--green-tint)",
      color: "var(--green)",
      accentColor: "var(--green)",
    },
    warning: {
      background: "var(--amber-tint)",
      color: "var(--amber)",
      accentColor: "var(--amber)",
    },
    error: {
      background: "var(--red-tint)",
      color: "var(--red)",
      accentColor: "var(--red)",
    },
  };

  const t = tones[tone];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 8,
        padding: 16,
        borderRadius: "var(--radius-card)",
        background: t.background,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        {icon && (
          <span
            className={typeof icon === "string" ? "material-symbols-rounded" : undefined}
            style={{
              fontSize: 24,
              color: t.accentColor,
            }}
          >
            {icon}
          </span>
        )}
        {label && (
          <span
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: t.accentColor,
              textTransform: "uppercase",
              letterSpacing: "0.2px",
            }}
          >
            {label}
          </span>
        )}
      </div>
      <span
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: t.color,
          lineHeight: 1,
        }}
      >
        {value}
      </span>
    </div>
  );
}
