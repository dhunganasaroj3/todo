import React from "react";

interface SectionLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function SectionLabel({ children, style = {}, ...rest }: SectionLabelProps) {
  return (
    <div
      style={{
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: "0.4px",
        textTransform: "uppercase",
        color: "var(--on-surface-variant)",
        padding: "4px 0 2px 4px",
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
