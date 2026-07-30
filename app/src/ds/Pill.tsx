import React from "react";

interface PillProps extends React.HTMLAttributes<HTMLSpanElement> {
  children?: React.ReactNode;
  tone?: "neutral" | "primary" | "success" | "error";
}

export function Pill({ children, tone = "neutral", style = {}, ...rest }: PillProps) {
  const tones = {
    neutral: {
      background: "var(--surface-variant)",
      color: "var(--on-surface-variant)",
    },
    primary: {
      background: "var(--primary-tint)",
      color: "var(--primary)",
    },
    success: {
      background: "var(--green-tint)",
      color: "var(--green)",
    },
    error: {
      background: "var(--red-tint)",
      color: "var(--red)",
    },
  };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: "4px 10px",
        borderRadius: "var(--radius-pill)",
        fontSize: 12,
        fontWeight: 500,
        lineHeight: 1.3,
        ...tones[tone],
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
