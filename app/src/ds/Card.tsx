import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  variant?: "surface" | "sunken" | "primary";
  onClick?: () => void;
  padding?: number;
}

export function Card({
  children,
  variant = "surface",
  onClick,
  padding = 16,
  style = {},
  ...rest
}: CardProps) {
  const fills = {
    surface: {
      background: "var(--surface-card)",
      boxShadow: "var(--shadow-card)",
    },
    sunken: {
      background: "var(--surface-variant)",
      boxShadow: "none",
    },
    primary: {
      background: "var(--primary-container)",
      boxShadow: "none",
    },
  };

  const base = {
    borderRadius: "var(--radius-card)",
    padding,
    cursor: onClick ? "pointer" : "default",
    transition: "filter .15s ease",
    ...fills[variant],
    ...style,
  } as const;

  return (
    <div
      onClick={onClick}
      style={base as React.CSSProperties}
      onMouseEnter={(e) => {
        if (onClick) (e.currentTarget as any).style.filter = "brightness(0.98)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as any).style.filter = "none";
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
