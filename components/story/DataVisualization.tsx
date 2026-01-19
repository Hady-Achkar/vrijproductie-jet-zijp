"use client";

import { useRef, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  Area,
  ComposedChart,
} from "recharts";
import { useScrollObserver } from "@/hooks/useScrollObserver";

export interface DataPoint {
  label: string;
  value: number;
  annotation?: string;
}

export interface DataVisualizationProps {
  data: DataPoint[];
  type?: "bar" | "line";
  title?: string;
  description?: string;
  yAxisLabel?: string;
  xAxisLabel?: string;
}

export function DataVisualization({
  data,
  type = "bar",
  title,
  description,
  yAxisLabel,
}: DataVisualizationProps) {
  const vizRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useScrollObserver("data-viz", vizRef);

  const visibleData = useMemo(() => {
    const visibleDataCount = Math.ceil(scrollProgress.progress * data.length);
    return data.slice(0, Math.max(1, visibleDataCount));
  }, [scrollProgress.progress, data]);

  return (
    <div
      ref={vizRef}
      style={{
        margin: "3rem 0",
        padding: "2rem",
        backgroundColor: "#f8f8f8",
        borderRadius: "8px",
      }}
    >
      {title && (
        <h3
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "1.5rem",
            fontWeight: 700,
            marginBottom: "0.5rem",
          }}
        >
          {title}
        </h3>
      )}

      {description && (
        <p
          style={{
            color: "var(--text-secondary)",
            marginBottom: "2rem",
            fontSize: "0.95rem",
          }}
        >
          {description}
        </p>
      )}

      <ResponsiveContainer width="100%" height={400}>
        {type === "bar" ? (
          <BarChart
            data={visibleData}
            margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
            <XAxis
              dataKey="label"
              angle={-45}
              textAnchor="end"
              height={100}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.85rem",
              }}
            />
            <YAxis
              label={{
                value: yAxisLabel || "",
                angle: -90,
                position: "insideLeft",
                style: {
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.85rem",
                },
              }}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.85rem",
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e5e5",
                borderRadius: "4px",
                fontFamily: "var(--font-sans)",
              }}
            />
            <Bar dataKey="value" fill="#c41e3a" animationDuration={1000} />
          </BarChart>
        ) : (
          <LineChart
            data={visibleData}
            margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
            <XAxis
              dataKey="label"
              angle={-45}
              textAnchor="end"
              height={100}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.85rem",
              }}
            />
            <YAxis
              label={{
                value: yAxisLabel || "",
                angle: -90,
                position: "insideLeft",
                style: {
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.85rem",
                },
              }}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.85rem",
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e5e5",
                borderRadius: "4px",
                fontFamily: "var(--font-sans)",
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#c41e3a"
              strokeWidth={3}
              dot={{ fill: "#c41e3a", r: 4 }}
              animationDuration={1000}
            />
          </LineChart>
        )}
      </ResponsiveContainer>

      {/* Annotations */}
      {visibleData.some((d) => d.annotation) && (
        <div style={{ marginTop: "1.5rem" }}>
          {visibleData
            .filter((d) => d.annotation)
            .map((d, index) => (
              <div
                key={index}
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-secondary)",
                  marginBottom: "0.5rem",
                  fontFamily: "var(--font-sans)",
                }}
              >
                <strong>{d.label}:</strong> {d.annotation}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

// Custom tooltip for the asylum chart
function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string; color: string }>; label?: string }) {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          backgroundColor: "white",
          border: "1px solid #e5e5e5",
          borderRadius: "8px",
          padding: "12px 16px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          fontFamily: "var(--font-sans)",
        }}
      >
        <p style={{ fontWeight: 600, marginBottom: "8px", color: "#111" }}>{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color, fontSize: "0.9rem", margin: "4px 0" }}>
            {entry.dataKey === "asielverzoeken" ? "Eerste asielverzoeken" : "Nareizigers"}: {entry.value.toLocaleString("nl-NL")}
          </p>
        ))}
        <p style={{ fontSize: "0.85rem", color: "#666", marginTop: "8px", borderTop: "1px solid #eee", paddingTop: "8px" }}>
          Totaal: {payload.reduce((sum, entry) => sum + entry.value, 0).toLocaleString("nl-NL")}
        </p>
      </div>
    );
  }
  return null;
}

