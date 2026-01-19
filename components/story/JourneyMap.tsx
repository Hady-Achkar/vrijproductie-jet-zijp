"use client";

import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";

interface JourneyStop {
  name: string;
  coordinates: [number, number];
  description?: string;
}

const journeyStops: JourneyStop[] = [
  {
    name: "Aleppo",
    coordinates: [37.1616, 36.2023],
    description: "Wissam's thuis",
  },
  {
    name: "Yarmouk",
    coordinates: [36.3167, 33.4833],
    description: "Salam's thuis",
  },
  {
    name: "Turkije",
    coordinates: [32.8597, 39.9334],
    description: "Jaren van wachten",
  },
  {
    name: "Nederland",
    coordinates: [5.1214, 52.0907],
    description: "Nieuw begin",
  },
];

// Route coordinates
const routeCoordinates: [number, number][] = [
  [37.1616, 36.2023], // Aleppo
  [36.3167, 33.4833], // Yarmouk
  [35.5, 35.5], // Through Syria
  [33.0, 37.0], // Southern Turkey
  [32.8597, 39.9334], // Central Turkey
  [29.0, 41.0], // Western Turkey
  [25.0, 42.5], // Through Balkans
  [20.0, 45.0], // Eastern Europe
  [15.0, 48.0], // Central Europe
  [10.0, 50.5], // Western Europe
  [5.1214, 52.0907], // Netherlands
];

export function JourneyMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize Mapbox - static view
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/light-v11",
      center: [18, 42], // Center between Syria and Netherlands
      zoom: 3.1,
      pitch: 0,
      bearing: 0,
      interactive: false,
      attributionControl: false,
    });

    const map = mapRef.current;

    map.addControl(
      new mapboxgl.AttributionControl({ compact: true }),
      "bottom-right",
    );

    map.on("load", () => {
      // Add the full route immediately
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
          "line-width": 5,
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
          "line-color": "#c41e3a",
          "line-width": 4,
          "line-opacity": 0.9,
        },
      });

      // Add all markers immediately
      journeyStops.forEach((stop, index) => {
        const el = document.createElement("div");
        el.className = "journey-marker";
        el.innerHTML = `
          <div class="marker-dot" style="
            background-color: ${index < 2 ? "#c41e3a" : index === 2 ? "#f59e0b" : "#2563eb"};
            width: 16px;
            height: 16px;
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          "></div>
          <div class="marker-label" style="
            margin-top: 8px;
            font-size: 0.85rem;
            font-weight: 600;
            color: #333;
            background: white;
            padding: 4px 8px;
            border-radius: 4px;
            box-shadow: 0 2px 6px rgba(0,0,0,0.15);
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
  }, []);

  return (
    <section
      className="journey-map-section"
      style={{
        background:
          "linear-gradient(180deg, var(--background-alt) 0%, #e8e8e8 100%)",
        padding: "4rem 0",
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: "var(--content-width)",
          margin: "0 auto 2rem",
          padding: "0 1.5rem",
        }}
      >
        <h2
          data-aos="fade-up"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            fontWeight: 700,
            color: "var(--foreground)",
            marginBottom: "0.75rem",
            letterSpacing: "-0.02em",
          }}
        >
          De reis
        </h2>
        <p
          data-aos="fade-up"
          data-aos-delay="100"
          style={{
            fontSize: "1.1rem",
            color: "var(--text-secondary)",
            maxWidth: "500px",
            margin: "0 auto",
          }}
        >
          Samen met honderdduizenden anderen vluchtten zij uit Syrië. Wat begon
          als tijdelijk, werd permanent.
        </p>
      </div>

      <div
        data-aos="fade-up"
        data-aos-delay="200"
        style={{
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem",
        }}
      >
        <div
          ref={mapContainerRef}
          style={{
            width: "100%",
            height: "500px",
            borderRadius: "8px",
            overflow: "hidden",
            boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
          }}
        />
      </div>

      <div
        data-aos="fade-up"
        data-aos-delay="300"
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "1rem 2rem",
          marginTop: "2rem",
          padding: "0 1rem",
        }}
      >
        {journeyStops.map((stop, index) => (
          <div
            key={stop.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                backgroundColor:
                  index < 2 ? "#c41e3a" : index === 2 ? "#f59e0b" : "#2563eb",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
              }}
            />
            <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>
              {stop.name}
            </span>
            {stop.description && (
              <span
                style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}
              >
                — {stop.description}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
