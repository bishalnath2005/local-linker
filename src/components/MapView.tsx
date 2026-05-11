import { GoogleMap, Marker, Polyline, useJsApiLoader } from "@react-google-maps/api";
import { useMemo } from "react";
import { getMapsKey } from "@/lib/mapsKey";
import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

interface Pt { lat: number; lng: number; }
interface Props {
  center?: Pt;
  zoom?: number;
  markers?: { id: string; pos: Pt; label?: string; color?: "primary" | "accent" | "warning" }[];
  path?: Pt[];
  className?: string;
}

const DEFAULT_CENTER: Pt = { lat: 12.9716, lng: 77.5946 }; // Bengaluru

export default function MapView({ center = DEFAULT_CENTER, zoom = 12, markers = [], path = [], className }: Props) {
  const apiKey = getMapsKey();
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: apiKey,
    id: "ev-gmaps",
  });

  const styledOptions = useMemo<google.maps.MapOptions | undefined>(() => {
    if (typeof window === "undefined" || !(window as any).google) return undefined;
    return {
      disableDefaultUI: true,
      zoomControl: true,
      clickableIcons: false,
      backgroundColor: "#0a1929",
      styles: [
        { elementType: "geometry", stylers: [{ color: "#0f1f33" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#9fb3c8" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#0f1f33" }] },
        { featureType: "road", elementType: "geometry", stylers: [{ color: "#1a3454" }] },
        { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#1f4068" }] },
        { featureType: "water", elementType: "geometry", stylers: [{ color: "#072034" }] },
        { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] },
        { featureType: "transit", stylers: [{ visibility: "off" }] },
      ],
    };
  }, [isLoaded]);

  if (!apiKey) {
    return (
      <div className={`relative grid place-items-center text-center bg-gradient-dark text-white p-6 ${className ?? ""}`}>
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-sm">
          <AlertTriangle className="w-10 h-10 mx-auto text-warning mb-3" />
          <h3 className="font-display text-lg font-semibold">Add your Google Maps key</h3>
          <p className="text-sm text-white/70 mt-1">
            Live map requires a Google Maps JavaScript API key.
          </p>
          <Link to="/settings" className="inline-block mt-4 px-4 py-2 rounded-lg bg-gradient-electric text-white text-sm font-medium glow-primary">
            Open Settings
          </Link>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return <div className={`bg-gradient-dark animate-pulse ${className ?? ""}`} />;
  }

  const colorMap: Record<string, string> = {
    primary: "#1d8cf8",
    accent: "#22c55e",
    warning: "#f59e0b",
  };

  return (
    <GoogleMap
      mapContainerClassName={className}
      center={center}
      zoom={zoom}
      options={styledOptions}
    >
      {markers.map((m) => (
        <Marker
          key={m.id}
          position={m.pos}
          label={m.label ? { text: m.label, color: "#fff", fontWeight: "600", fontSize: "11px" } : undefined}
          icon={{
            path: (window as any).google.maps.SymbolPath.CIRCLE,
            scale: 9,
            fillColor: colorMap[m.color ?? "primary"],
            fillOpacity: 1,
            strokeColor: "#fff",
            strokeWeight: 2,
          }}
        />
      ))}
      {path.length > 1 && (
        <Polyline
          path={path}
          options={{
            strokeColor: "#22c55e",
            strokeOpacity: 0.95,
            strokeWeight: 5,
            geodesic: true,
          }}
        />
      )}
    </GoogleMap>
  );
}
