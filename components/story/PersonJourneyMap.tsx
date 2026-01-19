"use client";

import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";

interface JourneyStop {
  name: string;
  coordinates: [number, number];
}

interface PersonJourneyMapProps {
  title: string;
  stops: JourneyStop[];
  color: string;
  subtitle?: string;
}

export function PersonJourneyMap({
  title,
  stops,
  color,
  subtitle,
}: PersonJourneyMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Calculate bounds to fit all stops
    const lngs = stops.map((s) => s.coordinates[0]);
    const lats = stops.map((s) => s.coordinates[1]);
    const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
    const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2;

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/light-v11",
      center: [centerLng, centerLat],
      zoom: 4,
      pitch: 0,
      bearing: 0,
      interactive: false,
      attributionControl: false,
    });

    const map = mapRef.current;

    map.addControl(
      new mapboxgl.AttributionControl({ compact: true }),
      "bottom-right"
    );

    map.on("load", () => {
      // Fit bounds to show all stops with padding
      const bounds = new mapboxgl.LngLatBounds();
      stops.forEach((stop) => bounds.extend(stop.coordinates));
      map.fitBounds(bounds, {
        padding: { top: 50, bottom: 50, left: 50, right: 50 },
        maxZoom: 5,
      });

      // Create route coordinates (curved path through stops)
      const routeCoordinates = generateCurvedRoute(stops);

      // Add the route
      map.addSource("route", {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: { type: "LineString", coordinates: routeCoordinates },
        },
      });

      // Add route shadow
      map.addLayer({
        id: "route-shadow",
        type: "line",
        source: "route",
        layout: { "line-join": "round", "line-cap": "round" },
        paint: {
          "line-color": "#000000",
          "line-width": 4,
          "line-opacity": 0.1,
          "line-blur": 2,
        },
      });

      // Add route line
      map.addLayer({
        id: "route-line",
        type: "line",
        source: "route",
        layout: { "line-join": "round", "line-cap": "round" },
        paint: {
          "line-color": color,
          "line-width": 3,
          "line-opacity": 0.9,
        },
      });

      // Add markers for each stop
      stops.forEach((stop, index) => {
        const el = document.createElement("div");
        el.className = "journey-marker";
        const isFirst = index === 0;
        const isLast = index === stops.length - 1;
        el.innerHTML = `
          <div class="marker-dot" style="
            background-color: ${color};
            width: ${isFirst || isLast ? "14px" : "10px"};
            height: ${isFirst || isLast ? "14px" : "10px"};
            border-radius: 50%;
            border: 2px solid white;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
          "></div>
          <div class="marker-label" style="
            margin-top: 6px;
            font-size: 0.75rem;
            font-weight: 600;
            color: #333;
            background: white;
            padding: 2px 6px;
            border-radius: 3px;
            box-shadow: 0 1px 4px rgba(0,0,0,0.15);
            white-space: nowrap;
          ">${stop.name}</div>
        `;

        const marker = new mapboxgl.Marker({ element: el, anchor: "bottom" })
          .setLngLat(stop.coordinates)
          .addTo(map);

        markersRef.current.push(marker);
      });

      setIsLoaded(true);
    });

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [stops, color]);

  return (
    <div
      style={{
        backgroundColor: "#f0f4f8",
        borderRadius: "8px",
        overflow: "hidden",
      }}
    >
      <div style={{ padding: "1rem 1rem 0.5rem", textAlign: "center" }}>
        <p
          style={{
            fontSize: "0.75rem",
            color: "var(--text-secondary)",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: "0.25rem",
          }}
        >
          {title}
        </p>
        {subtitle && (
          <p
            style={{
              fontSize: "0.8rem",
              color: "var(--text-secondary)",
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
      <div
        ref={mapContainerRef}
        style={{
          width: "100%",
          height: "280px",
        }}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.75rem",
          flexWrap: "wrap",
        }}
      >
        {stops.map((stop, index) => (
          <div
            key={stop.name}
            style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: color,
              }}
            />
            <span style={{ fontSize: "0.85rem", fontWeight: 500 }}>
              {stop.name}
            </span>
            {index < stops.length - 1 && (
              <svg
                width="20"
                height="12"
                viewBox="0 0 20 12"
                fill="none"
                style={{ marginLeft: "0.25rem" }}
              >
                <path
                  d="M0 6H16M16 6L11 1M16 6L11 11"
                  stroke={color}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Generate a slightly curved route through waypoints
function generateCurvedRoute(stops: JourneyStop[]): [number, number][] {
  if (stops.length < 2) return stops.map((s) => s.coordinates);

  const result: [number, number][] = [];

  for (let i = 0; i < stops.length - 1; i++) {
    const start = stops[i].coordinates;
    const end = stops[i + 1].coordinates;

    result.push(start);

    // Add intermediate points for a slight curve
    const midLng = (start[0] + end[0]) / 2;
    const midLat = (start[1] + end[1]) / 2;

    // Offset the midpoint slightly to create a curve
    const dx = end[0] - start[0];
    const dy = end[1] - start[1];
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Perpendicular offset (small curve)
    const offsetAmount = distance * 0.1;
    const perpX = -dy / distance;
    const perpY = dx / distance;

    result.push([midLng + perpX * offsetAmount, midLat + perpY * offsetAmount]);
  }

  result.push(stops[stops.length - 1].coordinates);

  return result;
}
