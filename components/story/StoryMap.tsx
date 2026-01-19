"use client";

import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";

export interface MapLocation {
  name: string;
  coordinates: [number, number]; // [longitude, latitude]
  zoom?: number;
  bearing?: number;
  pitch?: number;
}

export interface StoryMapProps {
  locations: MapLocation[];
  activeLocation?: string;
  showRoute?: boolean;
  style?: "light" | "dark" | "satellite";
  height?: string;
  interactive?: boolean;
}

export function StoryMap({
  locations,
  activeLocation,
  showRoute = false,
  style = "light",
  height = "500px",
  interactive = false,
}: StoryMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const mapStyles = {
    light: "mapbox://styles/mapbox/light-v11",
    dark: "mapbox://styles/mapbox/dark-v11",
    satellite: "mapbox://styles/mapbox/satellite-streets-v12",
  };

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    const firstLocation = locations[0];
    if (!firstLocation) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: mapStyles[style],
      center: firstLocation.coordinates,
      zoom: firstLocation.zoom || 4,
      bearing: firstLocation.bearing || 0,
      pitch: firstLocation.pitch || 0,
      interactive,
      attributionControl: false,
    });

    map.current.addControl(
      new mapboxgl.AttributionControl({
        compact: true,
      })
    );

    map.current.on("load", () => {
      setMapLoaded(true);

      // Add markers for all locations
      locations.forEach((location) => {
        if (map.current) {
          new mapboxgl.Marker({
            color: "#c41e3a",
          })
            .setLngLat(location.coordinates)
            .setPopup(
              new mapboxgl.Popup({ offset: 25 }).setText(location.name)
            )
            .addTo(map.current);
        }
      });

      // Draw route if requested
      if (showRoute && locations.length > 1) {
        const coordinates = locations.map((loc) => loc.coordinates);

        map.current?.addSource("route", {
          type: "geojson",
          data: {
            type: "Feature",
            properties: {},
            geometry: {
              type: "LineString",
              coordinates,
            },
          },
        });

        map.current?.addLayer({
          id: "route",
          type: "line",
          source: "route",
          layout: {
            "line-join": "round",
            "line-cap": "round",
          },
          paint: {
            "line-color": "#c41e3a",
            "line-width": 3,
            "line-opacity": 0.7,
          },
        });
      }
    });

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, [locations, style, interactive, showRoute]);

  // Handle active location changes
  useEffect(() => {
    if (!map.current || !mapLoaded || !activeLocation) return;

    const location = locations.find((loc) => loc.name === activeLocation);
    if (!location) return;

    map.current.flyTo({
      center: location.coordinates,
      zoom: location.zoom || 6,
      bearing: location.bearing || 0,
      pitch: location.pitch || 0,
      duration: 2000,
      essential: true,
    });
  }, [activeLocation, locations, mapLoaded]);

  return (
    <div
      ref={mapContainer}
      className="map-container"
      style={{
        height,
        width: "100%",
        borderRadius: "8px",
        overflow: "hidden",
        margin: "2rem 0",
      }}
      role="img"
      aria-label="Interactive map showing story locations"
    />
  );
}

// Mini map component for insets
export function MiniMap({
  locations,
  height = "300px",
}: {
  locations: MapLocation[];
  height?: string;
}) {
  return (
    <div
      style={{
        margin: "1.5rem 0",
        padding: "1rem",
        backgroundColor: "#f8f8f8",
        borderRadius: "8px",
      }}
    >
      <StoryMap
        locations={locations}
        showRoute={locations.length > 1}
        height={height}
        interactive={false}
        style="light"
      />
      <p
        style={{
          marginTop: "0.5rem",
          fontSize: "0.85rem",
          color: "var(--text-secondary)",
          fontFamily: "var(--font-sans)",
          textAlign: "center",
        }}
      >
        {locations.map((loc) => loc.name).join(" ↔ ")}
      </p>
    </div>
  );
}
