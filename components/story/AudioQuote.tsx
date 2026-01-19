"use client";

import { useRef, useState } from "react";

export interface AudioQuoteProps {
  speaker: "Wissam" | "Salam";
  timecode?: string;
  audioSrc?: string;
}

export function AudioQuote({
  speaker,
  timecode,
  audioSrc,
}: AudioQuoteProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const handlePlayPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const current = audioRef.current.currentTime;
    const duration = audioRef.current.duration;
    setProgress((current / duration) * 100);
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  return (
    <div
      className="audio-quote"
      style={{
        margin: "2rem 0",
        padding: "1rem 1.25rem",
        backgroundColor: speaker === "Wissam" ? "#fafafa" : "#f7f9fc",
        borderLeft: `3px solid ${speaker === "Wissam" ? "#c41e3a" : "#2563eb"}`,
        borderRadius: "4px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        <button
          onClick={handlePlayPause}
          aria-label={isPlaying ? "Pause audio" : "Play audio"}
          style={{
            width: "44px",
            height: "44px",
            minWidth: "44px",
            borderRadius: "50%",
            border: "none",
            backgroundColor: speaker === "Wissam" ? "#c41e3a" : "#2563eb",
            color: "white",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.1rem",
            transition: "all 0.2s ease",
          }}
        >
          {isPlaying ? "⏸" : "▶"}
        </button>

        <div style={{ flex: 1 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "0.5rem",
              fontFamily: "var(--font-sans)",
            }}
          >
            <span
              style={{
                fontWeight: 600,
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.03em",
                color: speaker === "Wissam" ? "#c41e3a" : "#2563eb",
              }}
            >
              {speaker}
            </span>
            {timecode && (
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                {timecode}
              </span>
            )}
          </div>

          <div
            style={{
              height: "4px",
              backgroundColor: "#e5e5e5",
              borderRadius: "2px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                backgroundColor: speaker === "Wissam" ? "#c41e3a" : "#2563eb",
                transition: "width 0.1s linear",
              }}
            />
          </div>
        </div>
      </div>

      {audioSrc && (
        <audio
          ref={audioRef}
          src={audioSrc}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
          preload="metadata"
          style={{ display: "none" }}
        />
      )}
    </div>
  );
}
