import { useState, useMemo, useEffect } from "react";
import MapView from "@/components/MapView";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { optimizeRoute, Waypoint } from "@/lib/tsp";
import { useVehicle } from "@/contexts/VehicleContext";
import { Plus, X, Navigation, Clock, BatteryCharging, MapPin, Volume2 } from "lucide-react";
import { toast } from "sonner";

const SAMPLE: Waypoint[] = [
  { id: "0", name: "Origin · MG Road", lat: 12.9747, lng: 77.6094 },
  { id: "1", name: "Indiranagar", lat: 12.9719, lng: 77.6412 },
  { id: "2", name: "Koramangala", lat: 12.9352, lng: 77.6245 },
  { id: "3", name: "HSR Layout", lat: 12.9116, lng: 77.6470 },
  { id: "4", name: "Whitefield", lat: 12.9698, lng: 77.7500 },
];

export default function NavigateScreen() {
  const [stops, setStops] = useState<Waypoint[]>(SAMPLE);
  const [navigating, setNavigating] = useState(false);
  const [progress, setProgress] = useState(0);
  const { vehicle, battery, setBattery } = useVehicle();

  const optimized = useMemo(() => optimizeRoute(stops), [stops]);
  const energyKwh = (optimized.distanceKm * vehicle.efficiency_wh_per_km) / 1000;
  const batteryUse = Math.min(100, (energyKwh / vehicle.battery_kwh) * 100);
  const etaMin = Math.round((optimized.distanceKm / 38) * 60); // assume 38 km/h avg city

  useEffect(() => {
    if (!navigating) return;
    const t = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(t); setNavigating(false); toast.success("Arrived at destination"); return 100; }
        return p + 2;
      });
      setBattery(Math.max(0, +(battery - 0.4).toFixed(1)));
    }, 600);
    return () => clearInterval(t);
  }, [navigating]); // eslint-disable-line

  const remove = (id: string) => setStops((s) => s.filter((x) => x.id !== id));
  const add = () => {
    const i = stops.length + 1;
    const jitter = () => (Math.random() - 0.5) * 0.08;
    setStops([...stops, { id: String(Date.now()), name: `Stop ${i}`, lat: 12.96 + jitter(), lng: 77.6 + jitter() }]);
  };

  return (
    <div className="grid lg:grid-cols-[420px_1fr] min-h-[calc(100vh-56px)] md:min-h-screen">
      {/* Side panel */}
      <aside className="bg-card border-r border-border p-5 space-y-5 overflow-y-auto">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Route planner</div>
          <h2 className="font-display text-2xl font-bold">Multi-stop trip</h2>
        </div>

        <div className="space-y-2">
          {stops.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2">
              <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground grid place-items-center text-xs font-bold">{i + 1}</div>
              <Input value={s.name} onChange={(e) => setStops((arr) => arr.map((x) => x.id === s.id ? { ...x, name: e.target.value } : x))} className="bg-transparent border-0 px-0 focus-visible:ring-0 h-7" />
              {i > 0 && <button onClick={() => remove(s.id)} className="text-muted-foreground hover:text-destructive"><X className="w-4 h-4" /></button>}
            </div>
          ))}
          <Button variant="outline" className="w-full" onClick={add}><Plus className="w-4 h-4 mr-2" />Add stop</Button>
        </div>

        {/* TSP results */}
        <div className="rounded-2xl glass-dark text-white p-4">
          <div className="text-xs uppercase tracking-widest text-white/60">TSP optimized order</div>
          <div className="mt-2 space-y-1">
            {optimized.order.map((p, i) => (
              <div key={p.id} className="flex items-center gap-2 text-sm">
                <span className="font-mono w-5 text-accent">{i + 1}.</span>
                <MapPin className="w-3 h-3 text-primary-glow" />
                <span>{p.name}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4 text-center">
            <Stat label="Distance" value={`${optimized.distanceKm.toFixed(1)} km`} />
            <Stat label="ETA" value={`${etaMin} min`} icon={Clock} />
            <Stat label="Battery" value={`-${batteryUse.toFixed(0)}%`} icon={BatteryCharging} accent />
          </div>
        </div>

        <Button
          className="w-full h-12 bg-gradient-electric text-white text-base"
          onClick={() => { setProgress(0); setNavigating(true); toast.success("Navigation started"); }}
          disabled={navigating}
        >
          <Navigation className="w-5 h-5 mr-2" /> {navigating ? "Navigating…" : "Start navigation"}
        </Button>
      </aside>

      {/* Map */}
      <div className="relative">
        <MapView
          className="absolute inset-0"
          center={optimized.order[0]}
          zoom={11}
          markers={optimized.order.map((p, i) => ({ id: p.id, pos: { lat: p.lat, lng: p.lng }, label: String(i + 1), color: i === 0 ? "primary" : "accent" }))}
          path={optimized.order.map((p) => ({ lat: p.lat, lng: p.lng }))}
        />

        {navigating && (
          <div className="absolute top-4 left-4 right-4 glass-dark text-white rounded-2xl p-4 animate-slide-up">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-electric grid place-items-center animate-pulse-glow">
                <Volume2 className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-white/60">In 800m</div>
                <div className="font-medium truncate">Turn right onto MG Road</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-lg">{etaMin - Math.round((etaMin * progress) / 100)}m</div>
                <div className="text-xs text-white/60">ETA</div>
              </div>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-gradient-charge transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, icon: Icon, accent }: { label: string; value: string; icon?: any; accent?: boolean }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-widest text-white/60 flex items-center justify-center gap-1">
        {Icon && <Icon className="w-3 h-3" />} {label}
      </div>
      <div className={`font-mono font-bold mt-1 ${accent ? "text-accent" : ""}`}>{value}</div>
    </div>
  );
}
