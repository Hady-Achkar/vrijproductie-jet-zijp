import { ReactNode } from "react";

export interface InsetProps {
  children: ReactNode;
  type?: "default" | "context" | "quote";
}

export function Inset({ children, type = "default" }: InsetProps) {
  const backgroundColor =
    type === "context" ? "#f0f4f8" : type === "quote" ? "#fffbf0" : "#f8f8f8";

  return (
    <div
      style={{
        margin: "2rem 0",
        padding: "1.5rem",
        backgroundColor,
        borderLeft: "4px solid #c41e3a",
        borderRadius: "4px",
        fontSize: "0.95rem",
      }}
    >
      {children}
    </div>
  );
}

export function ImageCaption({
  children,
  credit,
}: {
  children: ReactNode;
  credit?: string;
}) {
  return (
    <figcaption
      style={{
        marginTop: "0.5rem",
        fontSize: "0.85rem",
        color: "var(--text-secondary)",
        fontFamily: "var(--font-sans)",
        fontStyle: "italic",
      }}
    >
      {children}
      {credit && (
        <span style={{ display: "block", marginTop: "0.25rem" }}>
          {credit}
        </span>
      )}
    </figcaption>
  );
}
