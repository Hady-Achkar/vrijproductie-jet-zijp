"use client";

import { useRef } from "react";
import { useScrollObserver } from "@/hooks/useScrollObserver";

export interface TimelineEvent {
  year: string;
  month?: string;
  title: string;
  description?: string;
}

export interface TimelineProps {
  events: TimelineEvent[];
  orientation?: "vertical" | "horizontal";
}

export function Timeline({ events, orientation = "vertical" }: TimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useScrollObserver("timeline", timelineRef);

  // Calculate visible events with smoother progression
  // Start showing events when scroll progress reaches 20%, fully visible at 80%
  const adjustedProgress = Math.max(0, Math.min(1, (scrollProgress.progress - 0.2) / 0.6));
  const visibleEventsCount = Math.ceil(adjustedProgress * events.length);

  if (orientation === "horizontal") {
    return (
      <div
        ref={timelineRef}
        style={{
          margin: "3rem 0",
          padding: "2rem 0",
          overflowX: "auto",
          overflowY: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "2rem",
            minWidth: "max-content",
            position: "relative",
            paddingBottom: "1rem",
          }}
        >
          {/* Connecting line */}
          <div
            style={{
              position: "absolute",
              top: "24px",
              left: "0",
              right: "0",
              height: "2px",
              backgroundColor: "#e5e5e5",
              zIndex: 0,
            }}
          />

          {events.map((event, index) => {
            const isVisible = index < visibleEventsCount;
            return (
            <div
              key={index}
              style={{
                minWidth: "200px",
                maxWidth: "250px",
                position: "relative",
                opacity: isVisible ? 1 : 0.2,
                transform: isVisible
                    ? "translateY(0)"
                    : "translateY(20px)",
                transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                transitionDelay: `${index * 0.05}s`,
              }}
            >
              {/* Dot */}
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  backgroundColor: isVisible ? "#c41e3a" : "#e5e5e5",
                  margin: "0 auto 1rem",
                  position: "relative",
                  zIndex: 1,
                  transition: "background-color 0.4s ease",
                }}
              />

              {/* Content */}
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                    marginBottom: "0.5rem",
                    color: "#c41e3a",
                  }}
                >
                  {event.month ? `${event.month} ` : ""}
                  {event.year}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    marginBottom: "0.25rem",
                  }}
                >
                  {event.title}
                </div>
                {event.description && (
                  <div
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.4,
                    }}
                  >
                    {event.description}
                  </div>
                )}
              </div>
            </div>
          );
          })}
        </div>
      </div>
    );
  }

  // Vertical orientation
  return (
    <div
      ref={timelineRef}
      style={{
        margin: "3rem 0",
        position: "relative",
        paddingLeft: "3rem",
      }}
    >
      {/* Vertical line */}
      <div
        style={{
          position: "absolute",
          left: "20px",
          top: "0",
          bottom: "0",
          width: "2px",
          backgroundColor: "#e5e5e5",
        }}
      />

      {events.map((event, index) => {
        const isVisible = index < visibleEventsCount;
        return (
        <div
          key={index}
          style={{
            position: "relative",
            marginBottom: "2.5rem",
            opacity: isVisible ? 1 : 0.2,
            transform: isVisible ? "translateX(0)" : "translateX(-20px)",
            transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
            transitionDelay: `${index * 0.05}s`,
          }}
        >
          {/* Dot */}
          <div
            style={{
              position: "absolute",
              left: "-2.85rem",
              top: "4px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              backgroundColor: isVisible ? "#c41e3a" : "#e5e5e5",
              border: "3px solid var(--background)",
              transition: "background-color 0.4s ease",
            }}
          />

          {/* Content */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 700,
                fontSize: "0.875rem",
                marginBottom: "0.25rem",
                color: "#c41e3a",
              }}
            >
              {event.month ? `${event.month} ` : ""}
              {event.year}
            </div>
            <div
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "1rem",
                fontWeight: 600,
                marginBottom: "0.25rem",
              }}
            >
              {event.title}
            </div>
            {event.description && (
              <div
                style={{
                  fontSize: "0.9rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.5,
                }}
              >
                {event.description}
              </div>
            )}
          </div>
        </div>
      );
      })}
    </div>
  );
}
