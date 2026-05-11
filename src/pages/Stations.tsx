import { useMemo, useState } from "react";
import MapView from "@/components/MapView";
import StationCard from "@/components/StationCard";
import { SAMPLE_STATIONS, haversineKm } from "@/lib/stations";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";
import { toast } from "sonner";

export default function Stations() {
  const [q, setQ] = useState("");
  const [fastOnly, setFastOnly] = useState(false);
  const me = { lat: 12.9716, lng: 77.5946 };

  const list = useMemo(() => {
    return SAMPLE_STATIONS
      .filter((s) => (fastOnly ? s.fast : true))
      .filter((s) => s.name.toLowerCase().includes(q.toLowerCase()) || s.operator.toLowerCase().includes(q.toLowerCase()))
      .map((s) => ({ ...s, _d: haversineKm(me, s) }))
      .sort((a, b) => a._d - b._d);
  }, [q, fastOnly]);

  return (
    <div className="p-4 md:p-8 max-w-[1500px] mx-auto space-y-6">
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Charging network</div>
        <h1 className="font-display text-3xl md:text-4xl font-bold">Find a charger</h1>
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search stations or operators…" className="pl-9 h-11 bg-card" />
        </div>
        <Button variant={fastOnly ? "default" : "outline"} className={fastOnly ? "bg-gradient-electric text-white" : ""} onClick={() => setFastOnly((x) => !x)}>
          <Filter className="w-4 h-4 mr-2" /> Fast charging only
        </Button>
      </div>

      <div className="grid lg:grid-cols-[1fr_420px] gap-6">
        <div className="rounded-2xl overflow-hidden border border-border bg-card h-[520px]">
          <MapView
            className="w-full h-full"
            markers={[
              { id: "me", pos: me, color: "primary", label: "ME" },
              ...list.map((s) => ({ id: s.id, pos: { lat: s.lat, lng: s.lng }, color: s.fast ? ("accent" as const) : ("warning" as const) })),
            ]}
          />
        </div>
        <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
          {list.map((s) => (
            <StationCard key={s.id} s={s} distance={s._d} onNavigate={() => toast.success(`Routing to ${s.name}`)} />
          ))}
          {list.length === 0 && <div className="text-center text-muted-foreground py-10">No stations match your filters.</div>}
        </div>
      </div>
    </div>
  );
}
