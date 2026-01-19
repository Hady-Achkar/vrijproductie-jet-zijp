"use client";

import { ReactNode, forwardRef } from "react";

export interface ChapterProps {
  id: string;
  title?: string;
  children: ReactNode;
  className?: string;
  fullBleed?: boolean;
}

export const Chapter = forwardRef<HTMLElement, ChapterProps>(
  ({ id, title, children, className = "", fullBleed = false }, ref) => {
    return (
      <section
        ref={ref}
        id={id}
        data-chapter-id={id}
        className={`chapter ${fullBleed ? "full-bleed" : ""} ${className}`}
        style={{
          minHeight: "60vh",
          paddingTop: "var(--section-spacing)",
          paddingBottom: "var(--section-spacing)",
        }}
      >
        <div className={fullBleed ? "" : "longread-article"}>
          {title && (
            <h2
              style={{
                fontSize: "2rem",
                fontWeight: 700,
                marginBottom: "2rem",
                fontFamily: "var(--font-sans)",
              }}
            >
              {title}
            </h2>
          )}
          {children}
        </div>
      </section>
    );
  }
);

Chapter.displayName = "Chapter";