// Specialized component for Syrian diaspora data - CBS official data
export function SyrianDiasporaChart() {
  // Syrian first asylum applications in the Netherlands (CBS Open Data)
  const data = [
    { label: "2010", asielverzoeken: 125 },
    { label: "2015", asielverzoeken: 18675 },
    { label: "2020", asielverzoeken: 4070 },
    { label: "2021", asielverzoeken: 8380 },
    { label: "2022", asielverzoeken: 12650 },
    { label: "2023", asielverzoeken: 13030 },
    { label: "2024", asielverzoeken: 11525 },
  ];

  const totalAsylum = data.reduce((sum, d) => sum + d.asielverzoeken, 0);
  const peakYear = data.reduce((max, d) => d.asielverzoeken > max.asielverzoeken ? d : max, data[0]);

  return (
    <div
      style={{
        margin: "3rem 0",
        padding: "2rem",
        backgroundColor: "#fafafa",
        borderRadius: "12px",
        border: "1px solid #eaeaea",
      }}
    >
      <div style={{ marginBottom: "1.5rem" }}>
        <h3
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "1.25rem",
            fontWeight: 700,
            marginBottom: "0.5rem",
            color: "#111",
          }}
        >
          Syrische asielaanvragen in Nederland
        </h3>
        <p
          style={{
            color: "#666",
            fontSize: "0.9rem",
            lineHeight: 1.5,
          }}
        >
          Eerste asielverzoeken per jaar (2010–2024)
        </p>
      </div>

      {/* Key stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        <div
          style={{
            backgroundColor: "white",
            padding: "1rem",
            borderRadius: "8px",
            border: "1px solid #eee",
          }}
        >
          <p style={{ fontSize: "0.75rem", color: "#666", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>
            Piekjaar
          </p>
          <p style={{ fontSize: "1.5rem", fontWeight: 700, color: "#c41e3a" }}>{peakYear.asielverzoeken.toLocaleString("nl-NL")}</p>
          <p style={{ fontSize: "0.8rem", color: "#888" }}>{peakYear.label}</p>
        </div>
        <div
          style={{
            backgroundColor: "white",
            padding: "1rem",
            borderRadius: "8px",
            border: "1px solid #eee",
          }}
        >
          <p style={{ fontSize: "0.75rem", color: "#666", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>
            Voor de crisis
          </p>
          <p style={{ fontSize: "1.5rem", fontWeight: 700, color: "#c41e3a" }}>125</p>
          <p style={{ fontSize: "0.8rem", color: "#888" }}>2010</p>
        </div>
        <div
          style={{
            backgroundColor: "white",
            padding: "1rem",
            borderRadius: "8px",
            border: "1px solid #eee",
          }}
        >
          <p style={{ fontSize: "0.75rem", color: "#666", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>
            Totaal getoond
          </p>
          <p style={{ fontSize: "1.5rem", fontWeight: 700, color: "#111" }}>{totalAsylum.toLocaleString("nl-NL")}</p>
          <p style={{ fontSize: "0.8rem", color: "#888" }}>asielverzoeken</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 20 }}
        >
          <defs>
            <linearGradient id="colorAsiel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#c41e3a" stopOpacity={0.1} />
              <stop offset="95%" stopColor="#c41e3a" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#eee" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: "#666" }}
            tickLine={false}
            axisLine={{ stroke: "#eee" }}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#666" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => value.toLocaleString("nl-NL")}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e5e5",
              borderRadius: "8px",
              padding: "12px 16px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
            formatter={(value) => [typeof value === "number" ? value.toLocaleString("nl-NL") : "0", "Asielverzoeken"]}
            labelStyle={{ fontWeight: 600, marginBottom: "4px" }}
          />
          <Area
            type="monotone"
            dataKey="asielverzoeken"
            stroke="transparent"
            fill="url(#colorAsiel)"
          />
          <Bar
            dataKey="asielverzoeken"
            fill="#c41e3a"
            radius={[4, 4, 0, 0]}
          />
        </ComposedChart>
      </ResponsiveContainer>

      <p
        style={{
          fontSize: "0.75rem",
          color: "#888",
          marginTop: "1rem",
          textAlign: "right",
        }}
      >
        Bron: CBS Open Data, Asielverzoeken
      </p>
    </div>
  );
}
