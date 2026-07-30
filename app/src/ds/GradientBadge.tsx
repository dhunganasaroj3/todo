import React from "react";

interface GradientBadgeProps {
  icon: string | React.ReactNode;
  gradient?: string;
  size?: number;
  style?: React.CSSProperties;
}

export function GradientBadge({
  icon,
  gradient = "var(--grad-nrb)",
  size = 44,
  style = {},
}: GradientBadgeProps) {
  const isGlyph = typeof icon === "string";

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size / 3),
        background: gradient,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
        ...style,
      }}
    >
      {isGlyph ? (
        <span
          className="material-symbols-rounded"
          style={{
            fontFamily: "Material Symbols Rounded",
            fontSize: Math.round(size * 0.55),
            color: "#fff",
            fontVariationSettings: "'FILL' 1",
            lineHeight: 1,
          }}
        >
          {icon}
        </span>
      ) : (
        icon
      )}
    </div>
  );
}
