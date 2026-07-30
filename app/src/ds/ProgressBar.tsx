import React from "react";

interface ProgressBarProps {
  value?: number;
  label?: string;
  color?: string;
  height?: number;
  style?: React.CSSProperties;
}

export function ProgressBar({
  value = 0,
  label,
  color,
  height = 8,
  style = {},
}: ProgressBarProps) {
  const v = Math.max(0, Math.min(1, value));
  const ramp = v >= 0.7 ? "var(--green)" : v >= 0.4 ? "var(--amber)" : "var(--red)";
  const fill = color || (label ? ramp : "var(--primary)");

  return (
    <div style={{ width: "100%", ...style }}>
      {label && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 4,
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: "var(--on-surface-variant)",
            }}
          >
            {label}
          </span>
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: fill,
            }}
          >
            {Math.round(v * 100)}%
          </span>
        </div>
      )}
      <div
        style={{
          width: "100%",
          height: height,
          borderRadius: height / 2,
          background: "var(--surface-variant)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${v * 100}%`,
            background: fill,
            transition: "width .3s ease",
          }}
        />
      </div>
    </div>
  );
}
