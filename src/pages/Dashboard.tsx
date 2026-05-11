import MapView from "@/components/MapView";
import BatteryCard from "@/components/BatteryCard";
import StationCard from "@/components/StationCard";
import { useVehicle } from "@/contexts/VehicleContext";
import { SAMPLE_STATIONS, haversineKm } from "@/lib/stations";
import { Search, Navigation as NavIcon, TrendingUp, Leaf, Gauge, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, Area, AreaChart } from "recharts";

const energyData = Array.from({ length: 12 }, (_, i) => ({
  t: `${i * 5}m`,
  kwh: +(0.4 + Math.sin(i / 2) * 0.2 + Math.random() * 0.1).toFixed(2),
}));

export default function Dashboard() {
  const { vehicle, battery, rangeKm } = useVehicle();
  const nav = useNavigate();

  const me = { lat: 12.9716, lng: 77.5946 };
  const stationsRanked = useMemo(
    () =>
      SAMPLE_STATIONS.map((s) => ({ ...s, _d: haversineKm(me, s) }))
        .sort((a, b) => a._d - b._d)
        .slice(0, 3),
    []
  );

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-[1500px] mx-auto">
      {/* Top */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Welcome back</div>
          <h1 className="font-display text-3xl md:text-4xl font-bold">Your EV cockpit</h1>
        </div>
        <div className="flex items-center gap-2 w-full md:w-[420px]">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search a destination…" className="pl-9 h-11 bg-card" />
          </div>
          <Button onClick={() => nav("/navigate")} className="h-11 bg-gradient-electric text-white">
            <NavIcon className="w-4 h-4 mr-2" /> Start
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Battery */}
        <BatteryCard />

        {/* Map */}
        <div className="lg:col-span-2 rounded-2xl overflow-hidden border border-border bg-card relative h-[360px]">
          <MapView
            className="w-full h-full"
            center={me}
            markers={[
              { id: "me", pos: me, color: "primary", label: "ME" },
              ...stationsRanked.map((s) => ({ id: s.id, pos: { lat: s.lat, lng: s.lng }, color: "accent" as const })),
            ]}
          />
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between glass-dark text-white px-3 py-2 rounded-xl text-xs">
            <div className="flex items-center gap-2"><Gauge className="w-4 h-4 text-primary-glow" />Live map · Bengaluru</div>
            <div className="font-mono">{rangeKm} km range</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Zap, label: "Vehicle", value: `${vehicle.brand} ${vehicle.name}`, sub: `${vehicle.battery_kwh} kWh` },
          { icon: TrendingUp, label: "Efficiency", value: `${vehicle.efficiency_wh_per_km} Wh/km`, sub: "Last 100 km avg" },
          { icon: Leaf, label: "CO₂ saved", value: "128 kg", sub: "vs ICE this month" },
          { icon: Gauge, label: "Battery", value: `${battery}%`, sub: `${rangeKm} km range` },
        ].map((c) => (
          <div key={c.label} className="rounded-2xl bg-card p-5 border border-border">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</span>
              <div className="w-9 h-9 rounded-lg bg-secondary grid place-items-center">
                <c.icon className="w-4 h-4 text-primary" />
              </div>
            </div>
            <div className="font-display text-xl font-bold mt-3 truncate">{c.value}</div>
            <div className="text-xs text-muted-foreground">{c.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Energy chart */}
        <div className="lg:col-span-2 rounded-2xl bg-card border border-border p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Energy consumption</div>
              <div className="font-display text-lg font-bold">Last 60 minutes</div>
            </div>
            <div className="text-sm text-accent font-mono">avg 0.42 kWh/min</div>
          </div>
          <div className="h-56 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={energyData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="t" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                <Area type="monotone" dataKey="kwh" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Nearby stations */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold">Nearby chargers</h3>
            <button onClick={() => nav("/stations")} className="text-xs text-primary hover:underline">View all</button>
          </div>
          {stationsRanked.map((s) => (
            <StationCard key={s.id} s={s} distance={s._d} onNavigate={() => nav("/navigate")} />
          ))}
        </div>
      </div>
    </div>
  );
}
